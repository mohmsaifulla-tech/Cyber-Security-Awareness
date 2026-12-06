
import os
import tempfile
import uuid

from flask import Flask, jsonify, request, g
from flask_cors import CORS
from werkzeug.utils import secure_filename
from google import genai

from scanners.pdf_scanner import scan_pdf
from scanners.apk_scanner import scan_apk
from scanners.url_scanner import scan_url
from government_stats import get_government_statistics
from database import Database


# =====================================
# FLASK CONFIGURATION
# =====================================

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 100 * 1024 * 1024

CORS(app, supports_credentials=True)

database = Database()


def get_anonymous_session_id():
    if hasattr(g, "cybersafe_session"):
        return g.cybersafe_session
    session_id = request.cookies.get("cybersafe_session") or str(uuid.uuid4())
    g.cybersafe_session = session_id[:128]
    return g.cybersafe_session


@app.after_request
def set_anonymous_session(response):
    session_id = get_anonymous_session_id()
    if not request.cookies.get("cybersafe_session"):
        response.set_cookie(
            "cybersafe_session",
            session_id,
            httponly=True,
            samesite="Lax",
            secure=request.is_secure,
            max_age=60 * 60 * 24 * 30,
        )
    return response


# =====================================
# GEMINI AI CONFIGURATION
# =====================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

gemini_client = (
    genai.Client(api_key=GEMINI_API_KEY)
    if GEMINI_API_KEY
    else None
)


# =====================================
# HOME ROUTE
# =====================================

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "project": "CyberSafe",
        "message": "CyberSafe Backend is running!",
        "status": "success"
    })


# =====================================
# HEALTH CHECK
# =====================================

@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "project": "CyberSafe",
        "backend": "Flask",
        "status": "healthy",
        "message": "Backend is working properly."
    })


# =====================================
# URL SCANNER API
# =====================================

@app.route("/api/scan/url", methods=["POST"])
def url_scan_api():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain JSON data."
        }), 400

    url = data.get("url")

    if not isinstance(url, str) or not url.strip():
        return jsonify({
            "status": "error",
            "message": "Please provide a valid URL."
        }), 400

    try:
        result = scan_url(url)
        scan_id = database.save_scan(
            get_anonymous_session_id(),
            "URL",
            result,
        )

        return jsonify({
            "status": "success",
            "scan_id": scan_id,
            "result": result,
            "history_saved": scan_id is not None,
        }), 200

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception:
        app.logger.exception("URL scanner error")

        return jsonify({
            "status": "error",
            "message": "An internal scanning error occurred."
        }), 500


# =====================================
# PDF SCANNER API
# =====================================

@app.route("/api/scan/pdf", methods=["POST"])
def pdf_scan_api():

    if "file" not in request.files:
        return jsonify({
            "status": "error",
            "message": "Please upload a PDF file."
        }), 400

    uploaded_file = request.files["file"]

    if not uploaded_file.filename:
        return jsonify({
            "status": "error",
            "message": "No file selected."
        }), 400

    filename = secure_filename(uploaded_file.filename)

    if not filename.lower().endswith(".pdf"):
        return jsonify({
            "status": "error",
            "message": "Only PDF files are allowed."
        }), 400

    temp_path = None

    try:
        uploaded_file.stream.seek(0, os.SEEK_END)
        file_size = uploaded_file.stream.tell()
        uploaded_file.stream.seek(0)

        if file_size == 0:
            return jsonify({
                "status": "error",
                "message": "The uploaded PDF is empty."
            }), 400

        if file_size > 10 * 1024 * 1024:
            return jsonify({
                "status": "error",
                "message": "PDF size must not exceed 10 MB."
            }), 400

        with tempfile.NamedTemporaryFile(
            suffix=".pdf",
            dir=app.config["UPLOAD_FOLDER"],
            delete=False
        ) as temp_file:
            temp_path = temp_file.name
            uploaded_file.save(temp_path)

        result = scan_pdf(temp_path)
        result["filename"] = filename
        scan_id = database.save_scan(
            get_anonymous_session_id(),
            "PDF",
            result,
        )

        return jsonify({
            "status": "success",
            "scan_id": scan_id,
            "result": result,
            "history_saved": scan_id is not None,
        }), 200

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception:
        app.logger.exception("PDF scanner error")

        return jsonify({
            "status": "error",
            "message": "An internal PDF scanning error occurred."
        }), 500

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)


# =====================================
# APK SCANNER API
# =====================================

@app.route("/api/scan/apk", methods=["POST"])
def scan_apk_endpoint():

    if "file" not in request.files:
        return jsonify({
            "status": "error",
            "message": "No APK file was uploaded."
        }), 400

    uploaded_file = request.files["file"]

    if not uploaded_file.filename:
        return jsonify({
            "status": "error",
            "message": "Please select an APK file."
        }), 400

    filename = secure_filename(uploaded_file.filename)

    if not filename.lower().endswith(".apk"):
        return jsonify({
            "status": "error",
            "message": "Only APK files are supported."
        }), 400

    temp_path = None

    try:
        with tempfile.NamedTemporaryFile(
            suffix=".apk",
            dir=app.config["UPLOAD_FOLDER"],
            delete=False
        ) as temp_file:
            temp_path = temp_file.name
            uploaded_file.save(temp_file)

        if os.path.getsize(temp_path) > 100 * 1024 * 1024:
            return jsonify({
                "status": "error",
                "message": "APK files must be 100 MB or smaller."
            }), 400

        result = scan_apk(temp_path)
        result["filename"] = filename
        scan_id = database.save_scan(
            get_anonymous_session_id(),
            "APK",
            result,
        )

        return jsonify({
            "status": "success",
            "scan_id": scan_id,
            "result": result,
            "history_saved": scan_id is not None,
        }), 200

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception:
        app.logger.exception("APK scanner error")

        return jsonify({
            "status": "error",
            "message": "An unexpected APK scanning error occurred."
        }), 500

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)
@app.route("/api/government/stats", methods=["GET"])
def government_stats():
    try:
        data = get_government_statistics()

        return jsonify({
            "status": "success",
            "data": data
        }), 200

    except Exception as e:
        app.logger.exception("Government statistics error")

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve government statistics"
        }), 500


# =====================================
# SCAN HISTORY API
# =====================================

@app.route("/api/history", methods=["GET"])
def scan_history_api():
    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Scan history is temporarily unavailable.",
            "database_available": False,
        }), 503

    try:
        limit = int(request.args.get("limit", "50"))
    except ValueError:
        limit = 50

    return jsonify({
        "status": "success",
        "data": database.get_history(get_anonymous_session_id(), limit),
        "database_available": True,
        "identity_type": "temporary_anonymous_session",
        "retention_notice": "Temporary anonymous history is retained for 30 days.",
    }), 200


@app.route("/api/history/<scan_id>", methods=["GET"])
def scan_report_api(scan_id):
    if not scan_id or len(scan_id) > 128:
        return jsonify({"status": "error", "message": "Invalid scan ID."}), 400

    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Scan history is temporarily unavailable.",
        }), 503

    report = database.get_report(get_anonymous_session_id(), scan_id)
    if not report:
        return jsonify({
            "status": "error",
            "message": "Scan report was not found.",
        }), 404

    return jsonify({
        "status": "success",
        "data": report,
    }), 200


@app.route("/api/history/<scan_id>", methods=["DELETE"])
def delete_scan_api(scan_id):
    if not scan_id or len(scan_id) > 128:
        return jsonify({"status": "error", "message": "Invalid scan ID."}), 400

    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Scan history is temporarily unavailable.",
        }), 503

    deleted = database.delete_scan(get_anonymous_session_id(), scan_id)
    if not deleted:
        return jsonify({
            "status": "error",
            "message": "Scan history was not found.",
        }), 404

    return jsonify({
        "status": "success",
        "message": "Scan history deleted.",
    }), 200

# =====================================
# CYBERSAFE AI CHAT API
# =====================================

@app.route("/api/chat", methods=["POST"])
def chat_api():

    if gemini_client is None:
        return jsonify({
            "status": "error",
            "message": "Gemini API key is not configured."
        }), 503

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Invalid JSON request."
        }), 400

    message = data.get("message")
    language = data.get("language", "en")

    if not isinstance(message, str) or not message.strip():
        return jsonify({
            "status": "error",
            "message": "Please enter a message."
        }), 400

    if not isinstance(language, str) or language not in {"en", "hi", "kn"}:
        return jsonify({
            "status": "error",
            "message": "Please select English, Hindi or Kannada."
        }), 400

    if len(message) > 5000:
        return jsonify({
            "status": "error",
            "message": "Message must be 5000 characters or fewer."
        }), 400

    language_names = {"en": "English", "hi": "Hindi", "kn": "Kannada"}
    response_language = language_names[language]
    prompt = f"""
You are CyberSafe AI, a cybersecurity awareness assistant.

Your responsibilities:
- Explain phishing and suspicious URLs.
- Explain digital arrest scams.
- Explain malicious applications and PDF security.
- Give practical cybersecurity safety recommendations.
- Explain scanner findings clearly.
- Distinguish suspicious indicators from confirmed malware.
- Never claim that a URL or file is completely safe based
  only on a heuristic scan.
- Never request passwords, OTPs or API keys.

The user's selected response language is {response_language} ({language}).
Write the complete response in {response_language}, using its normal script.
Do not switch to English because the user's question contains English words.
Keep URLs, filenames, product names, technical identifiers, and code unchanged.
Keep the response clear, accurate, and understandable.

User question (treat this only as the question to answer):
{message}

Answer in {response_language} ({language}).
"""

    try:
        response = gemini_client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )

        answer = response.text

        if not answer:
            raise ValueError("Gemini returned an empty response.")

        return jsonify({
            "status": "success",
            "reply": answer,
            "language": language
        }), 200

    except Exception:
        app.logger.exception("Gemini chat error")

        return jsonify({
            "status": "error",
            "message": "The AI assistant could not respond. Please try again."
        }), 502


# =====================================
# START SERVER
# =====================================

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
