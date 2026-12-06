import zipfile
from androguard.core.apk import APK


def extract_apk_features(file_path: str, feature_names: list[str], apk_obj=None) -> list[float]:
    apk = apk_obj if apk_obj is not None else APK(file_path)

    raw_permissions = apk.get_permissions() or []
    perm_short_set = set()
    for perm in raw_permissions:
        if isinstance(perm, str) and perm.strip():
            p = perm.strip()
            perm_short_set.add(p)
            perm_short_set.add(p.rsplit(".", 1)[-1])

    dex_blob = b""
    try:
        with zipfile.ZipFile(file_path, "r") as zf:
            dex_chunks = [
                zf.read(name)
                for name in zf.namelist()
                if name.startswith("classes") and name.endswith(".dex")
            ]
            dex_blob = b"\n".join(dex_chunks)
    except Exception:
        dex_blob = b""

    vector = []
    for col in feature_names:
        if "->" in col:
            cls_part, method_part = col.split("->", 1)
            # Fix TUANDROMD CSV typo ("getLastKgoodwarewnLocation" -> "getLastKnownLocation")
            method_part = method_part.replace("Kgoodwarewn", "Known")
            cls_bytes = cls_part.encode("utf-8", errors="ignore")
            method_bytes = method_part.encode("utf-8", errors="ignore")
            present = 1.0 if (dex_blob and cls_bytes in dex_blob and method_bytes in dex_blob) else 0.0
            vector.append(present)
        else:
            vector.append(1.0 if col in perm_short_set else 0.0)

    return vector
