import os
import re
import secrets
import smtplib
import tempfile
import uuid
from email.message import EmailMessage

from flask import Flask, jsonify, request, g
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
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

AUTH_COOKIE_NAME = "cybersafe_auth"
EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def get_client_ip():
    forwarded = request.headers.get("X-Forwarded-For", "")
    if forwarded:
        return forwarded.split(",")[0].strip()[:64]
    return (request.remote_addr or "unknown")[:64]


def get_anonymous_session_id():
    if hasattr(g, "cybersafe_session"):
        return g.cybersafe_session
    session_id = request.cookies.get("cybersafe_session") or str(uuid.uuid4())
    g.cybersafe_session = session_id[:128]
    return g.cybersafe_session


def get_current_user():
    if hasattr(g, "current_user"):
        return g.current_user
    token = request.cookies.get(AUTH_COOKIE_NAME)
    user = database.get_user_by_auth_token(token) if token else None
    g.current_user = user
    return user


def get_current_user_id():
    user = get_current_user()
    return user["user_id"] if user else None


def _set_auth_cookie(response, token):
    response.set_cookie(
        AUTH_COOKIE_NAME,
        token,
        httponly=True,
        samesite="Lax",
        secure=request.is_secure,
        max_age=60 * 60 * 24 * 30,
        path="/",
    )
    return response


def _clear_auth_cookie(response):
    response.delete_cookie(
        AUTH_COOKIE_NAME,
        samesite="Lax",
        path="/",
    )
    return response


def _send_reset_email_if_configured(recipient_email, reset_code):
    smtp_host = os.getenv("SMTP_HOST", "").strip()
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER", "").strip()
    smtp_password = os.getenv("SMTP_PASSWORD", "").strip()
    if not (smtp_host and smtp_user and smtp_password):
        return False

    msg = EmailMessage()
    msg["Subject"] = "CyberSafe Password Reset Code"
    msg["From"] = smtp_user
    msg["To"] = recipient_email
    msg.set_content(
        f"Your CyberSafe password reset code is: {reset_code}\n\n"
        "This code expires in 15 minutes. If you did not request this, ignore this email."
    )
    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
        return True
    except Exception:
        app.logger.exception("SMTP reset email error")
        return False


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
# HOME & HEALTH ROUTES
# =====================================

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "project": "CyberSafe",
        "message": "CyberSafe Backend is running!",
        "status": "success"
    })


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "project": "CyberSafe",
        "backend": "Flask",
        "status": "healthy",
        "message": "Backend is working properly."
    })


# =====================================
# USER AUTHENTICATION API
# =====================================

@app.route("/api/auth/register", methods=["POST"])
def auth_register_api():
    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Database is temporarily unavailable."
        }), 503

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain JSON data."
        }), 400

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = data.get("password", "")

    if len(name) < 2 or len(name) > 100:
        return jsonify({
            "status": "error",
            "message": "Name must be between 2 and 100 characters."
        }), 400

    if not EMAIL_REGEX.match(email) or len(email) > 255:
        return jsonify({
            "status": "error",
            "message": "Please enter a valid email address."
        }), 400

    if not isinstance(password, str) or len(password) < 6 or len(password) > 128:
        return jsonify({
            "status": "error",
            "message": "Password must be at least 6 characters long."
        }), 400

    password_hash = generate_password_hash(password)
    user, error_message = database.create_user(name, email, password_hash)
    if error_message or not user:
        status_code = 409 if "already exists" in (error_message or "") else 500
        return jsonify({
            "status": "error",
            "message": error_message or "Unable to register user."
        }), status_code

    token = database.create_auth_session(user["user_id"])
    response = jsonify({
        "status": "success",
        "message": "Account created successfully.",
        "user": user,
    })
    if token:
        _set_auth_cookie(response, token)
    return response, 201


@app.route("/api/auth/login", methods=["POST"])
def auth_login_api():
    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Database is temporarily unavailable."
        }), 503

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain JSON data."
        }), 400

    email = str(data.get("email", "")).strip().lower()
    password = data.get("password", "")

    if not email or not isinstance(password, str) or not password:
        return jsonify({
            "status": "error",
            "message": "Please enter your email and password."
        }), 400

    client_ip = get_client_ip()
    locked, retry_mins = database.is_login_locked(email, client_ip)
    if locked:
        return jsonify({
            "status": "error",
            "message": f"Too many failed login attempts. Try again in {retry_mins} minute(s) or reset your password."
        }), 429

    user_doc = database.get_user_by_email(email)
    if not user_doc or not check_password_hash(user_doc.get("password_hash", ""), password):
        database.record_failed_login(email, client_ip)
        return jsonify({
            "status": "error",
            "message": "Invalid email or password."
        }), 401

    database.clear_failed_logins(email, client_ip)
    token = database.create_auth_session(user_doc["user_id"])
    if not token:
        return jsonify({
            "status": "error",
            "message": "Unable to start login session. Please try again."
        }), 500

    safe_user = database.get_user_by_id(user_doc["user_id"])
    response = jsonify({
        "status": "success",
        "message": "Logged in successfully.",
        "user": safe_user,
    })
    _set_auth_cookie(response, token)
    return response, 200


@app.route("/api/auth/forgot-password", methods=["POST"])
def auth_forgot_password_api():
    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Database is temporarily unavailable."
        }), 503

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain JSON data."
        }), 400

    email = str(data.get("email", "")).strip().lower()
    if not EMAIL_REGEX.match(email):
        return jsonify({
            "status": "error",
            "message": "Please enter a valid email address."
        }), 400

    user_doc = database.get_user_by_email(email)
    if not user_doc:
        return jsonify({
            "status": "success",
            "message": "If an account exists for that email, a 6-digit reset code has been generated (valid for 15 minutes).",
        }), 200

    reset_code = f"{secrets.randbelow(900000) + 100000}"
    code_hash = generate_password_hash(reset_code)
    if not database.create_password_reset(email, code_hash):
        return jsonify({
            "status": "error",
            "message": "Unable to create reset code right now."
        }), 500

    email_sent = _send_reset_email_if_configured(email, reset_code)
    payload = {
        "status": "success",
        "message": (
            "A 6-digit reset code has been sent to your email (valid for 15 minutes)."
            if email_sent
            else "Local demo mode: use the 6-digit reset code below (valid for 15 minutes)."
        ),
    }
    if not email_sent:
        payload["demo_reset_code"] = reset_code

    return jsonify(payload), 200


@app.route("/api/auth/reset-password", methods=["POST"])
def auth_reset_password_api():
    if not database.available:
        return jsonify({
            "status": "error",
            "message": "Database is temporarily unavailable."
        }), 503

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Request must contain JSON data."
        }), 400

    email = str(data.get("email", "")).strip().lower()
    code = str(data.get("code", "")).strip()
    new_password = data.get("new_password", "")

    if not EMAIL_REGEX.match(email):
        return jsonify({
            "status": "error",
            "message": "Please enter a valid email address."
        }), 400

    if not code.isdigit() or len(code) != 6:
        return jsonify({
            "status": "error",
            "message": "Please enter the 6-digit reset code."
        }), 400

    if not isinstance(new_password, str) or len(new_password) < 6 or len(new_password) > 128:
        return jsonify({
            "status": "error",
            "message": "New password must be at least 6 characters long."
        }), 400

    ok, err = database.verify_and_consume_password_reset(
        email, code, check_password_hash
    )
    if not ok:
        return jsonify({
            "status": "error",
            "message": err or "Invalid or expired reset code."
        }), 400

    new_hash = generate_password_hash(new_password)
    if not database.update_user_password(email, new_hash):
        return jsonify({
            "status": "error",
            "message": "Unable to update password."
        }), 500

    response = jsonify({
        "status": "success",
        "message": "Password reset successfully. All previous sessions were signed out. Please log in with your new password."
    })
    _clear_auth_cookie(response)
    return response, 200


@app.route("/api/auth/logout", methods=["POST"])
def auth_logout_api():
    token = request.cookies.get(AUTH_COOKIE_NAME)
    if token:
        database.delete_auth_session(token)
    response = jsonify({
        "status": "success",
        "message": "Logged out successfully.",
    })
    _clear_auth_cookie(response)
    return response, 200


@app.route("/api/auth/me", methods=["GET"])
def auth_me_api():
    user = get_current_user()
    return jsonify({
        "status": "success",
        "authenticated": user is not None,
        "user": user,
    }), 200


# =====================================

# =====================================
# ADMIN API (ROLE-BASED ACCESS CONTROL)
# =====================================

def _require_admin():
    user = get_current_user()
    if not user:
        return None, (jsonify({
            "status": "error",
            "message": "Admin login required."
        }), 401)
    if user.get("role") != "admin":
        return None, (jsonify({
            "status": "error",
            "message": "Forbidden: Admin privileges required."
        }), 403)
    return user, None


@app.route("/api/admin/overview", methods=["GET"])
def admin_overview_api():
    _admin, err = _require_admin()
    if err:
        return err
    overview = database.get_admin_overview()
    if overview is None:
        return jsonify({"status": "error", "message": "Database unavailable."}), 503
    return jsonify({"status": "success", "data": overview}), 200


@app.route("/api/admin/users", methods=["GET"])
def admin_users_api():
    _admin, err = _require_admin()
    if err:
        return err
    return jsonify({"status": "success", "data": database.list_all_users()}), 200


@app.route("/api/admin/scans", methods=["GET"])
def admin_scans_api():
    _admin, err = _require_admin()
    if err:
        return err
    return jsonify({"status": "success", "data": database.list_all_scans()}), 200


@app.route("/api/admin/users/<target_user_id>", methods=["DELETE"])
def admin_delete_user_api(target_user_id):
    admin_user, err = _require_admin()
    if err:
        return err
    if target_user_id == admin_user.get("user_id"):
        return jsonify({
            "status": "error",
            "message": "You cannot delete your own active admin account."
        }), 400
    deleted = database.delete_user_by_id(target_user_id)
    if not deleted:
        return jsonify({"status": "error", "message": "User not found."}), 404
    return jsonify({"status": "success", "message": "User deleted."}), 200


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
            user_id=get_current_user_id(),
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
            user_id=get_current_user_id(),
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
            user_id=get_current_user_id(),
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

    except Exception:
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

    user = get_current_user()
    user_id = user["user_id"] if user else None

    return jsonify({
        "status": "success",
        "data": database.get_history(get_anonymous_session_id(), limit, user_id=user_id),
        "database_available": True,
        "identity_type": "authenticated_user" if user_id else "temporary_anonymous_session",
        "retention_notice": (
            f"Signed in as {user['name']}. Scan history is retained for 30 days."
            if user
            else "Temporary anonymous history is retained for 30 days."
        ),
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

    report = database.get_report(
        get_anonymous_session_id(),
        scan_id,
        user_id=get_current_user_id(),
    )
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

    deleted = database.delete_scan(
        get_anonymous_session_id(),
        scan_id,
        user_id=get_current_user_id(),
    )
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
        answer = None
        last_err = None
        for model_name in ("gemini-3.5-flash-lite", "gemini-2.5-flash", "gemini-2.5-flash-lite"):
            try:
                response = gemini_client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                )
                if response and response.text:
                    answer = response.text
                    break
            except Exception as model_err:
                last_err = model_err
                app.logger.warning("Gemini model %s unavailable, trying fallback", model_name)

        if not answer:
            raise last_err or ValueError("Gemini returned an empty response.")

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
        host="0.0.0.0",  # nosec B104
        port=5000,
        debug=False
    )