import os
import secrets
import uuid
from datetime import datetime, timezone
from urllib.parse import urlsplit, urlunsplit

try:
    from pymongo import MongoClient
    from pymongo.errors import DuplicateKeyError, PyMongoError
except ImportError:
    MongoClient = None
    DuplicateKeyError = Exception
    PyMongoError = Exception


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
        self.db.users.create_index(
            "email",
            unique=True,
            name="users_email_unique",
        )
        self.db.users.create_index(
            "user_id",
            unique=True,
            name="users_id_unique",
        )
        self.db.user_sessions.create_index(
            "token",
            unique=True,
            name="user_sessions_token_unique",
        )
        self.db.user_sessions.create_index(
            "created_at",
            expireAfterSeconds=60 * 60 * 24 * 30,
            name="user_sessions_30_day_retention",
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

    def create_user(self, name, email, password_hash):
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
            "created_at": created_at,
        }
        try:
            self.db.users.insert_one(doc)
            return _json_safe({
                "user_id": user_id,
                "name": clean_name,
                "email": clean_email,
                "created_at": created_at,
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
            return _json_safe(user) if user else None
        except PyMongoError:
            return None

    def create_auth_session(self, user_id):
        if not self.available or not user_id:
            return None
        token = secrets.token_urlsafe(32)
        try:
            self.db.user_sessions.insert_one({
                "token": token,
                "user_id": user_id,
                "created_at": self.utc_now(),
            })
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