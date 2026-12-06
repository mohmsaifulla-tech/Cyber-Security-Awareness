import ipaddress
import math
import re
from collections import Counter
from urllib.parse import urlsplit

SUSPICIOUS_KEYWORDS = (
    "login", "verify", "password", "account", "banking", "bank", "kyc",
    "urgent", "update", "free", "claim", "wallet", "signin", "secure",
    "confirm", "webscr", "paypal", "ebay", "support", "billing",
    "suspended", "auth", "service", "security", "recover", "alert"
)

URL_SHORTENERS = frozenset({
    "bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly",
    "ow.ly", "goo.gl", "rb.gy", "shorturl.at"
})

SUSPICIOUS_TLDS = frozenset({
    "tk", "ml", "ga", "cf", "gq", "xyz", "top", "club",
    "online", "site", "info", "work", "click", "link", "zip",
    "buzz", "icu", "vip", "shop", "live", "pro", "ru", "cn"
})

COMMON_TRUSTED_TLDS = frozenset({
    "com", "org", "net", "edu", "gov", "mil", "int",
    "in", "uk", "us", "ca", "au", "de", "fr", "jp", "io"
})

VOWELS = frozenset("aeiou")

FEATURE_NAMES = [
    "domain_length",
    "sld_length",
    "tld_length",
    "num_subdomains",
    "num_dots_in_domain",
    "num_hyphens_in_domain",
    "hyphen_ratio_in_domain",
    "num_digits_in_domain",
    "digit_ratio_in_domain",
    "letter_ratio_in_domain",
    "vowel_ratio_in_domain",
    "max_consecutive_digits",
    "max_consecutive_consonants",
    "longest_label_length",
    "domain_entropy",
    "is_domain_ip",
    "has_punycode",
    "is_shortener",
    "is_suspicious_tld",
    "is_common_tld",
    "suspicious_keyword_in_domain",
    "has_at_or_port",
]


def _shannon_entropy(text: str) -> float:
    if not text:
        return 0.0
    length = len(text)
    counts = Counter(text)
    return -sum((c / length) * math.log2(c / length) for c in counts.values())


def _max_run(text: str, predicate) -> int:
    best = 0
    curr = 0
    for ch in text:
        if predicate(ch):
            curr += 1
            if curr > best:
                best = curr
        else:
            curr = 0
    return best


def extract_url_features(url: str) -> list[float]:
    if not isinstance(url, str):
        url = ""
    raw = url.strip()
    if not raw:
        return [0.0] * len(FEATURE_NAMES)

    if not re.match(r"^https?://", raw, re.IGNORECASE):
        normalized = "https://" + raw
    else:
        normalized = raw

    try:
        parsed = urlsplit(normalized)
        host = (parsed.hostname or "").lower().rstrip(".")
        try:
            has_port = 1 if (parsed.port is not None and parsed.port not in (80, 443)) else 0
        except ValueError:
            has_port = 0
    except Exception:
        host = ""
        has_port = 0

    # Strip leading www. so www.example.com and example.com are identical
    if host.startswith("www."):
        host = host[4:]

    is_domain_ip = 0
    if host:
        try:
            ipaddress.ip_address(host)
            is_domain_ip = 1
        except ValueError:
            is_domain_ip = 0

    labels = [p for p in host.split(".") if p] if host else []
    if is_domain_ip or len(labels) <= 2:
        num_subdomains = 0
    else:
        num_subdomains = len(labels) - 2

    tld = labels[-1] if (labels and not is_domain_ip) else ""
    sld = labels[-2] if (len(labels) >= 2 and not is_domain_ip) else (labels[0] if labels else "")
    longest_label = max((len(p) for p in labels), default=0)

    domain_len = len(host)
    num_dots = host.count(".")
    num_hyphens = host.count("-")
    num_digits = sum(1 for c in host if c.isdigit())
    num_letters = sum(1 for c in host if c.isascii() and c.isalpha())
    num_vowels = sum(1 for c in host if c in VOWELS)

    hyphen_ratio = num_hyphens / domain_len if domain_len else 0.0
    digit_ratio = num_digits / domain_len if domain_len else 0.0
    letter_ratio = num_letters / domain_len if domain_len else 0.0
    vowel_ratio = num_vowels / num_letters if num_letters else 0.0

    max_digits = _max_run(host, str.isdigit)
    max_consonants = _max_run(host, lambda c: c.isascii() and c.isalpha() and c not in VOWELS)

    has_punycode = 1 if (host.startswith("xn--") or ".xn--" in host) else 0
    is_shortener = 1 if host in URL_SHORTENERS else 0
    is_suspicious_tld = 1 if tld in SUSPICIOUS_TLDS else 0
    is_common_tld = 1 if tld in COMMON_TRUSTED_TLDS else 0
    suspicious_kw = sum(1 for kw in SUSPICIOUS_KEYWORDS if kw in host)
    has_at_or_port = 1 if ("@" in normalized or has_port) else 0

    return [
        float(domain_len),
        float(len(sld)),
        float(len(tld)),
        float(num_subdomains),
        float(num_dots),
        float(num_hyphens),
        float(hyphen_ratio),
        float(num_digits),
        float(digit_ratio),
        float(letter_ratio),
        float(vowel_ratio),
        float(max_digits),
        float(max_consonants),
        float(longest_label),
        float(_shannon_entropy(host)),
        float(is_domain_ip),
        float(has_punycode),
        float(is_shortener),
        float(is_suspicious_tld),
        float(is_common_tld),
        float(suspicious_kw),
        float(has_at_or_port),
    ]


def extract_url_features_dict(url: str) -> dict[str, float]:
    return dict(zip(FEATURE_NAMES, extract_url_features(url)))
