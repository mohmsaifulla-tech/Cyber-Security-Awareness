from pathlib import Path
import threading

import joblib
import numpy as np

from ml.url_features import extract_url_features
from ml.pdf_features import extract_pdf_features
from ml.apk_features import extract_apk_features

MODELS_DIR = Path(__file__).resolve().parent / "models"
URL_MODEL_PATH = MODELS_DIR / "url_rf_model.joblib"
PDF_MODEL_PATH = MODELS_DIR / "pdf_rf_model.joblib"
APK_MODEL_PATH = MODELS_DIR / "apk_rf_model.joblib"

_lock = threading.Lock()
_bundles = {}
_errors = {}


def _load_bundle(key: str, model_path: Path):
    if key in _bundles:
        return _bundles[key], None

    with _lock:
        if key in _bundles:
            return _bundles[key], None
        if not model_path.exists():
            _errors[key] = f"Model file not found: {model_path.name}"
            return None, _errors[key]
        try:
            _bundles[key] = joblib.load(model_path)
            _errors.pop(key, None)
            return _bundles[key], None
        except Exception as exc:
            _errors[key] = str(exc)
            return None, _errors[key]


def predict_url(url: str) -> dict:
    bundle, error = _load_bundle("url", URL_MODEL_PATH)
    if bundle is None:
        return {"available": False, "error": error or "URL ML model is unavailable."}

    model = bundle["model"]
    label_mapping = bundle.get("label_mapping", {0: "BENIGN", 1: "PHISHING"})
    metrics = bundle.get("metrics", {})

    features = np.asarray([extract_url_features(url)], dtype=np.float32)
    probs = model.predict_proba(features)[0]
    pred_class = int(model.predict(features)[0])

    benign_prob = float(probs[0])
    phishing_prob = float(probs[1])
    prediction = label_mapping.get(pred_class, "PHISHING" if pred_class == 1 else "BENIGN")

    return {
        "available": True,
        "model_name": metrics.get("model_name", "url_random_forest"),
        "model_version": metrics.get("version", "1.0.0"),
        "prediction": prediction,
        "phishing_probability": round(phishing_prob, 4),
        "benign_probability": round(benign_prob, 4),
        "confidence": round(max(phishing_prob, benign_prob), 4),
    }


def predict_pdf(file_path: str) -> dict:
    bundle, error = _load_bundle("pdf", PDF_MODEL_PATH)
    if bundle is None:
        return {"available": False, "error": error or "PDF ML model is unavailable."}

    model = bundle["model"]
    label_mapping = bundle.get("label_mapping", {0: "BENIGN", 1: "MALICIOUS"})
    metrics = bundle.get("metrics", {})

    features = np.asarray([extract_pdf_features(file_path)], dtype=np.float32)
    probs = model.predict_proba(features)[0]
    pred_class = int(model.predict(features)[0])

    benign_prob = float(probs[0])
    malicious_prob = float(probs[1])
    prediction = label_mapping.get(pred_class, "MALICIOUS" if pred_class == 1 else "BENIGN")

    return {
        "available": True,
        "model_name": metrics.get("model_name", "pdf_random_forest"),
        "model_version": metrics.get("version", "1.0.0"),
        "prediction": prediction,
        "malicious_probability": round(malicious_prob, 4),
        "benign_probability": round(benign_prob, 4),
        "confidence": round(max(malicious_prob, benign_prob), 4),
    }


def predict_apk(file_path: str, apk_obj=None) -> dict:
    bundle, error = _load_bundle("apk", APK_MODEL_PATH)
    if bundle is None:
        return {"available": False, "error": error or "APK ML model is unavailable."}

    model = bundle["model"]
    feature_names = bundle["feature_names"]
    label_mapping = bundle.get("label_mapping", {0: "BENIGN", 1: "MALICIOUS"})
    metrics = bundle.get("metrics", {})

    features = np.asarray(
        [extract_apk_features(file_path, feature_names, apk_obj=apk_obj)],
        dtype=np.float32,
    )
    probs = model.predict_proba(features)[0]
    pred_class = int(model.predict(features)[0])

    benign_prob = float(probs[0])
    malicious_prob = float(probs[1])
    prediction = label_mapping.get(pred_class, "MALICIOUS" if pred_class == 1 else "BENIGN")

    return {
        "available": True,
        "model_name": metrics.get("model_name", "apk_random_forest"),
        "model_version": metrics.get("version", "1.0.0"),
        "prediction": prediction,
        "malicious_probability": round(malicious_prob, 4),
        "benign_probability": round(benign_prob, 4),
        "confidence": round(max(malicious_prob, benign_prob), 4),
    }
