import os
import secrets
import uuid
from datetime import datetime, timedelta, timezone
from urllib.parse import urlsplit, urlunsplit

try:
    from pymongo import MongoClient
    from pymongo.errors import DuplicateKeyError, PyMongoError
except ImportError:
    MongoClient = None
    DuplicateKeyError = Exception
    PyMongoError = Exception


MAX_ACTIVE_SESSIONS_PER_USER = 5
MAX_FAILED_LOGINS = 5
LOCKOUT_MINUTES = 15
RESET_CODE_TTL_SECONDS = 15 * 60
MAX_RESET_ATTEMPTS = 5


class Database:
    def __init__(self):
        self.client = None
        self.db = None
        self._connect()

    def _build_uri(self):
        uri = os.getenv("MONGODB_URI")
        database_name = os.getenv("MONGODB_DATABASE", "cybersafe")
        if not uri:
            mongo_user = os.getenv("MONGO_INITDB_ROOT_USERNAME")
            mongo_password = os.getenv("MONGO_INITDB_ROOT_PASSWORD")
            mongo_host = os.getenv("MONGO_HOST", "mongodb")
            mongo_port = os.getenv("MONGO_PORT", "27017")
            if mongo_user and mongo_password:
                from urllib.parse import quote_plus
                uri = (
                    f"mongodb://{quote_plus(mongo_user)}:{quote_plus(mongo_password)}"
                    f"@{mongo_host}:{mongo_port}/{database_name}?authSource=admin"
                )
            else:
                uri = f"mongodb://{mongo_host}:{mongo_port}/{database_name}"
        return uri, database_name

    def _ensure_indexes(self):
        if self.db is None:
            return
        self.db.scan_history.create_index(
            "scan_timestamp",
            expireAfterSeconds=60 * 60 * 24 * 30,
            name="scan_history_30_day_retention",
        )
        self.db.scan_reports.create_index(
            "scan_timestamp",
            expireAfterSeconds=60 * 60 * 24 * 30,
            name="scan_reports_30_day_retention",
        )
        self.db.users.create_index("email", unique=True, name="users_email_unique")
        self.db.users.create_index("user_id", unique=True, name="users_id_unique")
        self.db.user_sessions.create_index(
            "token", unique=True, name="user_sessions_token_unique"
        )
        self.db.user_sessions.create_index(
            "created_at",
            expireAfterSeconds=60 * 60 * 24 * 30,
            name="user_sessions_30_day_retention",
        )
        self.db.password_resets.create_index(
            "email", unique=True, name="password_resets_email_unique"
        )
        self.db.password_resets.create_index(
            "created_at",
            expireAfterSeconds=RESET_CODE_TTL_SECONDS,
            name="password_resets_15m_ttl",
        )
        self.db.login_attempts.create_index(
            "attempt_key", unique=True, name="login_attempts_key_unique"
        )
        self.db.login_attempts.create_index(
            "updated_at",
            expireAfterSeconds=LOCKOUT_MINUTES * 60,
            name="login_attempts_15m_ttl",
        )

    @property
    def available(self):
        if self.db is not None:
            try:
                self.client.admin.command("ping")
                return True
            except Exception:
                self.client = None
                self.db = None
        self._connect()
        return self.db is not None

    def _connect(self):
        uri, database_name = self._build_uri()
        if uri and MongoClient is not None:
            try:
                client = MongoClient(
                    uri,
                    serverSelectionTimeoutMS=3000,
                    connectTimeoutMS=3000,
                )
                client.admin.command("ping")
                self.client = client
                self.db = client[database_name]
                self._ensure_indexes()
            except Exception:
                self.client = None
                self.db = None

    @staticmethod
    def utc_now():
        return datetime.now(timezone.utc)

    # ---------- User Authentication ----------

    def create_user(self, name, email, password_hash, role="user"):
        if not self.available:
            return None, "Database is temporarily unavailable."

        clean_name = str(name or "").strip()[:100]
        clean_email = str(email or "").strip().lower()[:255]
        user_id = str(uuid.uuid4())
        created_at = self.utc_now()

        doc = {
            "user_id": user_id,
            "name": clean_name,
            "email": clean_email,
            "password_hash": password_hash,
            "role": "admin" if role == "admin" else "user",
            "created_at": created_at,
        }
        try:
            self.db.users.insert_one(doc)
            return _json_safe({
                "user_id": user_id,
                "name": clean_name,
                "email": clean_email,
                "created_at": created_at,
                "role": "admin" if role == "admin" else "user",
            }), None
        except DuplicateKeyError:
            return None, "An account with this email already exists."
        except PyMongoError:
            return None, "Unable to create account right now."

    def get_user_by_email(self, email):
        if not self.available:
            return None
        clean_email = str(email or "").strip().lower()
        if not clean_email:
            return None
        try:
            return self.db.users.find_one({"email": clean_email}, {"_id": 0})
        except PyMongoError:
            return None

    def get_user_by_id(self, user_id):
        if not self.available or not user_id:
            return None
        try:
            user = self.db.users.find_one(
                {"user_id": user_id},
                {"_id": 0, "password_hash": 0},
            )
            if user and "role" not in user:
                user["role"] = "user"
            return _json_safe(user) if user else None
        except PyMongoError:
            return None

    def create_auth_session(self, user_id, max_sessions=MAX_ACTIVE_SESSIONS_PER_USER):
        if not self.available or not user_id:
            return None
        token = secrets.token_urlsafe(32)
        try:
            self.db.user_sessions.insert_one({
                "token": token,
                "user_id": user_id,
                "created_at": self.utc_now(),
            })
            # Cap concurrent sessions per user by pruning oldest excess sessions
            active = list(
                self.db.user_sessions.find(
                    {"user_id": user_id},
                    {"_id": 0, "token": 1},
                ).sort("created_at", -1)
            )
            if len(active) > max_sessions:
                stale_tokens = [s["token"] for s in active[max_sessions:]]
                self.db.user_sessions.delete_many({"token": {"$in": stale_tokens}})
            return token
        except PyMongoError:
            return None

    def get_user_by_auth_token(self, token):
        if not self.available or not token:
            return None
        try:
            session_doc = self.db.user_sessions.find_one(
                {"token": token},
                {"_id": 0, "user_id": 1},
            )
            if not session_doc:
                return None
            return self.get_user_by_id(session_doc["user_id"])
        except PyMongoError:
            return None

    def delete_auth_session(self, token):
        if not self.available or not token:
            return False
        try:
            result = self.db.user_sessions.delete_one({"token": token})
            return result.deleted_count > 0
        except PyMongoError:
            return False

    def delete_all_user_sessions(self, user_id):
        if not self.available or not user_id:
            return 0
        try:
            return self.db.user_sessions.delete_many({"user_id": user_id}).deleted_count
        except PyMongoError:
            return 0

    # ---------- Brute-Force Protection ----------

    @staticmethod
    def _attempt_key(email, client_ip):
        return f"{str(email or '').strip().lower()}|{str(client_ip or 'unknown').strip()[:64]}"

    def is_login_locked(self, email, client_ip):
        if not self.available:
            return False, 0
        try:
            doc = self.db.login_attempts.find_one(
                {"attempt_key": self._attempt_key(email, client_ip)},
                {"_id": 0},
            )
            if not doc or not doc.get("locked_until"):
                return False, 0
            locked_until = doc["locked_until"]
            if locked_until.tzinfo is None:
                locked_until = locked_until.replace(tzinfo=timezone.utc)
            now = self.utc_now()
            if locked_until > now:
                remaining = int((locked_until - now).total_seconds() // 60) + 1
                return True, max(1, remaining)
            return False, 0
        except PyMongoError:
            return False, 0

    def record_failed_login(self, email, client_ip):
        if not self.available:
            return 0
        key = self._attempt_key(email, client_ip)
        now = self.utc_now()
        try:
            doc = self.db.login_attempts.find_one({"attempt_key": key}) or {}
            count = int(doc.get("count", 0)) + 1
            locked_until = (
                now + timedelta(minutes=LOCKOUT_MINUTES)
                if count >= MAX_FAILED_LOGINS
                else None
            )
            self.db.login_attempts.update_one(
                {"attempt_key": key},
                {
                    "$set": {
                        "attempt_key": key,
                        "count": count,
                        "locked_until": locked_until,
                        "updated_at": now,
                    }
                },
                upsert=True,
            )
            return count
        except PyMongoError:
            return 0

    def clear_failed_logins(self, email, client_ip=None):
        if not self.available:
            return
        try:
            if client_ip:
                self.db.login_attempts.delete_one(
                    {"attempt_key": self._attempt_key(email, client_ip)}
                )
            else:
                prefix = f"{str(email or '').strip().lower()}|"
                self.db.login_attempts.delete_many(
                    {"attempt_key": {"$regex": f"^{_escape_regex(prefix)}"}}
                )
        except PyMongoError:
            return

    # ---------- Password Reset ----------

    def create_password_reset(self, email, code_hash):
        if not self.available:
            return False
        clean_email = str(email or "").strip().lower()
        try:
            self.db.password_resets.replace_one(
                {"email": clean_email},
                {
                    "email": clean_email,
                    "code_hash": code_hash,
                    "attempts": 0,
                    "created_at": self.utc_now(),
                },
                upsert=True,
            )
            return True
        except PyMongoError:
            return False

    def verify_and_consume_password_reset(self, email, code, check_hash_fn):
        if not self.available:
            return False, "Database is temporarily unavailable."
        clean_email = str(email or "").strip().lower()
        try:
            doc = self.db.password_resets.find_one({"email": clean_email})
            if not doc:
                return False, "Reset code is invalid or has expired."

            created_at = doc.get("created_at")
            if created_at:
                if created_at.tzinfo is None:
                    created_at = created_at.replace(tzinfo=timezone.utc)
                if (self.utc_now() - created_at).total_seconds() > RESET_CODE_TTL_SECONDS:
                    self.db.password_resets.delete_one({"email": clean_email})
                    return False, "Reset code has expired. Please request a new one."

            attempts = int(doc.get("attempts", 0))
            if attempts >= MAX_RESET_ATTEMPTS:
                self.db.password_resets.delete_one({"email": clean_email})
                return False, "Too many invalid attempts. Please request a new code."

            if not check_hash_fn(doc.get("code_hash", ""), str(code or "").strip()):
                self.db.password_resets.update_one(
                    {"email": clean_email},
                    {"$inc": {"attempts": 1}},
                )
                return False, "Invalid reset code."

            self.db.password_resets.delete_one({"email": clean_email})
            return True, None
        except PyMongoError:
            return False, "Unable to verify reset code right now."

    def update_user_password(self, email, new_password_hash):
        if not self.available:
            return False
        clean_email = str(email or "").strip().lower()
        try:
            user = self.db.users.find_one({"email": clean_email}, {"_id": 0, "user_id": 1})
            if not user:
                return False
            self.db.users.update_one(
                {"email": clean_email},
                {"$set": {"password_hash": new_password_hash}},
            )
            self.delete_all_user_sessions(user["user_id"])
            self.clear_failed_logins(clean_email)
            return True
        except PyMongoError:
            return False


    # ---------- Admin Queries (RBAC) ----------

    def set_user_role(self, email, role):
        if not self.available:
            return False
        clean_email = str(email or "").strip().lower()
        clean_role = "admin" if role == "admin" else "user"
        try:
            res = self.db.users.update_one(
                {"email": clean_email},
                {"$set": {"role": clean_role}},
            )
            return res.matched_count > 0
        except PyMongoError:
            return False

    def get_admin_overview(self):
        if not self.available:
            return None
        try:
            total_users = self.db.users.count_documents({})
            total_admins = self.db.users.count_documents({"role": "admin"})
            active_sessions = self.db.user_sessions.count_documents({})
            total_scans = self.db.scan_history.count_documents({})
            scans_by_type = {
                t: self.db.scan_history.count_documents({"scan_type": t})
                for t in ("URL", "PDF", "APK")
            }
            scans_by_risk = {
                r: self.db.scan_history.count_documents({"risk_level": r})
                for r in ("HIGH", "MEDIUM", "LOW")
            }
            models = list(self.db.model_versions.find({}, {"_id": 0}))
            return _json_safe({
                "total_users": total_users,
                "total_admins": total_admins,
                "active_sessions": active_sessions,
                "total_scans": total_scans,
                "scans_by_type": scans_by_type,
                "scans_by_risk": scans_by_risk,
                "model_versions": models,
            })
        except PyMongoError:
            return None

    def list_all_users(self, limit=100):
        if not self.available:
            return []
        try:
            cursor = self.db.users.find(
                {},
                {"_id": 0, "password_hash": 0},
            ).sort("created_at", -1).limit(max(1, min(limit, 200)))
            users = []
            for u in cursor:
                if "role" not in u:
                    u["role"] = "user"
                users.append(u)
            return _json_safe(users)
        except PyMongoError:
            return []

    def list_all_scans(self, limit=50):
        if not self.available:
            return []
        try:
            cursor = self.db.scan_history.find(
                {},
                {"_id": 0},
            ).sort("scan_timestamp", -1).limit(max(1, min(limit, 200)))
            return _json_safe(list(cursor))
        except PyMongoError:
            return []

    def delete_user_by_id(self, user_id):
        if not self.available or not user_id:
            return False
        try:
            res = self.db.users.delete_one({"user_id": user_id})
            if res.deleted_count:
                self.delete_all_user_sessions(user_id)
                return True
            return False
        except PyMongoError:
            return False

    # ---------- Scan History & Reports ----------

    def _owner_filter(self, session_id, user_id=None):
        if user_id:
            return {"authenticated_user_id": user_id}
        return {
            "anonymous_session_id": session_id,
            "$or": [
                {"authenticated_user_id": None},
                {"authenticated_user_id": {"$exists": False}},
            ],
        }

    def save_scan(self, session_id, scan_type, result, user_id=None):
        if not self.available:
            return None

        scan_id = str(uuid.uuid4())
        timestamp = self.utc_now()
        findings = _limited_strings(result.get("findings"), 100, 500)
        recommendations = _limited_strings(result.get("recommendations"), 100, 500)

        stored_result = dict(result)
        stored_result["findings"] = findings
        stored_result["recommendations"] = recommendations
        if scan_type == "URL" and isinstance(stored_result.get("url"), str):
            stored_result["url"] = sanitize_url(stored_result["url"])
        if scan_type == "PDF" and isinstance(stored_result.get("extracted_links"), list):
            stored_result["extracted_links"] = [
                sanitize_url(link) if sanitize_url(link) else "Unsupported link scheme"
                for link in stored_result["extracted_links"][:100]
                if isinstance(link, str)
            ]

        history = {
            "scan_id": scan_id,
            "scan_type": scan_type,
            "scan_timestamp": timestamp,
            "risk_level": str(result.get("risk_level", "UNKNOWN")).upper()[:20],
            "scan_status": "COMPLETED",
            "summary": str(result.get("message", "Scan completed"))[:1000],
            "findings": findings,
            "recommendations": recommendations,
            "available_indicators": _limited_strings(
                result.get("permissions"), 300, 500
            ),
            "anonymous_session_id": session_id,
            "authenticated_user_id": user_id,
            "file_metadata": {
                "filename": str(result.get("filename", ""))[:255],
                "pages": result.get("pages"),
                "extracted_characters": result.get("extracted_characters"),
                "app_name": str(result.get("app_name", ""))[:255],
                "package_name": str(result.get("package_name", ""))[:255],
            } if scan_type in ("PDF", "APK") else None,
        }

        try:
            self.db.scan_history.insert_one(history)
            self.db.scan_reports.insert_one({
                "scan_id": scan_id,
                "scan_type": scan_type,
                "scan_timestamp": timestamp,
                "anonymous_session_id": session_id,
                "authenticated_user_id": user_id,
                "report": stored_result,
            })
            return scan_id
        except PyMongoError:
            return None

    def get_history(self, session_id, limit=50, user_id=None):
        if not self.available:
            return []
        try:
            cursor = self.db.scan_history.find(
                self._owner_filter(session_id, user_id),
                {"_id": 0},
            ).sort("scan_timestamp", -1).limit(max(1, min(limit, 100)))
            return _json_safe(list(cursor))
        except PyMongoError:
            return []

    def get_report(self, session_id, scan_id, user_id=None):
        if not self.available:
            return None
        try:
            query = {"scan_id": scan_id}
            query.update(self._owner_filter(session_id, user_id))
            report = self.db.scan_reports.find_one(query, {"_id": 0})
            return _json_safe(report)
        except PyMongoError:
            return None

    def delete_scan(self, session_id, scan_id, user_id=None):
        if not self.available:
            return False
        try:
            query = {"scan_id": scan_id}
            query.update(self._owner_filter(session_id, user_id))
            history_result = self.db.scan_history.delete_one(query)
            if history_result.deleted_count:
                self.db.scan_reports.delete_one(query)
                return True
            return False
        except PyMongoError:
            return False


def sanitize_url(value):
    try:
        parsed = urlsplit(value)
        return urlunsplit((parsed.scheme, parsed.netloc, parsed.path, "", ""))
    except Exception:
        return ""


def _escape_regex(text):
    import re
    return re.escape(text)


def _limited_strings(value, limit, max_length):
    if not isinstance(value, list):
        return []
    output = []
    for item in value[:limit]:
        if isinstance(item, str) and item.strip():
            output.append(item.strip()[:max_length])
    return output


def _json_safe(value):
    if isinstance(value, dict):
        return {key: _json_safe(item) for key, item in value.items()}
    if isinstance(value, list):
        return [_json_safe(item) for item in value]
    if isinstance(value, datetime):
        return value.isoformat()
    return value