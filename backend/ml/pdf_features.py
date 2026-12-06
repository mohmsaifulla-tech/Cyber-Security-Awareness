import os
import re
import fitz  # PyMuPDF

PDF_FEATURE_NAMES = [
    "pdfsize",
    "pages",
    "title characters",
    "isEncrypted",
    "embedded files",
    "images",
    "text",
    "obj",
    "endobj",
    "stream",
    "endstream",
    "xref",
    "trailer",
    "startxref",
    "pageno",
    "encrypt",
    "ObjStm",
    "JS",
    "Javascript",
    "AA",
    "OpenAction",
    "Acroform",
    "JBIG2Decode",
    "RichMedia",
    "launch",
    "EmbeddedFile",
    "XFA",
]


def _count_bytes(data: bytes, pattern: bytes) -> int:
    return len(re.findall(pattern, data))


def extract_pdf_features(file_path: str) -> list[float]:
    """Static-only PDF feature extraction using PyMuPDF + raw structural keyword counts."""
    pdfsize_kb = os.path.getsize(file_path) / 1024.0

    with open(file_path, "rb") as f:
        raw = f.read()

    pages = 0
    title_chars = 0
    is_encrypted = 0
    embedded_files = 0
    images = 0
    has_text = 0

    with fitz.open(file_path) as doc:
        is_encrypted = 1 if doc.is_encrypted else 0
        pages = doc.page_count
        meta = doc.metadata or {}
        title_chars = len((meta.get("title") or "").strip())
        try:
            embedded_files = doc.embfile_count()
        except Exception:
            embedded_files = 0

        text_chars = 0
        for page in doc:
            text_chars += len((page.get_text("text") or "").strip())
            try:
                images += len(page.get_images(full=False))
            except Exception:
                pass
        has_text = 1 if text_chars > 0 else 0

    obj_cnt = _count_bytes(raw, rb"\b\d+\s+\d+\s+obj\b")
    endobj_cnt = _count_bytes(raw, rb"\bendobj\b")
    stream_cnt = _count_bytes(raw, rb"(?<!end)stream[\r\n]")
    endstream_cnt = _count_bytes(raw, rb"\bendstream\b")
    xref_cnt = _count_bytes(raw, rb"(?<!start)xref\b")
    trailer_cnt = _count_bytes(raw, rb"\btrailer\b")
    startxref_cnt = _count_bytes(raw, rb"\bstartxref\b")
    pageno_cnt = _count_bytes(raw, rb"/Page\b(?![sS])")
    encrypt_cnt = _count_bytes(raw, rb"/Encrypt\b")
    objstm_cnt = _count_bytes(raw, rb"/ObjStm\b")
    js_cnt = _count_bytes(raw, rb"/JS\b")
    javascript_cnt = _count_bytes(raw, rb"/JavaScript\b")
    aa_cnt = _count_bytes(raw, rb"/AA\b")
    openaction_cnt = _count_bytes(raw, rb"/OpenAction\b")
    acroform_cnt = _count_bytes(raw, rb"/AcroForm\b")
    jbig2_cnt = _count_bytes(raw, rb"/JBIG2Decode\b")
    richmedia_cnt = _count_bytes(raw, rb"/RichMedia\b")
    launch_cnt = _count_bytes(raw, rb"/Launch\b")
    embeddedfile_kw_cnt = _count_bytes(raw, rb"/EmbeddedFile\b")
    xfa_cnt = _count_bytes(raw, rb"/XFA\b")

    return [
        float(pdfsize_kb),
        float(pages),
        float(title_chars),
        float(is_encrypted),
        float(embedded_files),
        float(images),
        float(has_text),
        float(obj_cnt),
        float(endobj_cnt),
        float(stream_cnt),
        float(endstream_cnt),
        float(xref_cnt),
        float(trailer_cnt),
        float(startxref_cnt),
        float(pageno_cnt),
        float(encrypt_cnt),
        float(objstm_cnt),
        float(js_cnt),
        float(javascript_cnt),
        float(aa_cnt),
        float(openaction_cnt),
        float(acroform_cnt),
        float(jbig2_cnt),
        float(richmedia_cnt),
        float(launch_cnt),
        float(embeddedfile_kw_cnt),
        float(xfa_cnt),
    ]


def extract_pdf_features_dict(file_path: str) -> dict[str, float]:
    return dict(zip(PDF_FEATURE_NAMES, extract_pdf_features(file_path)))
