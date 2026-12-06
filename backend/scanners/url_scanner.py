import re
import ipaddress
import socket
from urllib.parse import urlparse

import requests

from ml.predictor import predict_url


SUSPICIOUS_WORDS = [
    "login", "verify", "password", "account",
    "banking", "kyc", "urgent", "update",
    "free", "claim", "wallet"
]

URL_SHORTENERS = [
    "bit.ly", "tinyurl.com", "t.co",
    "is.gd", "cutt.ly"
]


def validate_public_domain(host):
    """Reject localhost, private IPs and non-public DNS results."""

    try:
        ip = ipaddress.ip_address(host)
        if not ip.is_global:
            raise ValueError("Private or internal addresses are not allowed.")
        return
    except ValueError as error:
        if "not allowed" in str(error):
            raise

    try:
        addresses = socket.getaddrinfo(
            host, None, type=socket.SOCK_STREAM
        )
    except socket.gaierror:
        raise ValueError("The website domain could not be resolved.")

    for address in addresses:
        ip = ipaddress.ip_address(address[4][0])
        if not ip.is_global:
            raise ValueError("Private or internal addresses are not allowed.")


def scan_url(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("A URL is required.")

    value = value.strip()

    if len(value) > 2048:
        raise ValueError("URL is too long.")

    if not re.match(r"^https?://", value, re.IGNORECASE):
        value = "https://" + value

    try:
        parsed = urlparse(value)
        hostname = parsed.hostname

        if (
            parsed.scheme not in ("http", "https")
            or not hostname
            or "." not in hostname
            or len(hostname) < 4
            or parsed.username is not None
            or parsed.password is not None
            or parsed.port is not None and not (1 <= parsed.port <= 65535)
        ):
            raise ValueError("Invalid URL.")

    except ValueError:
        raise ValueError("Please enter a valid HTTP or HTTPS URL.")

    host = hostname.lower().rstrip(".")
    findings = []

    # Original URL checks
    if parsed.scheme != "https":
        findings.append("The website does not use HTTPS encryption.")

    try:
        ip = ipaddress.ip_address(host)
        if not ip.is_global:
            raise ValueError("Private or internal addresses are not allowed.")
        findings.append("The website uses an IP address instead of a domain.")
    except ValueError as error:
        if "not allowed" in str(error):
            raise

    if host.startswith("xn--") or ".xn--" in host:
        findings.append("The domain contains Punycode characters.")

    if "@" in value:
        findings.append("The URL contains an @ symbol.")

    if len(value) > 120:
        findings.append("The URL is unusually long.")

    matched_words = [
        word for word in SUSPICIOUS_WORDS
        if word in value.lower()
    ]

    if matched_words:
        findings.append(
            "Potentially sensitive words found: "
            + ", ".join(matched_words)
        )

    if len(host.split(".")) > 4:
        findings.append("The domain contains many subdomains.")

    if host in URL_SHORTENERS:
        findings.append("The URL uses a link-shortening service.")

    # Basic domain reachability check.
    # Do not follow redirects or download website content.
    website_status = "Not checked"

    try:
        validate_public_domain(host)

        response = requests.get(
            value,
            headers={"User-Agent": "CyberSafe-Scanner/1.0"},
            timeout=5,
            allow_redirects=False,
            stream=True
        )

        website_status = response.status_code

        if 300 <= response.status_code < 400:
            findings.append(
                "The website returned a redirect. Its destination was not followed."
            )

        response.close()

    except ValueError:
        raise
    except requests.exceptions.RequestException:
        website_status = "Could not connect"
        findings.append(
            "The website could not be reached during this check."
        )

    # Machine Learning classification (Random Forest, calibrated thresholds)
    ml_analysis = predict_url(value)
    phish_prob = ml_analysis.get("phishing_probability", 0.0) if ml_analysis.get("available") else 0.0
    if ml_analysis.get("available"):
        if phish_prob >= 0.75:
            ml_analysis["prediction"] = "PHISHING"
            findings.append(
                f"Machine Learning model classified this domain as PHISHING "
                f"(phishing probability: {phish_prob * 100:.1f}%)."
            )
        elif phish_prob >= 0.65:
            ml_analysis["prediction"] = "SUSPICIOUS"
            findings.append(
                f"Machine Learning model flagged moderate phishing suspicion "
                f"(phishing probability: {phish_prob * 100:.1f}%)."
            )
        else:
            ml_analysis["prediction"] = "BENIGN"

    # Combined risk classification (ML + heuristics)
    if phish_prob >= 0.75 or len(findings) >= 3:
        risk = "HIGH"
    elif phish_prob >= 0.65 or findings:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    recommendations = []

    if risk == "HIGH":
        recommendations.append(
            "Avoid opening the website or entering personal information."
        )
    elif risk == "MEDIUM":
        recommendations.append(
            "Verify the domain carefully before sharing sensitive information."
        )
    else:
        recommendations.append(
            "No common warning indicators were detected. This does not guarantee safety."
        )

    return {
        "scanner": "URL Scanner",
        "url": value,
        "domain": host,
        "domain_information": "Domain format and public DNS resolution checked.",
        "https_information": (
            "The URL uses HTTPS."
            if parsed.scheme == "https"
            else "The URL does not use HTTPS."
        ),
        "connection_information": (
            f"Website returned HTTP status {website_status}."
            if isinstance(website_status, int)
            else str(website_status)
        ),
        "redirect_information": (
            "Redirect detected. CyberSafe did not follow or inspect the destination."
            if 300 <= website_status < 400
            else "No redirect response was observed; redirects were not followed."
        ) if isinstance(website_status, int) else "Redirect status was not checked because the website could not be reached.",
        "suspicious_pattern_information": (
            f"{len(findings)} indicator(s) detected (heuristic + ML)."
        ),
        "website_availability": (
            "Available"
            if isinstance(website_status, int) and website_status < 400
            else "Could not be verified"
        ),
        "risk_level": risk,
        "ml_analysis": ml_analysis,
        "findings": findings,
        "total_indicators": len(findings),
        "website_status": website_status,
        "recommendations": recommendations,
        "message": (
            "Multiple warning indicators detected."
            if risk == "HIGH"
            else "Some warning indicators detected."
            if risk == "MEDIUM"
            else "No common warning indicators detected."
        ),
        "disclaimer": (
            "This result combines a trained Random Forest ML model with preliminary "
            "heuristic checks. It is not a guaranteed malware or safety verdict."
        )
    }
