import os
from datetime import datetime, timezone
from urllib.parse import urlsplit, urlunsplit

try:
    from pymongo import MongoClient
    from pymongo.errors import PyMongoError
except ImportError:
    MongoClient = None
    PyMongoError = Exception


class Database:
    def __init__(self):
        self.client = None
        self.db = None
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

        if uri and MongoClient is not None:
            try:
                self.client = MongoClient(
                    uri,
                    serverSelectionTimeoutMS=3000,
                    connectTimeoutMS=3000,
                )
                self.client.admin.command("ping")
                self.db = self.client[database_name]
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
            except Exception:
                self.client = None
                self.db = None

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
            except Exception:
                self.client = None
                self.db = None

    @staticmethod
    def utc_now():
        return datetime.now(timezone.utc)

    def save_scan(self, session_id, scan_type, result):
        if not self.available:
            return None

        import uuid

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
            "authenticated_user_id": None,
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
                "report": stored_result,
            })
            return scan_id
        except PyMongoError:
            return None

    def get_history(self, session_id, limit=50):
        if not self.available:
            return []
        try:
            cursor = self.db.scan_history.find(
                {"anonymous_session_id": session_id},
                {"_id": 0}
            ).sort("scan_timestamp", -1).limit(max(1, min(limit, 100)))
            return _json_safe(list(cursor))
        except PyMongoError:
            return []

    def get_report(self, session_id, scan_id):
        if not self.available:
            return None
        try:
            report = self.db.scan_reports.find_one(
                {"scan_id": scan_id, "anonymous_session_id": session_id},
                {"_id": 0}
            )
            return _json_safe(report)
        except PyMongoError:
            return None

    def delete_scan(self, session_id, scan_id):
        if not self.available:
            return False
        try:
            history_result = self.db.scan_history.delete_one({
                "scan_id": scan_id,
                "anonymous_session_id": session_id,
            })
            if history_result.deleted_count:
                self.db.scan_reports.delete_one({
                    "scan_id": scan_id,
                    "anonymous_session_id": session_id,
                })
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
