
GOVERNMENT_STATS = {
    "country": "India",
    "category": "Financial Cyber Fraud",
    "source": "Ministry of Home Affairs - I4C/NCRP",
    "published_date": "2026-02-11",
    "reporting_period": "2021-2025",
    "unit": {
        "complaints": "complaints",
        "amount": "INR crore"
    },
    "data": [
        {"year": 2021, "complaints": 262846, "amount_crore": 551},
        {"year": 2022, "complaints": 694446, "amount_crore": 2290},
        {"year": 2023, "complaints": 1310357, "amount_crore": 7465},
        {"year": 2024, "complaints": 1918835, "amount_crore": 22848},
        {"year": 2025, "complaints": 2402579, "amount_crore": 22495}
    ]
}


def get_government_statistics():
    return GOVERNMENT_STATS
