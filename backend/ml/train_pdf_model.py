import csv
import json
import re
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

from ml.pdf_features import PDF_FEATURE_NAMES

DATASETS_DIR = Path(__file__).resolve().parent / "datasets" / "pdf"
MODELS_DIR = Path(__file__).resolve().parent / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)

NUM_RE = re.compile(r"-?\d+(?:\.\d+)?")


def parse_cell(col: str, val: str) -> float:
    s = (val or "").strip()
    if col == "text":
        low = s.lower()
        if low == "yes":
            return 1.0
        return 0.0
    m = NUM_RE.search(s)
    if not m:
        return 0.0
    num = float(m.group(0))
    return max(0.0, num)


def load_dataset(csv_path: Path):
    X_rows = []
    y_rows = []
    skipped = 0

    with csv_path.open("r", encoding="utf-8", errors="replace", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            raw_label = (row.get("Class") or "").strip().lower()
            if raw_label == "benign":
                y = 0
            elif raw_label == "malicious":
                y = 1
            else:
                skipped += 1
                continue

            feats = [parse_cell(col, row.get(col, "")) for col in PDF_FEATURE_NAMES]
            X_rows.append(feats)
            y_rows.append(y)

    print(f"Loaded {len(y_rows)} PDF records (skipped {skipped} invalid label rows).")
    return np.asarray(X_rows, dtype=np.float32), np.asarray(y_rows, dtype=np.int64)


def main():
    start = time.time()
    csv_path = sorted(DATASETS_DIR.rglob("*.csv"))[0]
    print(f"Using dataset: {csv_path}")

    X, y = load_dataset(csv_path)
    print(f"Class distribution -> BENIGN (0): {int(np.sum(y == 0))} | MALICIOUS (1): {int(np.sum(y == 1))}")

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"Split -> Train: {len(y_train)} | Test: {len(y_test)}")

    clf = RandomForestClassifier(
        n_estimators=200,
        max_depth=20,
        min_samples_split=4,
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

    print("\n=== PDF TEST SET EVALUATION (MALICIOUS = 1) ===")
    print(f"Accuracy : {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall   : {rec:.4f}")
    print(f"F1-Score : {f1:.4f}")
    print("\nConfusion Matrix [[TN, FP], [FN, TP]]:")
    print(cm)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=["BENIGN", "MALICIOUS"], digits=4))

    importances = sorted(zip(PDF_FEATURE_NAMES, clf.feature_importances_), key=lambda x: x[1], reverse=True)
    print("Top 10 Important PDF Features:")
    for name, score in importances[:10]:
        print(f"  {name:<22} {score:.4f}")

    metrics = {
        "model_name": "pdf_random_forest",
        "scan_type": "PDF",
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
        "feature_names": PDF_FEATURE_NAMES,
        "label_mapping": {0: "BENIGN", 1: "MALICIOUS"},
        "metrics": metrics,
    }

    model_path = MODELS_DIR / "pdf_rf_model.joblib"
    metrics_path = MODELS_DIR / "pdf_rf_metrics.json"
    joblib.dump(model_bundle, model_path, compress=3)
    metrics_path.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    size_mb = model_path.stat().st_size / (1024 * 1024)
    print(f"\nSaved PDF model to: {model_path} ({size_mb:.2f} MB)")
    print(f"Completed in {time.time() - start:.1f}s")


if __name__ == "__main__":
    main()
