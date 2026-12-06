import json
from datetime import datetime
from pathlib import Path
from database import Database
from ml.predictor import _load_bundle, URL_MODEL_PATH, PDF_MODEL_PATH, APK_MODEL_PATH

for name, path in [("url", URL_MODEL_PATH), ("pdf", PDF_MODEL_PATH), ("apk", APK_MODEL_PATH)]:
    bundle, err = _load_bundle(name, path)
    print(f"Model [{name}] loaded: {bundle is not None} | error: {err}")

db = Database()
print("MongoDB available:", db.available)
if db.available:
    for mf in sorted(Path("/app/ml/models").glob("*_metrics.json")):
        m = json.loads(mf.read_text(encoding="utf-8"))
        doc = {
            "model_name": m["model_name"],
            "scan_type": m["scan_type"],
            "version": m["version"],
            "accuracy": m["accuracy"],
            "precision": m["precision"],
            "recall": m["recall"],
            "f1_score": m["f1_score"],
            "training_samples": m["train_samples"],
            "trained_at": datetime.fromisoformat(m["trained_at"]),
            "status": "ACTIVE",
        }
        db.db.model_versions.update_one(
            {"model_name": doc["model_name"], "version": doc["version"]},
            {"$set": doc},
            upsert=True,
        )
    print("Collections:", db.db.list_collection_names())
    print("scan_history count:", db.db.scan_history.count_documents({}))
    print("scan_reports count:", db.db.scan_reports.count_documents({}))
    print("model_versions count:", db.db.model_versions.count_documents({}))
    for mv in db.db.model_versions.find({}, {"_id": 0, "model_name": 1, "scan_type": 1, "version": 1, "accuracy": 1, "f1_score": 1, "status": 1}):
        print("  Registered:", mv)
