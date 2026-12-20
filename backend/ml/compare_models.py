import json
import time
from pathlib import Path

from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import LinearSVC, SVC
from xgboost import XGBClassifier

# from ml.train_url_model import find_dataset_csv as find_url_csv, load_dataset as load_url
# from ml.train_pdf_model import load_dataset as load_pdf, DATASETS_DIR as PDF_DIR
# from ml.train_apk_model import load_dataset as load_apk, DATASETS_DIR as APK_DIR

from train_url_model import find_dataset_csv as find_url_csv, load_dataset as load_url
from train_pdf_model import load_dataset as load_pdf, DATASETS_DIR as PDF_DIR
from train_apk_model import load_dataset as load_apk, DATASETS_DIR as APK_DIR


# MODELS_DIR = Path("/app/ml/models")
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
MODELS_DIR = BASE_DIR / "models"



def evaluate_all(name, X, y, rf_metrics_file, fast_svm=False):
    X_tr, X_te, y_tr, y_te = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    rf = json.loads((MODELS_DIR / rf_metrics_file).read_text(encoding="utf-8"))
    results = [{
        "algorithm": "Random Forest (Deployed)",
        "accuracy": round(float(rf["accuracy"]), 4),
        "precision": round(float(rf["precision"]), 4),
        "recall": round(float(rf["recall"]), 4),
        "f1_score": round(float(rf["f1_score"]), 4),
        "train_sec": "-",
        "pred_ms": "-",
    }]

    svm_model = (
        LinearSVC(class_weight="balanced", max_iter=3000, random_state=42)
        if fast_svm
        else SVC(kernel="rbf", class_weight="balanced", random_state=42)
    )

    candidates = [
        ("Logistic Regression", make_pipeline(
            StandardScaler(),
            LogisticRegression(max_iter=1000, class_weight="balanced", random_state=42),
        )),
        ("SVM", make_pipeline(StandardScaler(), svm_model)),
        ("KNN (k=5)", make_pipeline(
            StandardScaler(),
            KNeighborsClassifier(n_neighbors=5, n_jobs=-1),
        )),
        ("XGBoost", XGBClassifier(
            n_estimators=200,
            max_depth=6,
            learning_rate=0.1,
            subsample=0.8,
            colsample_bytree=0.8,
            eval_metric="logloss",
            n_jobs=-1,
            random_state=42,
        )),
    ]

    for algo_name, model in candidates:
        t0 = time.perf_counter()
        model.fit(X_tr, y_tr)
        train_sec = time.perf_counter() - t0

        t1 = time.perf_counter()
        y_pred = model.predict(X_te)
        pred_ms = (time.perf_counter() - t1) * 1000.0

        results.append({
            "algorithm": algo_name,
            "accuracy": round(float(accuracy_score(y_te, y_pred)), 4),
            "precision": round(float(precision_score(y_te, y_pred, zero_division=0)), 4),
            "recall": round(float(recall_score(y_te, y_pred, zero_division=0)), 4),
            "f1_score": round(float(f1_score(y_te, y_pred, zero_division=0)), 4),
            "train_sec": round(train_sec, 2),
            "pred_ms": round(pred_ms, 1),
        })

    print(f"\n=== {name} (Train: {len(y_tr)} | Test: {len(y_te)}) ===")
    print(f"{'Algorithm':<26} | {'Acc':>7} | {'Prec':>7} | {'Rec':>7} | {'F1':>7} | {'Train(s)':>8} | {'Pred(ms)':>8}")
    print("-" * 86)
    for r in results:
        print(
            f"{r['algorithm']:<26} | {r['accuracy']:>7.4f} | {r['precision']:>7.4f} | "
            f"{r['recall']:>7.4f} | {r['f1_score']:>7.4f} | {str(r['train_sec']):>8} | {str(r['pred_ms']):>8}"
        )
    return results


def main():
    summary = {}
    X_u, y_u = load_url(find_url_csv())
    summary["URL (PhiUSIIL)"] = evaluate_all("URL (PhiUSIIL)", X_u, y_u, "url_rf_metrics.json", fast_svm=True)

    X_p, y_p = load_pdf(sorted(PDF_DIR.rglob("*.csv"))[0])
    summary["PDF (CIC-Evasive-PDFMal2022)"] = evaluate_all("PDF (CIC-Evasive-PDFMal2022)", X_p, y_p, "pdf_rf_metrics.json")

    _, X_a, y_a = load_apk(sorted(APK_DIR.rglob("*.csv"))[0])
    summary["APK (TUANDROMD)"] = evaluate_all("APK (TUANDROMD)", X_a, y_a, "apk_rf_metrics.json")

    out_path = MODELS_DIR / "model_comparison_results.json"
    out_path.write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(f"\nSaved comparison report to: {out_path}")


if __name__ == "__main__":
    main()