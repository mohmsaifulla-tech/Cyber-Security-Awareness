import csv
import json
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.model_selection import train_test_split

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from ml.url_features import FEATURE_NAMES, extract_url_features

DATASETS_DIR = Path(__file__).resolve().parent / "datasets"
MODELS_DIR = Path(__file__).resolve().parent / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)


def find_dataset_csv() -> Path:
    candidates = sorted(DATASETS_DIR.rglob("*.csv"))
    if not candidates:
        raise FileNotFoundError(f"No CSV file found in {DATASETS_DIR}")
    for path in candidates:
        if "phiusiil" in path.name.lower():
            return path
    return candidates[0]


def load_dataset(csv_path: Path):
    seen_urls = set()
    features_list = []
    labels = []
    skipped_empty = 0
    skipped_dup = 0
    skipped_bad_label = 0

    with csv_path.open("r", encoding="utf-8", errors="replace", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            raw_url = (row.get("URL") or "").strip()
            raw_label = (row.get("label") or "").strip()

            if not raw_url:
                skipped_empty += 1
                continue

            norm_key = raw_url.lower()
            if norm_key in seen_urls:
                skipped_dup += 1
                continue
            seen_urls.add(norm_key)

            # PhiUSIIL: '1' = legitimate -> 0 (BENIGN), '0' = phishing -> 1 (PHISHING)
            if raw_label == "1":
                y = 0
            elif raw_label == "0":
                y = 1
            else:
                skipped_bad_label += 1
                continue

            features_list.append(extract_url_features(raw_url))
            labels.append(y)

    print(
        f"Loaded {len(labels)} unique URLs "
        f"(skipped: {skipped_empty} empty, {skipped_dup} duplicates, {skipped_bad_label} invalid labels)."
    )
    X = np.asarray(features_list, dtype=np.float32)
    y_arr = np.asarray(labels, dtype=np.int64)
    return X, y_arr


def main():
    start = time.time()
    csv_path = find_dataset_csv()
    print(f"Using dataset: {csv_path}")

    X, y = load_dataset(csv_path)
    benign_count = int(np.sum(y == 0))
    phishing_count = int(np.sum(y == 1))
    print(f"Class distribution -> BENIGN (0): {benign_count} | PHISHING (1): {phishing_count}")

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"Split -> Train: {len(y_train)} | Test: {len(y_test)}")

    print("Training RandomForestClassifier (n_estimators=200, max_depth=24)...")
    clf = RandomForestClassifier(
        n_estimators=200,
        max_depth=24,
        min_samples_split=5,
        class_weight="balanced",
        n_jobs=-1,
        random_state=42,
    )
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    acc = float(accuracy_score(y_test, y_pred))
    prec = float(precision_score(y_test, y_pred, pos_label=1))
    rec = float(recall_score(y_test, y_pred, pos_label=1))
    f1 = float(f1_score(y_test, y_pred, pos_label=1))
    cm = confusion_matrix(y_test, y_pred)

    print("\n=== TEST SET EVALUATION (PHISHING = 1) ===")
    print(f"Accuracy : {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall   : {rec:.4f}")
    print(f"F1-Score : {f1:.4f}")
    print("\nConfusion Matrix [[TN, FP], [FN, TP]]:")
    print(cm)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=["BENIGN", "PHISHING"], digits=4))

    importances = sorted(
        zip(FEATURE_NAMES, clf.feature_importances_),
        key=lambda item: item[1],
        reverse=True,
    )
    print("Top 10 Important Features:")
    for name, score in importances[:10]:
        print(f"  {name:<26} {score:.4f}")

    metrics = {
        "model_name": "url_random_forest",
        "scan_type": "URL",
        "version": "1.0.0",
        "accuracy": round(acc, 6),
        "precision": round(prec, 6),
        "recall": round(rec, 6),
        "f1_score": round(f1, 6),
        "confusion_matrix": cm.tolist(),
        "train_samples": int(len(y_train)),
        "test_samples": int(len(y_test)),
        "trained_at": datetime.now(timezone.utc).isoformat(),
    }

    model_bundle = {
        "model": clf,
        "feature_names": FEATURE_NAMES,
        "label_mapping": {0: "BENIGN", 1: "PHISHING"},
        "metrics": metrics,
    }

    model_path = MODELS_DIR / "url_rf_model.joblib"
    metrics_path = MODELS_DIR / "url_rf_metrics.json"
    joblib.dump(model_bundle, model_path, compress=3)
    metrics_path.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    size_mb = model_path.stat().st_size / (1024 * 1024)
    print(f"\nSaved model to: {model_path} ({size_mb:.2f} MB)")
    print(f"Saved metrics to: {metrics_path}")
    print(f"Completed in {time.time() - start:.1f}s")


if __name__ == "__main__":
    main()
