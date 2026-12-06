import re
import fitz  # PyMuPDF

from ml.predictor import predict_pdf


SUSPICIOUS_PATTERNS = {
    "Sensitive information request": (
        r"\b(password|bank account|OTP|PIN|CVV)\b"
    ),
    "Urgency-related language": (
        r"\b(urgent|immediately|act now|final warning)\b"
    ),
    "Account suspension claims": (
        r"\b(account suspended|account blocked)\b"
    ),
    "Account verification requests": (
        r"\b(verify your account|update your KYC)\b"
    ),
    "Prize or reward claims": (
        r"\b(prize winner|claim your reward|lottery winner)\b"
    )
}


def scan_pdf(file_path):
    """
    Inspect PDF text, links, metadata, and static ML structural features.
    Does not execute embedded scripts or macros.
    """

    findings = []
    extracted_links = []
    extracted_text = ""

    try:
        with fitz.open(file_path) as document:

            if document.is_encrypted:
                raise ValueError(
                    "Password-protected PDFs are not supported."
                )

            if document.page_count == 0:
                raise ValueError("The PDF contains no pages.")

            if document.page_count > 100:
                raise ValueError(
                    "PDF files with more than 100 pages are not supported."
                )

            page_count = document.page_count

            for page in document:

                # Extract readable text
                page_text = page.get_text("text")
                extracted_text += page_text + "\n"

                # Extract clickable links
                for link in page.get_links():

                    uri = link.get("uri")

                    if uri:
                        extracted_links.append(uri)

                    elif link.get("kind") not in (None, 0, 1, 2):
                        findings.append(
                            "A non-standard PDF link action was detected."
                        )

            # Check extracted text for suspicious patterns
            for label, pattern in SUSPICIOUS_PATTERNS.items():

                if re.search(pattern, extracted_text, re.IGNORECASE):
                    findings.append(
                        f"Potential warning indicator: {label}."
                    )

            # Inspect extracted links
            for link in extracted_links:

                if not link.lower().startswith("https://"):
                    findings.append(
                        f"An extracted link does not use HTTPS: {link}"
                    )

            extracted_links = list(dict.fromkeys(extracted_links))
            findings = list(dict.fromkeys(findings))

        # Machine Learning static PDF classification (Random Forest)
        ml_analysis = predict_pdf(file_path)
        mal_prob = ml_analysis.get("malicious_probability", 0.0) if ml_analysis.get("available") else 0.0
        if ml_analysis.get("available"):
            if mal_prob >= 0.70:
                ml_analysis["prediction"] = "MALICIOUS"
                findings.append(
                    f"Machine Learning model classified this PDF as SUSPICIOUS/MALICIOUS "
                    f"(malicious probability: {mal_prob * 100:.1f}%)."
                )
            elif mal_prob >= 0.55:
                ml_analysis["prediction"] = "SUSPICIOUS"
                findings.append(
                    f"Machine Learning model flagged moderate PDF risk "
                    f"(malicious probability: {mal_prob * 100:.1f}%)."
                )
            else:
                ml_analysis["prediction"] = "BENIGN"

        total_indicators = len(findings)
        if not findings:
            findings.append(
                "No warning indicators from this static heuristic and ML inspection were detected."
            )

        if mal_prob >= 0.70 or total_indicators >= 3:
            risk_level = "HIGH"
        elif mal_prob >= 0.55 or total_indicators >= 1:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        return {
            "scanner": "PDF Scanner",
            "filename": file_path.split("/")[-1].split("\\")[-1],
            "pages": page_count,
            "extracted_characters": len(extracted_text),
            "extracted_links": extracted_links,
            "total_links": len(extracted_links),
            "risk_level": risk_level,
            "ml_analysis": ml_analysis,
            "total_indicators": total_indicators,
            "findings": findings,
            "message": (
                "Multiple warning indicators detected."
                if risk_level == "HIGH"
                else "Some warning indicators detected."
                if risk_level == "MEDIUM"
                else "No common warning indicators detected."
            ),
            "disclaimer": (
                "This result combines a trained Random Forest PDF model with static "
                "PyMuPDF inspection. It does not execute embedded scripts or guarantee safety."
            )
        }

    except fitz.FileDataError:
        raise ValueError("The uploaded file is not a valid PDF.")

    except fitz.FileNotFoundError:
        raise ValueError("The PDF file could not be found.")

    except fitz.EmptyFileError:
        raise ValueError("The uploaded PDF is empty.")

    except ValueError:
        raise

    except Exception as error:
        raise ValueError(
            "The PDF could not be inspected. It may be damaged or unsupported."
        ) from error
