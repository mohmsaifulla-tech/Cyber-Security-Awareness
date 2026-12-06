import json
from pathlib import Path
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

from ml.train_url_model import find_dataset_csv as find_url_csv, load_dataset as load_url
from ml.train_pdf_model import load_dataset as load_pdf, DATASETS_DIR as PDF_DIR
from ml.train_apk_model import load_dataset as load_apk, DATASETS_DIR as APK_DIR

MODELS_DIR = Path("/app/ml/models")

def eval_lr(name, X, y, rf_metrics_file):
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.20, random_state=42, stratify=y)
    lr = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000, class_weight="balanced", random_state=42))
    lr.fit(X_tr, y_tr)
    y_pred = lr.predict(X_te)
    rf = json.loads((MODELS_DIR / rf_metrics_file).read_text(encoding="utf-8"))
    print(f"\n=== {name} ===")
    print(f"Random Forest       -> Acc: {rf['accuracy']:.4f} | Prec: {rf['precision']:.4f} | Rec: {rf['recall']:.4f} | F1: {rf['f1_score']:.4f}")
    print(f"Logistic Regression -> Acc: {accuracy_score(y_te, y_pred):.4f} | Prec: {precision_score(y_te, y_pred):.4f} | Rec: {recall_score(y_te, y_pred):.4f} | F1: {f1_score(y_te, y_pred):.4f}")

X_u, y_u = load_url(find_url_csv())
eval_lr("URL (PhiUSIIL)", X_u, y_u, "url_rf_metrics.json")

X_p, y_p = load_pdf(sorted(PDF_DIR.rglob("*.csv"))[0])
eval_lr("PDF (CIC-Evasive-PDFMal2022)", X_p, y_p, "pdf_rf_metrics.json")

_, X_a, y_a = load_apk(sorted(APK_DIR.rglob("*.csv"))[0])
eval_lr("APK (TUANDROMD)", X_a, y_a, "apk_rf_metrics.json")
