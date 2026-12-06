import os
import zipfile

from androguard.core.apk import APK

from ml.predictor import predict_apk


# Permissions that may deserve additional security attention.
HIGH_RISK_PERMISSIONS = {
    "android.permission.SEND_SMS": "Can send SMS messages.",
    "android.permission.READ_SMS": "Can read SMS messages.",
    "android.permission.RECEIVE_SMS": "Can receive SMS messages.",
    "android.permission.READ_CALL_LOG": "Can read call history.",
    "android.permission.WRITE_CALL_LOG": "Can modify call history.",
    "android.permission.RECORD_AUDIO": "Can record audio.",
    "android.permission.CAMERA": "Can access the camera.",
    "android.permission.READ_CONTACTS": "Can read contacts.",
    "android.permission.REQUEST_INSTALL_PACKAGES": "Can request installation of other applications.",
    "android.permission.SYSTEM_ALERT_WINDOW": "Can display windows over other applications.",
    "android.permission.ACCESS_FINE_LOCATION": "Can access precise location.",
    "android.permission.READ_PHONE_STATE": "Can access phone state information.",
}


def scan_apk(file_path):
    if not file_path or not os.path.isfile(file_path):
        raise ValueError("The uploaded APK file could not be found.")

    if not file_path.lower().endswith(".apk"):
        raise ValueError("Only Android APK files are supported.")

    if os.path.getsize(file_path) == 0:
        raise ValueError("The uploaded APK file is empty.")

    if os.path.getsize(file_path) > 100 * 1024 * 1024:
        raise ValueError("APK files must be 100 MB or smaller.")

    # Check whether the APK is a valid ZIP archive.
    if not zipfile.is_zipfile(file_path):
        raise ValueError("The uploaded file is not a valid APK archive.")

    with zipfile.ZipFile(file_path, "r") as archive:
        if archive.testzip() is not None:
            raise ValueError("The APK archive appears to be damaged.")

        if "AndroidManifest.xml" not in archive.namelist():
            raise ValueError("AndroidManifest.xml was not found in the APK.")

    try:
        apk = APK(file_path)

        if not apk.is_valid_APK():
            raise ValueError("Androguard could not validate this APK.")

        package_name = apk.get_package() or "Unknown"
        app_name = apk.get_app_name() or "Unknown"
        permissions = sorted(set(apk.get_permissions() or []))

        findings = []

        # Report permissions that need attention.
        for permission in permissions:
            if permission in HIGH_RISK_PERMISSIONS:
                findings.append(
                    f"{permission}: "
                    f"{HIGH_RISK_PERMISSIONS[permission]}"
                )

        # Identify potentially concerning permission combinations.
        permission_set = set(permissions)

        if (
            "android.permission.READ_SMS" in permission_set
            and "android.permission.SEND_SMS" in permission_set
        ):
            findings.append(
                "The application can both read and send SMS messages."
            )

        if (
            "android.permission.RECORD_AUDIO" in permission_set
            and "android.permission.ACCESS_FINE_LOCATION" in permission_set
        ):
            findings.append(
                "The application requests both microphone and precise location access."
            )

        if (
            "android.permission.SYSTEM_ALERT_WINDOW" in permission_set
            and "android.permission.REQUEST_INSTALL_PACKAGES" in permission_set
        ):
            findings.append(
                "The application requests overlay and package installation permissions."
            )

        # Machine Learning static APK classification (Random Forest)
        ml_analysis = predict_apk(file_path, apk_obj=apk)
        mal_prob = ml_analysis.get("malicious_probability", 0.0) if ml_analysis.get("available") else 0.0
        if ml_analysis.get("available"):
            if mal_prob >= 0.70:
                ml_analysis["prediction"] = "MALICIOUS"
                findings.append(
                    f"Machine Learning model classified this APK as MALICIOUS "
                    f"(malicious probability: {mal_prob * 100:.1f}%)."
                )
            elif mal_prob >= 0.55:
                ml_analysis["prediction"] = "SUSPICIOUS"
                findings.append(
                    f"Machine Learning model flagged moderate APK risk "
                    f"(malicious probability: {mal_prob * 100:.1f}%)."
                )
            else:
                ml_analysis["prediction"] = "BENIGN"

        # Assign combined heuristic + ML risk level.
        if mal_prob >= 0.70 or len(findings) >= 5:
            risk_level = "HIGH"
        elif mal_prob >= 0.55 or len(findings) >= 1:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        return {
            "scanner": "APK Scanner",
            "app_name": str(app_name),
            "package_name": str(package_name),
            "permissions": permissions,
            "permission_count": len(permissions),
            "risk_level": risk_level,
            "ml_analysis": ml_analysis,
            "total_indicators": len(findings),
            "findings": findings,
            "message": (
                "Multiple warning indicators detected."
                if risk_level == "HIGH"
                else "Potentially concerning permission or ML indicators were detected."
                if findings
                else "No configured permission or ML warning indicators were detected."
            ),
            "disclaimer": (
                "This result combines a trained Random Forest APK model with static "
                "Androguard manifest analysis. It does not execute the app or guarantee safety."
            )
        }

    except ValueError:
        raise

    except Exception as error:
        raise ValueError(
            "The APK could not be inspected. It may be damaged, "
            "unsupported, or use an unexpected format."
        ) from error
