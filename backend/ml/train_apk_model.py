import csv
import json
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

DATASETS_DIR = Path(__file__).resolve().parent / "datasets" / "apk"
MODELS_DIR = Path(__file__).resolve().parent / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)


def load_dataset(csv_path: Path):
    X_rows = []
    y_rows = []
    skipped = 0

    with csv_path.open("r", encoding="utf-8", errors="replace", newline="") as f:
        reader = csv.DictReader(f)
        cols = reader.fieldnames
        label_col = cols[-1]
        feature_names = cols[:-1]

        for row in reader:
            raw_label = (row.get(label_col) or "").strip().lower()
            if raw_label == "goodware":
                y = 0
            elif raw_label == "malware":
                y = 1
            else:
                skipped += 1
                continue

            feats = []
            for col in feature_names:
                val = (row.get(col) or "").strip()
                try:
                    feats.append(float(val))
                except ValueError:
                    feats.append(0.0)
            X_rows.append(feats)
            y_rows.append(y)

    print(f"Loaded {len(y_rows)} APK records across {len(feature_names)} features (skipped {skipped} invalid rows).")
    return feature_names, np.asarray(X_rows, dtype=np.float32), np.asarray(y_rows, dtype=np.int64)


def main():
    start = time.time()
    csv_path = sorted(DATASETS_DIR.rglob("*.csv"))[0]
    print(f"Using dataset: {csv_path}")

    feature_names, X, y = load_dataset(csv_path)
    print(f"Class distribution -> BENIGN (0): {int(np.sum(y == 0))} | MALICIOUS (1): {int(np.sum(y == 1))}")

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"Split -> Train: {len(y_train)} | Test: {len(y_test)}")

    clf = RandomForestClassifier(
        n_estimators=200,
        max_depth=24,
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

    print("\n=== APK TEST SET EVALUATION (MALICIOUS = 1) ===")
    print(f"Accuracy : {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall   : {rec:.4f}")
    print(f"F1-Score : {f1:.4f}")
    print("\nConfusion Matrix [[TN, FP], [FN, TP]]:")
    print(cm)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=["BENIGN", "MALICIOUS"], digits=4))

    importances = sorted(zip(feature_names, clf.feature_importances_), key=lambda x: x[1], reverse=True)
    print("Top 10 Important APK Features:")
    for name, score in importances[:10]:
        print(f"  {name:<58} {score:.4f}")

    metrics = {
        "model_name": "apk_random_forest",
        "scan_type": "APK",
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
        "feature_names": feature_names,
        "label_mapping": {0: "BENIGN", 1: "MALICIOUS"},
        "metrics": metrics,
    }

    model_path = MODELS_DIR / "apk_rf_model.joblib"
    metrics_path = MODELS_DIR / "apk_rf_metrics.json"
    joblib.dump(model_bundle, model_path, compress=3)
    metrics_path.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    size_mb = model_path.stat().st_size / (1024 * 1024)
    print(f"\nSaved APK model to: {model_path} ({size_mb:.2f} MB)")
    print(f"Completed in {time.time() - start:.1f}s")


if __name__ == "__main__":
    main()
