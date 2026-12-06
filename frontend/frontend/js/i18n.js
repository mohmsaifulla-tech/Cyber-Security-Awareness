(() => {
    "use strict";

    const rows = [
        ["Home", "होम", "ಮುಖಪುಟ"],
        ["Protection", "सुरक्षा", "ರಕ್ಷಣೆ"],
        ["Awareness", "जागरूकता", "ಜಾಗೃತಿ"],
        ["About", "हमारे बारे में", "ನಮ್ಮ ಬಗ್ಗೆ"],
        ["Awareness Centre", "जागरूकता केंद्र", "ಜಾಗೃತಿ ಕೇಂದ್ರ"],
        ["Stay Ahead of", "आगे रहें", "ಮುಂಚಿತವಾಗಿರಿ"],
        ["Cyber Threats.", "साइबर खतरों से।", "ಸೈಬರ್ ಅಪಾಯಗಳಿಂದ."],
        ["Explore Protection", "सुरक्षा देखें", "ರಕ್ಷಣೆಯನ್ನು ಅನ್ವೇಷಿಸಿ"],
        ["Explore Protection →", "सुरक्षा देखें →", "ರಕ್ಷಣೆಯನ್ನು ಅನ್ವೇಷಿಸಿ →"],
        ["Learn About Scams", "धोखाधड़ी के बारे में जानें", "ವಂಚನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ"],
        ["Cybercrime Dashboard", "साइबर अपराध डैशबोर्ड", "ಸೈಬರ್ ಅಪರಾಧ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"],
        ["Unified Cyber Threat Analyser", "एकीकृत साइबर खतरा विश्लेषक", "ಏಕೀಕೃತ ಸೈಬರ್ ಅಪಾಯ ವಿಶ್ಲೇಷಕ"],
        ["Scan now", "अभी स्कैन करें", "ಈಗ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"],
        ["URL Analysis", "URL विश्लेषण", "URL ವಿಶ್ಲೇಷಣೆ"],
        ["PDF Inspection", "PDF जांच", "PDF ಪರಿಶೀಲನೆ"],
        ["APK Inspection", "APK जांच", "APK ಪರಿಶೀಲನೆ"],
        ["CyberSafe AI Assistant", "CyberSafe AI सहायक", "CyberSafe AI ಸಹಾಯಕ"],
        ["CyberSafe Assistant", "CyberSafe सहायक", "CyberSafe ಸಹಾಯಕ"],
        ["Explore Your Protection", "अपनी सुरक्षा जानें", "ನಿಮ್ಮ ರಕ್ಷಣೆಯನ್ನು ಅನ್ವೇಷಿಸಿ"],
        ["Digital Arrest Awareness", "डिजिटल गिरफ्तारी जागरूकता", "ಡಿಜಿಟಲ್ ಬಂಧನ ಜಾಗೃತಿ"],
        ["Safety recommendations", "सुरक्षा सुझाव", "ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು"],
        ["Select language", "भाषा चुनें", "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ"],
        ["English", "अंग्रेज़ी", "ಇಂಗ್ಲಿಷ್"],
        ["Hindi", "हिन्दी", "ಹಿಂದಿ"],
        ["Kannada", "कन्नड़", "ಕನ್ನಡ"],
        ["Toggle theme", "थीम बदलें", "ಥೀಮ್ ಬದಲಿಸಿ"],
        ["Get Protected ↗", "सुरक्षित रहें ↗", "ರಕ್ಷಣೆ ಪಡೆಯಿರಿ ↗"],
        ["YOUR DIGITAL SAFETY MATTERS", "आपकी डिजिटल सुरक्षा महत्वपूर्ण है", "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮುಖ್ಯ"],
        ["Understand online dangers, detect suspicious activity, and make safer decisions with CyberSafe.", "CyberSafe के साथ ऑनलाइन खतरों को समझें, संदिग्ध गतिविधि पहचानें और सुरक्षित निर्णय लें।", "CyberSafe ಮೂಲಕ ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ, ಅನುಮಾನಾಸ್ಪದ ಚಟುವಟಿಕೆಯನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಸುರಕ್ಷಿತ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ."],
        ["ONE PLACE FOR YOUR DIGITAL SAFETY", "आपकी डिजिटल सुरक्षा के लिए एक जगह", "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಗೆ ಒಂದೇ ಸ್ಥಳ"],
        ["Paste a suspicious URL or upload a PDF or Android application file. CyberSafe will choose the appropriate security checks.", "संदिग्ध URL डालें या PDF अथवा Android ऐप फ़ाइल अपलोड करें। CyberSafe उपयुक्त सुरक्षा जांच करेगा।", "ಅನುಮಾನಾಸ್ಪದ URL ಅಂಟಿಸಿ ಅಥವಾ PDF ಅಥವಾ Android ಅಪ್ಲಿಕೇಶನ್ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. CyberSafe ಸೂಕ್ತ ಭದ್ರತಾ ಪರಿಶೀಲನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ."],
        ["Scanner type", "स्कैनर का प्रकार", "ಸ್ಕ್ಯಾನರ್ ಪ್ರಕಾರ"],
        ["Paste the URL here", "यहाँ URL डालें", "URL ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ"],
        ["Scan URL", "URL स्कैन करें", "URL ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"],
        ["Scan PDF", "PDF स्कैन करें", "PDF ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"],
        ["Scan APK", "APK स्कैन करें", "APK ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"],
        ["Previous scans", "पिछले स्कैन", "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್‌ಗಳು"],
        ["View history", "इतिहास देखें", "ಇತಿಹಾಸವನ್ನು ನೋಡಿ"],
        ["Temporary anonymous history is available when MongoDB is configured.", "MongoDB सेट होने पर अस्थायी गुमनाम इतिहास उपलब्ध है।", "MongoDB ಅನ್ನು ಹೊಂದಿಸಿದಾಗ ತಾತ್ಕಾಲಿಕ ಅನಾಮಧೇಯ ಇತಿಹಾಸ ಲಭ್ಯವಿರುತ್ತದೆ."],
        ["Preliminary checks only. A clean result does not guarantee that content is safe.", "यह केवल प्रारंभिक जांच है। साफ़ परिणाम सुरक्षा की गारंटी नहीं देता।", "ಇದು ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ ಮಾತ್ರ. ಸ್ವಚ್ಛ ಫಲಿತಾಂಶವು ವಿಷಯ ಸುರಕ್ಷಿತವೆಂದು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ."],
        ["Text size:", "पाठ का आकार:", "ಪಠ್ಯದ ಗಾತ್ರ:"],
        ["Decrease text size", "पाठ छोटा करें", "ಪಠ್ಯವನ್ನು ಚಿಕ್ಕದಾಗಿಸಿ"],
        ["Increase text size", "पाठ बड़ा करें", "ಪಠ್ಯವನ್ನು ದೊಡ್ಡದಾಗಿಸಿ"],
        ["Normal", "सामान्य", "ಸಾಮಾನ್ಯ"],
        ["Small", "छोटा", "ಚಿಕ್ಕದು"],
        ["Large", "बड़ा", "ದೊಡ್ಡದು"],
        ["CYBERSECURITY INTELLIGENCE", "साइबर सुरक्षा जानकारी", "ಸೈಬರ್ ಭದ್ರತಾ ಮಾಹಿತಿ"],
        ["Explore common cyber threats through an interactive visual overview.", "सामान्य साइबर खतरों को इंटरैक्टिव दृश्य के माध्यम से समझें।", "ಸಾಮಾನ್ಯ ಸೈಬರ್ ಅಪಾಯಗಳನ್ನು ಸಂವಾದಾತ್ಮಕ ದೃಶ್ಯ ರೂಪದಲ್ಲಿ ತಿಳಿಯಿರಿ."],
        ["OFFICIAL INDIA STATISTICS", "भारत के आधिकारिक आँकड़े", "ಭಾರತದ ಅಧಿಕೃತ ಅಂಕಿಅಂಶಗಳು"],
        ["Financial Cyber Fraud (2021–2025)", "वित्तीय साइबर धोखाधड़ी (2021–2025)", "ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ (2021–2025)"],
        ["Government-reported complaints and financial losses", "सरकार को मिली शिकायतें और वित्तीय नुकसान", "ಸರ್ಕಾರಕ್ಕೆ ವರದಿಯಾದ ದೂರುಗಳು ಮತ್ತು ಹಣಕಾಸಿನ ನಷ್ಟಗಳು"],
        ["Loading government statistics...", "सरकारी आँकड़े लोड हो रहे हैं...", "ಸರ್ಕಾರದ ಅಂಕಿಅಂಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..."],
        ["Government statistics could not be loaded. Please try again.", "सरकारी आँकड़े लोड नहीं हो सके। फिर से कोशिश करें।", "ಸರ್ಕಾರದ ಅಂಕಿಅಂಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["Financial cyber-fraud complaints", "वित्तीय साइबर धोखाधड़ी की शिकायतें", "ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ ದೂರುಗಳು"],
        ["Data transparency:", "आँकड़ों की पारदर्शिता:", "ದತ್ತಾಂಶದ ಪಾರದರ್ಶಕತೆ:"],
        ["The retained chart reports published Financial Cyber Fraud data for 2021–2025. It does not provide live case counts or threat intelligence.", "यह चार्ट 2021–2025 के प्रकाशित वित्तीय साइबर धोखाधड़ी आँकड़े दिखाता है। यह लाइव मामलों या खतरे की जानकारी नहीं देता।", "ಈ ಚಾರ್ಟ್ 2021–2025ರ ಪ್ರಕಟಿತ ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ ಅಂಕಿಅಂಶಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಇದು ನೈಜ-ಸಮಯದ ಪ್ರಕರಣಗಳ ಸಂಖ್ಯೆ ಅಥವಾ ಅಪಾಯದ ಮಾಹಿತಿಯನ್ನು ನೀಡುವುದಿಲ್ಲ."],
        ["YOUR SECURITY TOOLS", "आपके सुरक्षा उपकरण", "ನಿಮ್ಮ ಭದ್ರತಾ ಸಾಧನಗಳು"],
        ["Choose a security tool to understand and investigate potential threats.", "संभावित खतरों को समझने और जांचने के लिए सुरक्षा उपकरण चुनें।", "ಸಂಭಾವ್ಯ ಅಪಾಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ಪರಿಶೀಲಿಸಲು ಭದ್ರತಾ ಸಾಧನವನ್ನು ಆಯ್ಕೆಮಾಡಿ."],
        ["URL Safety", "URL सुरक्षा", "URL ಸುರಕ್ಷತೆ"],
        ["PDF Safety", "PDF सुरक्षा", "PDF ಸುರಕ್ಷತೆ"],
        ["APK Safety", "APK सुरक्षा", "APK ಸುರಕ್ಷತೆ"],
        ["Learn to spot phishing links sent through messages and social apps.", "संदेशों और सोशल ऐप में भेजे गए फ़िशिंग लिंक पहचानना सीखें।", "ಸಂದೇಶಗಳು ಮತ್ತು ಸಾಮಾಜಿಕ ಆ್ಯಪ್‌ಗಳಲ್ಲಿ ಕಳುಹಿಸುವ ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ."],
        ["Understand the risks hidden in documents, links and QR codes.", "दस्तावेज़ों, लिंक और QR कोड में छिपे जोखिम समझें।", "ದಾಖಲೆಗಳು, ಲಿಂಕ್‌ಗಳು ಮತ್ತು QR ಕೋಡ್‌ಗಳಲ್ಲಿ ಅಡಗಿರುವ ಅಪಾಯಗಳನ್ನು ತಿಳಿಯಿರಿ."],
        ["Learn how fake Android apps can misuse phone permissions.", "जानें कि नकली Android ऐप फ़ोन की अनुमतियों का दुरुपयोग कैसे कर सकते हैं।", "ನಕಲಿ Android ಆ್ಯಪ್‌ಗಳು ಫೋನ್ ಅನುಮತಿಗಳನ್ನು ಹೇಗೆ ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳಬಹುದು ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ."],
        ["Recognise fake police calls, intimidation tactics, and financial fraud.", "नकली पुलिस कॉल, डराने की चाल और वित्तीय धोखाधड़ी पहचानें।", "ನಕಲಿ ಪೊಲೀಸ್ ಕರೆಗಳು, ಬೆದರಿಕೆ ತಂತ್ರಗಳು ಮತ್ತು ಹಣಕಾಸು ವಂಚನೆಯನ್ನು ಗುರುತಿಸಿ."],
        ["View Information", "जानकारी देखें", "ಮಾಹಿತಿಯನ್ನು ನೋಡಿ"],
        ["STAY INFORMED", "जानकारी रखें", "ಮಾಹಿತಿ ತಿಳಿದುಕೊಳ್ಳಿ"],
        ["Think Before You Click.", "क्लिक करने से पहले सोचें।", "ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಯೋಚಿಸಿ."],
        ["A suspicious link, unexpected APK, or threatening phone call could be an attempt to steal your information or money.", "संदिग्ध लिंक, अनचाहा APK या धमकी भरी कॉल आपकी जानकारी या पैसे चुराने की कोशिश हो सकती है।", "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್, ಅನಿರೀಕ್ಷಿತ APK ಅಥವಾ ಬೆದರಿಕೆಯ ಕರೆ ನಿಮ್ಮ ಮಾಹಿತಿ ಅಥವಾ ಹಣ ಕದಿಯುವ ಪ್ರಯತ್ನವಾಗಿರಬಹುದು."],
        ["Building awareness. Encouraging safer digital habits.", "जागरूकता बढ़ाएँ। सुरक्षित डिजिटल आदतें अपनाएँ।", "ಜಾಗೃತಿ ಬೆಳೆಸೋಣ. ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಅಭ್ಯಾಸಗಳನ್ನು ಪ್ರೋತ್ಸಾಹಿಸೋಣ."],
        ["© 2026 CyberSafe. Educational cybersecurity platform.", "© 2026 CyberSafe. साइबर सुरक्षा शिक्षा मंच।", "© 2026 CyberSafe. ಸೈಬರ್ ಭದ್ರತಾ ಶಿಕ್ಷಣ ವೇದಿಕೆ."],
        ["Global Cyber Threat Network", "वैश्विक साइबर खतरा नेटवर्क", "ಜಾಗತಿಕ ಸೈಬರ್ ಅಪಾಯ ಜಾಲ"],
        ["Interactive 3D threat visualization", "इंटरैक्टिव 3D खतरा दृश्य", "ಸಂವಾದಾತ್ಮಕ 3D ಅಪಾಯ ದೃಶ್ಯೀಕರಣ"],
        ["Digital Protection", "डिजिटल सुरक्षा", "ಡಿಜಿಟಲ್ ರಕ್ಷಣೆ"],
        ["Stay informed. Stay safe.", "जानकारी रखें। सुरक्षित रहें।", "ಮಾಹಿತಿ ತಿಳಿಯಿರಿ. ಸುರಕ್ಷಿತರಾಗಿರಿ."],
        ["Explore Protection →", "सुरक्षा देखें →", "ರಕ್ಷಣೆಯನ್ನು ಅನ್ವೇಷಿಸಿ →"],
        ["Awareness is your first line of defence.", "जागरूकता आपकी पहली सुरक्षा है।", "ಜಾಗೃತಿಯೇ ನಿಮ್ಮ ಮೊದಲ ರಕ್ಷಣೆ."],
        ["YOUR DIGITAL SAFETY MATTERS", "आपकी डिजिटल सुरक्षा महत्वपूर्ण है", "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮುಖ್ಯ"],

        ["Main navigation", "मुख्य नेविगेशन", "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್"],
        ["Speech voice language", "आवाज़ की भाषा", "ಧ್ವನಿಯ ಭಾಷೆ"],
        ["Light theme", "हल्की थीम", "ಬೆಳಕಿನ ಥೀಮ್"],
        ["Dark theme", "गहरी थीम", "ಗಾಢ ಥೀಮ್"],
        ["Switch to dark theme", "गहरी थीम पर जाएँ", "ಗಾಢ ಥೀಮ್‌ಗೆ ಬದಲಿಸಿ"],
        ["Switch to light theme", "हल्की थीम पर जाएँ", "ಬೆಳಕಿನ ಥೀಮ್‌ಗೆ ಬದಲಿಸಿ"],
        ["Awareness Centre · URL Safety", "जागरूकता केंद्र · URL सुरक्षा", "ಜಾಗೃತಿ ಕೇಂದ್ರ · URL ಸುರಕ್ಷತೆ"],
        ["Awareness Centre · PDF Safety", "जागरूकता केंद्र · PDF सुरक्षा", "ಜಾಗೃತಿ ಕೇಂದ್ರ · PDF ಸುರಕ್ಷತೆ"],
        ["Awareness Centre · APK Safety", "जागरूकता केंद्र · APK सुरक्षा", "ಜಾಗೃತಿ ಕೇಂದ್ರ · APK ಸುರಕ್ಷತೆ"],
        ["Awareness Centre · Digital Arrest", "जागरूकता केंद्र · डिजिटल गिरफ्तारी", "ಜಾಗೃತಿ ಕೇಂದ್ರ · ಡಿಜಿಟಲ್ ಬಂಧನ"],
        ["Pause before you tap a link", "लिंक खोलने से पहले रुकें", "ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ನಿಲ್ಲಿ"],
        ["Scam links can look like real bank, delivery or government messages. Take a moment to check before you open them.", "धोखाधड़ी वाले लिंक बैंक, डिलीवरी या सरकारी संदेश जैसे दिख सकते हैं। खोलने से पहले जांचें।", "ವಂಚನೆಯ ಲಿಂಕ್‌ಗಳು ನಿಜವಾದ ಬ್ಯಾಂಕ್, ಡೆಲಿವರಿ ಅಥವಾ ಸರ್ಕಾರಿ ಸಂದೇಶಗಳಂತೆ ಕಾಣಬಹುದು. ತೆರೆಯುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ."],
        ["Be careful with unexpected documents", "अनचाहे दस्तावेज़ों से सावधान रहें", "ಅನಿರೀಕ್ಷಿತ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ"],
        ["A PDF can contain tricks that lead you to a scam website, unsafe download or payment. Only open documents you were expecting.", "PDF में ऐसे जाल हो सकते हैं जो धोखाधड़ी वाली वेबसाइट, असुरक्षित डाउनलोड या भुगतान तक ले जाएँ। केवल अपेक्षित दस्तावेज़ खोलें।", "PDF ನಿಮ್ಮನ್ನು ವಂಚನೆಯ ವೆಬ್‌ಸೈಟ್, ಅಪಾಯಕಾರಿ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಪಾವತಿಗೆ ಕರೆದೊಯ್ಯಬಹುದು. ನೀವು ನಿರೀಕ್ಷಿಸಿದ್ದ ದಾಖಲೆಗಳನ್ನಷ್ಟೇ ತೆರೆಯಿರಿ."],
        ["Think before installing an app", "ऐप इंस्टॉल करने से पहले सोचें", "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವ ಮೊದಲು ಯೋಚಿಸಿ"],
        ["An Android app can ask to use parts of your phone. A fake app may misuse that access to steal information or money.", "Android ऐप आपके फ़ोन के कुछ हिस्सों तक पहुँच माँग सकता है। नकली ऐप उस पहुँच का दुरुपयोग करके जानकारी या पैसे चुरा सकता है।", "Android ಆ್ಯಪ್ ನಿಮ್ಮ ಫೋನ್‌ನ ಕೆಲವು ಭಾಗಗಳನ್ನು ಬಳಸಲು ಅನುಮತಿ ಕೇಳಬಹುದು. ನಕಲಿ ಆ್ಯಪ್ ಆ ಅನುಮತಿಯನ್ನು ದುರುಪಯೋಗಪಡಿಸಿ ಮಾಹಿತಿ ಅಥವಾ ಹಣ ಕದಿಯಬಹುದು."],
        ["Stay calm. Do not send money.", "शांत रहें। पैसे न भेजें।", "ಶಾಂತವಾಗಿರಿ. ಹಣ ಕಳುಹಿಸಬೇಡಿ."],
        ["Scammers pretend to be police or government officers and use fear to pressure people, especially older adults.", "धोखेबाज़ पुलिस या सरकारी अधिकारी बनकर लोगों, खासकर बुज़ुर्गों को डराकर दबाव डालते हैं।", "ವಂಚಕರು ಪೊಲೀಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳಂತೆ ನಟಿಸಿ, ವಿಶೇಷವಾಗಿ ಹಿರಿಯರನ್ನು ಭಯಪಡಿಸಿ ಒತ್ತಡ ಹೇರುತ್ತಾರೆ."],
        ["Listen to this page", "इस पृष्ठ को सुनें", "ಈ ಪುಟವನ್ನು ಕೇಳಿ"],
        ["Listen", "सुनें", "ಕೇಳಿ"],
        ["Pause", "रोकें", "ವಿರಾಮ"],
        ["Resume", "फिर शुरू करें", "ಮುಂದುವರಿಸಿ"],
        ["Stop", "बंद करें", "ನಿಲ್ಲಿಸಿ"],
        ["The selected browser voice will read this page. Page text is in English.", "चुनी गई ब्राउज़र आवाज़ इस पृष्ठ को पढ़ेगी।", "ಆಯ್ಕೆ ಮಾಡಿದ ಬ್ರೌಸರ್ ಧ್ವನಿ ಈ ಪುಟವನ್ನು ಓದುತ್ತದೆ."],
        ["Page text is in English.", "पृष्ठ की भाषा हिन्दी है।", "ಪುಟದ ಭಾಷೆ ಕನ್ನಡವಾಗಿದೆ."],
        ["1. What is this attack?", "1. यह हमला क्या है?", "1. ಈ ದಾಳಿ ಎಂದರೇನು?"],
        ["2. How does the attack happen?", "2. यह हमला कैसे होता है?", "2. ಈ ದಾಳಿ ಹೇಗೆ ನಡೆಯುತ್ತದೆ?"],
        ["3. Realistic examples", "3. वास्तविक उदाहरण", "3. ನೈಜ ಉದಾಹರಣೆಗಳು"],
        ["4. Warning signs", "4. चेतावनी के संकेत", "4. ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳು"],
        ["5. How to stay safe", "5. सुरक्षित कैसे रहें", "5. ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಹೇಗೆ"],
        ["6. What to do if affected", "6. प्रभावित होने पर क्या करें", "6. ಬಾಧಿತರಾದರೆ ಏನು ಮಾಡಬೇಕು"],
        ["7. Emergency and reporting in India", "7. भारत में आपातकालीन सहायता और शिकायत", "7. ಭಾರತದಲ್ಲಿ ತುರ್ತು ಸಹಾಯ ಮತ್ತು ವರದಿ"],
        ["URL scanner", "URL स्कैनर", "URL ಸ್ಕ್ಯಾನರ್"],
        ["PDF scanner", "PDF स्कैनर", "PDF ಸ್ಕ್ಯಾನರ್"],
        ["APK scanner", "APK स्कैनर", "APK ಸ್ಕ್ಯಾನರ್"],
        ["Open URL scanner", "URL स्कैनर खोलें", "URL ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ"],
        ["Open PDF scanner", "PDF स्कैनर खोलें", "PDF ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ"],
        ["Open APK scanner", "APK स्कैनर खोलें", "APK ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ"],
        ["Back to Awareness Centre", "जागरूकता केंद्र पर वापस जाएँ", "ಜಾಗೃತಿ ಕೇಂದ್ರಕ್ಕೆ ಹಿಂತಿರುಗಿ"],
        ["cybercrime.gov.in", "cybercrime.gov.in", "cybercrime.gov.in"],
        ["Phishing is a trick to make you open a harmful link and share private information, such as a bank password, card number or one-time password (OTP). Criminals may send links through WhatsApp, Instagram or Telegram, or by text message and email.", "फ़िशिंग एक चाल है जिसमें आपको हानिकारक लिंक खोलने और बैंक पासवर्ड, कार्ड नंबर या OTP जैसी निजी जानकारी साझा करने के लिए फुसलाया जाता है। अपराधी WhatsApp, Instagram, Telegram, संदेश या ईमेल से लिंक भेज सकते हैं।", "ಫಿಶಿಂಗ್ ಎಂದರೆ ಹಾನಿಕಾರಕ ಲಿಂಕ್ ತೆರೆಯಲು ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್, ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ಅಥವಾ OTPಯಂತಹ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಮೋಸಗೊಳಿಸುವ ತಂತ್ರ. ಅಪರಾಧಿಗಳು WhatsApp, Instagram, Telegram, SMS ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಲಿಂಕ್‌ಗಳನ್ನು ಕಳುಹಿಸಬಹುದು."],
        ["A message may pretend to come from a bank, delivery company, government office or someone you know. The link opens a copied website or asks you to install an app. Anything you type may go to the scammer.", "संदेश बैंक, डिलीवरी कंपनी, सरकारी कार्यालय या आपके परिचित व्यक्ति का होने का दिखावा कर सकता है। लिंक नकली वेबसाइट खोल सकता है या ऐप इंस्टॉल करने को कह सकता है। आप जो भी जानकारी लिखेंगे, वह धोखेबाज़ तक पहुँच सकती है।", "ಸಂದೇಶವು ಬ್ಯಾಂಕ್, ಡೆಲಿವರಿ ಕಂಪನಿ, ಸರ್ಕಾರಿ ಕಚೇರಿ ಅಥವಾ ಪರಿಚಿತರಂತೆ ನಟಿಸಬಹುದು. ಲಿಂಕ್ ನಕಲಿ ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಬಹುದು ಅಥವಾ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಕೇಳಬಹುದು. ನೀವು ನಮೂದಿಸುವ ಮಾಹಿತಿ ವಂಚಕರಿಗೆ ತಲುಪಬಹುದು."],
        ["A WhatsApp message says your parcel is held and asks you to pay a small fee through a link.", "WhatsApp संदेश कहता है कि आपका पार्सल रोक लिया गया है और लिंक के ज़रिए छोटा शुल्क चुकाने को कहता है।", "WhatsApp ಸಂದೇಶವು ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ತಡೆಹಿಡಿಯಲಾಗಿದೆ ಎಂದು ಹೇಳಿ ಲಿಂಕ್ ಮೂಲಕ ಸಣ್ಣ ಶುಲ್ಕ ಪಾವತಿಸಲು ಕೇಳುತ್ತದೆ."],
        ["An Instagram message promises a prize and asks you to sign in to claim it.", "Instagram संदेश इनाम का वादा करता है और उसे पाने के लिए साइन इन करने को कहता है।", "Instagram ಸಂದೇಶವು ಬಹುಮಾನ ನೀಡುವುದಾಗಿ ಹೇಳಿ ಅದನ್ನು ಪಡೆಯಲು ಸೈನ್ ಇನ್ ಮಾಡಲು ಕೇಳುತ್ತದೆ."],
        ["A Telegram message says your bank account or KYC will be blocked unless you act now.", "Telegram संदेश कहता है कि अभी कार्रवाई न करने पर बैंक खाता या KYC बंद हो जाएगा।", "ಈಗ ಕ್ರಮ ಕೈಗೊಳ್ಳದಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ KYC ನಿರ್ಬಂಧಿಸಲಾಗುತ್ತದೆ ಎಂದು Telegram ಸಂದೇಶ ಹೇಳುತ್ತದೆ."],
        ["The message creates fear or demands immediate action.", "संदेश डर पैदा करता है या तुरंत कार्रवाई की मांग करता है।", "ಸಂದೇಶವು ಭಯ ಹುಟ್ಟಿಸುತ್ತದೆ ಅಥವಾ ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಲು ಒತ್ತಾಯಿಸುತ್ತದೆ."],
        ["The link spelling is unusual, shortened or different from the organisation's real website.", "लिंक की वर्तनी अजीब, छोटी की हुई या संस्था की असली वेबसाइट से अलग है।", "ಲಿಂಕ್‌ನ ಅಕ್ಷರಗಳು ವಿಚಿತ್ರವಾಗಿವೆ, ಚಿಕ್ಕದಾಗಿವೆ ಅಥವಾ ಸಂಸ್ಥೆಯ ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್‌ನಿಂದ ಭಿನ್ನವಾಗಿವೆ."],
        ["It asks for an OTP, PIN, password, card details or a payment.", "यह OTP, PIN, पासवर्ड, कार्ड की जानकारी या भुगतान मांगता है।", "ಇದು OTP, PIN, ಪಾಸ್‌ವರ್ಡ್, ಕಾರ್ಡ್ ವಿವರಗಳು ಅಥವಾ ಪಾವತಿಯನ್ನು ಕೇಳುತ್ತದೆ."],
        ["The sender asks you to keep the message secret or move the conversation elsewhere.", "भेजने वाला संदेश गुप्त रखने या बातचीत कहीं और करने को कहता है।", "ಕಳುಹಿಸಿದವರು ಸಂದೇಶವನ್ನು ರಹಸ್ಯವಾಗಿಡಲು ಅಥವಾ ಬೇರೆಡೆ ಮಾತನಾಡಲು ಕೇಳುತ್ತಾರೆ."],
        ["Do not tap unexpected links. Open your bank or service using its official app or a web address you type yourself.", "अनचाहे लिंक न खोलें। बैंक या सेवा के आधिकारिक ऐप का उपयोग करें या पता स्वयं लिखें।", "ಅನಿರೀಕ್ಷಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ. ಬ್ಯಾಂಕ್ ಅಥವಾ ಸೇವೆಯ ಅಧಿಕೃತ ಆ್ಯಪ್ ಬಳಸಿ ಅಥವಾ ವೆಬ್ ವಿಳಾಸವನ್ನು ನೀವೇ ಟೈಪ್ ಮಾಡಿ."],
        ["Check the full web address carefully; a padlock alone does not prove a site is genuine.", "पूरा वेब पता ध्यान से जांचें; केवल ताला-चिह्न से वेबसाइट असली साबित नहीं होती।", "ಪೂರ್ಣ ವೆಬ್ ವಿಳಾಸವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ; ಬೀಗದ ಗುರುತು ಮಾತ್ರ ವೆಬ್‌ಸೈಟ್ ನಿಜವೆಂದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ."],
        ["Never share OTPs, PINs or passwords, even with someone claiming to be support staff.", "सहायता कर्मचारी होने का दावा करने वाले व्यक्ति से भी OTP, PIN या पासवर्ड साझा न करें।", "ಸಹಾಯ ಸಿಬ್ಬಂದಿ ಎಂದು ಹೇಳಿಕೊಂಡರೂ OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
        ["Verify unusual requests by calling a number from the official website or the back of your card.", "असामान्य अनुरोध की पुष्टि आधिकारिक वेबसाइट या कार्ड के पीछे दिए नंबर पर कॉल करके करें।", "ಅಸಾಮಾನ್ಯ ವಿನಂತಿಯನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಕಾರ್ಡ್‌ನ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ."],
        ["Stop replying and do not enter more information.", "जवाब देना बंद करें और अधिक जानकारी न भरें।", "ಪ್ರತ್ಯುತ್ತರಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ ಮತ್ತು ಹೆಚ್ಚಿನ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ."],
        ["If you shared bank details or sent money, call your bank immediately using its official number and ask it to block or secure the account.", "यदि आपने बैंक जानकारी साझा की या पैसे भेजे हैं, तो बैंक के आधिकारिक नंबर पर तुरंत कॉल करके खाता सुरक्षित या बंद करवाएँ।", "ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದರೆ ಅಥವಾ ಹಣ ಕಳುಹಿಸಿದ್ದರೆ, ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ ಖಾತೆಯನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಲು ಅಥವಾ ತಡೆಹಿಡಿಯಲು ಕೇಳಿ."],
        ["Change exposed passwords from a trusted device and turn on two-step verification.", "विश्वसनीय डिवाइस से उजागर पासवर्ड बदलें और दो-चरणीय सत्यापन चालू करें।", "ವಿಶ್ವಾಸಾರ್ಹ ಸಾಧನದಿಂದ ಬಹಿರಂಗವಾದ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬದಲಿಸಿ ಮತ್ತು ಎರಡು ಹಂತದ ಪರಿಶೀಲನೆ ಸಕ್ರಿಯಗೊಳಿಸಿ."],
        ["Save the message, link, phone number and payment details as evidence.", "संदेश, लिंक, फ़ोन नंबर और भुगतान विवरण सबूत के रूप में सुरक्षित रखें।", "ಸಂದೇಶ, ಲಿಂಕ್, ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾವತಿ ವಿವರಗಳನ್ನು ಸಾಕ್ಷಿಯಾಗಿ ಉಳಿಸಿ."],
        ["If money was taken, call the cybercrime helpline 1930 as soon as possible. Report online at the official", "अगर पैसे चले गए हैं, तो जल्द से जल्द साइबर अपराध हेल्पलाइन 1930 पर कॉल करें। आधिकारिक पोर्टल पर ऑनलाइन शिकायत करें:", "ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದರೆ, ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವರದಿ ಮಾಡಿ:"],
        ["For suspected financial cyber fraud, call", "वित्तीय साइबर धोखाधड़ी का संदेह हो तो कॉल करें:", "ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ ಶಂಕೆಯಿದ್ದರೆ ಕರೆ ಮಾಡಿ:"],
        ["quickly and tell your bank. Submit a report at the official", "जल्दी कॉल करें और अपने बैंक को बताएं। आधिकारिक पोर्टल पर शिकायत करें:", "ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವರದಿ ಸಲ್ಲಿಸಿ:"],
        ["portal. For immediate physical danger, call", "पोर्टल पर। तत्काल शारीरिक खतरे में कॉल करें:", "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ. ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯವಿದ್ದರೆ ಕರೆ ಮಾಡಿ:"],
        ["a fake website, unsafe download or payment.", "नकली वेबसाइट, असुरक्षित डाउनलोड या भुगतान तक।", "ನಕಲಿ ವೆಬ್‌ಸೈಟ್, ಅಪಾಯಕಾರಿ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಪಾವತಿಗೆ."],
        ["A harmful or deceptive PDF is a document used to trick you. The document may try to frighten you, steal information or lead you to a fake payment page. A file ending in “.pdf” is not automatically safe.", "हानिकारक या भ्रामक PDF आपको धोखा देने के लिए इस्तेमाल किया जाता है। यह आपको डरा सकता है, जानकारी चुरा सकता है या नकली भुगतान पृष्ठ पर ले जा सकता है। “.pdf” फ़ाइल अपने आप सुरक्षित नहीं होती।", "ಹಾನಿಕಾರಕ ಅಥವಾ ಮೋಸದ PDF ನಿಮ್ಮನ್ನು ವಂಚಿಸಲು ಬಳಸುವ ದಾಖಲೆಯಾಗಿದೆ. ಅದು ನಿಮ್ಮನ್ನು ಹೆದರಿಸಬಹುದು, ಮಾಹಿತಿ ಕದಿಯಬಹುದು ಅಥವಾ ನಕಲಿ ಪಾವತಿ ಪುಟಕ್ಕೆ ಕರೆದೊಯ್ಯಬಹುದು. “.pdf” ಅಂತ್ಯವಿರುವ ಫೈಲ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸುರಕ್ಷಿತವಲ್ಲ."],
        ["Someone sends a document by email or messaging app and urges you to open it. It may show a fake bill, delivery notice or legal warning. The document can ask you to open a link, scan a code, download an attachment or call a fake support number.", "कोई ईमेल या संदेश ऐप से दस्तावेज़ भेजकर तुरंत खोलने को कहता है। उसमें नकली बिल, डिलीवरी सूचना या कानूनी चेतावनी हो सकती है। वह लिंक खोलने, कोड स्कैन करने, फ़ाइल डाउनलोड करने या नकली सहायता नंबर पर कॉल करने को कह सकता है।", "ಯಾರಾದರೂ ಇಮೇಲ್ ಅಥವಾ ಸಂದೇಶ ಆ್ಯಪ್ ಮೂಲಕ ದಾಖಲೆಯನ್ನು ಕಳುಹಿಸಿ ತೆರೆಯಲು ಒತ್ತಾಯಿಸಬಹುದು. ಅದರಲ್ಲಿ ನಕಲಿ ಬಿಲ್, ಡೆಲಿವರಿ ಸೂಚನೆ ಅಥವಾ ಕಾನೂನು ಎಚ್ಚರಿಕೆ ಇರಬಹುದು. ಲಿಂಕ್ ತೆರೆಯಲು, ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು, ಲಗತ್ತನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಅಥವಾ ನಕಲಿ ಸಹಾಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಲು ಕೇಳಬಹುದು."],
        ["Malicious attachments:", "हानिकारक संलग्न फ़ाइलें:", "ಹಾನಿಕಾರಕ ಲಗತ್ತುಗಳು:"],
        ["A document tells you to download or open an extra file. That file may contain harmful software.", "दस्तावेज़ अतिरिक्त फ़ाइल डाउनलोड या खोलने को कहता है। उस फ़ाइल में हानिकारक सॉफ़्टवेयर हो सकता है।", "ದಾಖಲೆಯು ಇನ್ನೊಂದು ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ತೆರೆಯಲು ಹೇಳುತ್ತದೆ. ಆ ಫೈಲ್‌ನಲ್ಲಿ ಹಾನಿಕಾರಕ ಸಾಫ್ಟ್‌ವೇರ್ ಇರಬಹುದು."],
        ["Fake invoices:", "नकली बिल:", "ನಕಲಿ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು:"],
        ["A made-up electricity, phone or delivery bill demands urgent payment to a scammer.", "बिजली, फ़ोन या डिलीवरी का नकली बिल धोखेबाज़ को तुरंत भुगतान करने की मांग करता है।", "ನಕಲಿ ವಿದ್ಯುತ್, ಫೋನ್ ಅಥವಾ ಡೆಲಿವರಿ ಬಿಲ್ ವಂಚಕರಿಗೆ ತುರ್ತು ಪಾವತಿ ಕೇಳುತ್ತದೆ."],
        ["Embedded links:", "दस्तावेज़ के अंदर के लिंक:", "ದಾಖಲೆಯೊಳಗಿನ ಲಿಂಕ್‌ಗಳು:"],
        ["Text such as “View refund” opens a copied sign-in page that asks for bank details or an OTP.", "“रिफंड देखें” जैसा पाठ नकली साइन-इन पृष्ठ खोल सकता है, जो बैंक जानकारी या OTP मांगता है।", "“ಮರುಪಾವತಿ ನೋಡಿ” ಎಂಬ ಪಠ್ಯವು ಬ್ಯಾಂಕ್ ವಿವರಗಳು ಅಥವಾ OTP ಕೇಳುವ ನಕಲಿ ಸೈನ್-ಇನ್ ಪುಟವನ್ನು ತೆರೆಯಬಹುದು."],
        ["Unsafe QR codes:", "असुरक्षित QR कोड:", "ಅಸುರಕ್ಷಿತ QR ಕೋಡ್‌ಗಳು:"],
        ["A code printed in the PDF may take you to a fake website or payment destination. Check the address and payee before continuing.", "PDF में छपा कोड नकली वेबसाइट या भुगतान पते पर ले जा सकता है। आगे बढ़ने से पहले पता और भुगतान पाने वाले का नाम जांचें।", "PDFನಲ್ಲಿ ಮುದ್ರಿತ ಕೋಡ್ ನಿಮ್ಮನ್ನು ನಕಲಿ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಪಾವತಿ ವಿಳಾಸಕ್ಕೆ ಕರೆದೊಯ್ಯಬಹುದು. ಮುಂದುವರಿಯುವ ಮೊದಲು ವಿಳಾಸ ಮತ್ತು ಪಾವತಿ ಸ್ವೀಕರಿಸುವವರನ್ನು ಪರಿಶೀಲಿಸಿ."],
        ["You were not expecting the document, or the sender's address looks wrong.", "आप इस दस्तावेज़ की उम्मीद नहीं कर रहे थे या भेजने वाले का पता गलत लगता है।", "ನೀವು ಈ ದಾಖಲೆಯನ್ನು ನಿರೀಕ್ಷಿಸಿರಲಿಲ್ಲ ಅಥವಾ ಕಳುಹಿಸಿದವರ ವಿಳಾಸ ತಪ್ಪಾಗಿದೆ."],
        ["It threatens a fine, arrest, account closure or loss of a refund unless you act now.", "यह अभी कार्रवाई न करने पर जुर्माना, गिरफ्तारी, खाता बंद होने या रिफंड खोने की धमकी देता है।", "ಈಗ ಕ್ರಮ ಕೈಗೊಳ್ಳದಿದ್ದರೆ ದಂಡ, ಬಂಧನ, ಖಾತೆ ಮುಚ್ಚುವಿಕೆ ಅಥವಾ ಮರುಪಾವತಿ ಕಳೆದುಕೊಳ್ಳುವ ಬೆದರಿಕೆ ನೀಡುತ್ತದೆ."],
        ["It asks for passwords, OTPs, card details, remote access or an unusual payment method.", "यह पासवर्ड, OTP, कार्ड विवरण, रिमोट एक्सेस या असामान्य भुगतान का तरीका मांगता है।", "ಇದು ಪಾಸ್‌ವರ್ಡ್, OTP, ಕಾರ್ಡ್ ವಿವರಗಳು, ದೂರಸ್ಥ ಪ್ರವೇಶ ಅಥವಾ ಅಸಾಮಾನ್ಯ ಪಾವತಿ ವಿಧಾನವನ್ನು ಕೇಳುತ್ತದೆ."],
        ["Links, QR codes or attachment names do not match the organisation or reason for the message.", "लिंक, QR कोड या फ़ाइल के नाम संस्था या संदेश के कारण से मेल नहीं खाते।", "ಲಿಂಕ್‌ಗಳು, QR ಕೋಡ್‌ಗಳು ಅಥವಾ ಲಗತ್ತುಗಳ ಹೆಸರುಗಳು ಸಂಸ್ಥೆ ಅಥವಾ ಸಂದೇಶದ ಕಾರಣಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ."],
        ["Confirm with the sender using a phone number you already trust before opening an unexpected file.", "अनचाही फ़ाइल खोलने से पहले विश्वसनीय फ़ोन नंबर से भेजने वाले की पुष्टि करें।", "ಅನಿರೀಕ್ಷಿತ ಫೈಲ್ ತೆರೆಯುವ ಮೊದಲು ನೀವು ಈಗಾಗಲೇ ನಂಬಿರುವ ಫೋನ್ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಕಳುಹಿಸಿದವರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."],
        ["Use an updated PDF reader and device. Do not enable extra features just because a document asks you to.", "अपडेट किया हुआ PDF रीडर और डिवाइस इस्तेमाल करें। दस्तावेज़ कहे इसलिए अतिरिक्त सुविधा चालू न करें।", "ನವೀಕರಿಸಿದ PDF ರೀಡರ್ ಮತ್ತು ಸಾಧನ ಬಳಸಿ. ದಾಖಲೆ ಕೇಳುತ್ತದೆ ಎಂಬ ಕಾರಣಕ್ಕೆ ಹೆಚ್ಚುವರಿ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಬೇಡಿ."],
        ["Do not sign in through links in a PDF. Visit the organisation's official app or website yourself.", "PDF के लिंक से साइन इन न करें। संस्था का आधिकारिक ऐप या वेबसाइट स्वयं खोलें।", "PDFನಲ್ಲಿನ ಲಿಂಕ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಬೇಡಿ. ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ನೀವೇ ತೆರೆಯಿರಿ."],
        ["Before using a QR code or paying an invoice, check the website address, amount and receiver name.", "QR कोड इस्तेमाल करने या बिल चुकाने से पहले वेबसाइट पता, राशि और पाने वाले का नाम जांचें।", "QR ಕೋಡ್ ಬಳಸುವ ಅಥವಾ ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿಸುವ ಮೊದಲು ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ, ಮೊತ್ತ ಮತ್ತು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ."],
        ["Close the document and stop interacting with its links or attachments.", "दस्तावेज़ बंद करें और उसके लिंक या संलग्न फ़ाइलों का उपयोग न करें।", "ದಾಖಲೆಯನ್ನು ಮುಚ್ಚಿ ಮತ್ತು ಅದರ ಲಿಂಕ್‌ಗಳು ಅಥವಾ ಲಗತ್ತುಗಳೊಂದಿಗೆ ಮುಂದುವರಿಯಬೇಡಿ."],
        ["If you installed a file, disconnect the device from the internet and get help from a trusted technician.", "यदि आपने फ़ाइल इंस्टॉल की है, तो डिवाइस को इंटरनेट से हटाएँ और विश्वसनीय तकनीशियन से मदद लें।", "ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದರೆ, ಸಾಧನವನ್ನು ಇಂಟರ್ನೆಟ್‌ನಿಂದ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ತಂತ್ರಜ್ಞರಿಂದ ಸಹಾಯ ಪಡೆಯಿರಿ."],
        ["If you entered a password, change it using the official site from a different trusted device.", "यदि आपने पासवर्ड भरा है, तो दूसरे विश्वसनीय डिवाइस से आधिकारिक वेबसाइट पर उसे बदलें।", "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿದ್ದರೆ, ಬೇರೆ ವಿಶ್ವಾಸಾರ್ಹ ಸಾಧನದಿಂದ ಅಧಿಕೃತ ತಾಣದಲ್ಲಿ ಅದನ್ನು ಬದಲಿಸಿ."],
        ["If you paid or exposed bank information, contact your bank immediately and keep the PDF and messages as evidence.", "यदि भुगतान किया या बैंक जानकारी उजागर हुई, तो तुरंत बैंक से संपर्क करें और PDF तथा संदेश सबूत के रूप में रखें।", "ಪಾವತಿ ಮಾಡಿದ್ದರೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಬಹಿರಂಗವಾಗಿದ್ದರೆ, ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು PDF ಹಾಗೂ ಸಂದೇಶಗಳನ್ನು ಸಾಕ್ಷಿಯಾಗಿ ಉಳಿಸಿ."],
        ["An APK is an Android app installation file. Criminals may make a fake app that looks like a bank, government service or customer support app. Once installed, it may ask for access it does not need.", "APK Android ऐप इंस्टॉल करने की फ़ाइल है। अपराधी बैंक, सरकारी सेवा या ग्राहक सहायता जैसा नकली ऐप बना सकते हैं। इंस्टॉल होने के बाद वह अनावश्यक अनुमति मांग सकता है।", "APK ಎಂದರೆ Android ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಫೈಲ್. ಅಪರಾಧಿಗಳು ಬ್ಯಾಂಕ್, ಸರ್ಕಾರಿ ಸೇವೆ ಅಥವಾ ಗ್ರಾಹಕ ಸಹಾಯ ಆ್ಯಪ್‌ನಂತೆ ಕಾಣುವ ನಕಲಿ ಆ್ಯಪ್ ಮಾಡಬಹುದು. ಇನ್‌ಸ್ಟಾಲ್ ಆದ ನಂತರ ಅಗತ್ಯವಿಲ್ಲದ ಪ್ರವೇಶವನ್ನು ಕೇಳಬಹುದು."],
        ["A message, search result or social-media post tells you to download an app outside the official app store. The app may copy a familiar name or logo, then ask you to grant permissions. Depending on the permissions you grant and the Android version, a harmful app could access sensitive phone features and data or misuse that access to monitor activity, send messages or help steal account codes.", "संदेश, खोज परिणाम या सोशल मीडिया पोस्ट आपको आधिकारिक ऐप स्टोर के बाहर से ऐप डाउनलोड करने को कहता है। ऐप परिचित नाम या लोगो की नकल करके अनुमतियाँ मांग सकता है। दी गई अनुमतियों और Android संस्करण के अनुसार, हानिकारक ऐप संवेदनशील सुविधाओं और डेटा तक व्यापक पहुँच पाकर गतिविधि देख सकता है, संदेश भेज सकता है या खाता कोड चुराने में मदद कर सकता है।", "ಸಂದೇಶ, ಹುಡುಕಾಟ ಫಲಿತಾಂಶ ಅಥವಾ ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ಪೋಸ್ಟ್ ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್ ಹೊರಗಿನಿಂದ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳಬಹುದು. ಆ್ಯಪ್ ಪರಿಚಿತ ಹೆಸರು ಅಥವಾ ಲೋಗೋ ನಕಲಿಸಿ ಅನುಮತಿಗಳನ್ನು ಕೇಳಬಹುದು. ನೀವು ನೀಡಿದ ಅನುಮತಿ ಮತ್ತು Android ಆವೃತ್ತಿಯ ಮೇಲೆ ಅವಲಂಬಿಸಿ, ಹಾನಿಕಾರಕ ಆ್ಯಪ್ ಸೂಕ್ಷ್ಮ ಫೋನ್ ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ಮಾಹಿತಿಗೆ ವ್ಯಾಪಕ ಪ್ರವೇಶ ಪಡೆದು ಚಟುವಟಿಕೆ ಗಮನಿಸಬಹುದು, ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು ಅಥವಾ ಖಾತೆ ಕೋಡ್ ಕದಿಯಲು ನೆರವಾಗಬಹುದು."],
        ["Be especially cautious of APK files promoted as an", "इन नामों से प्रचारित APK फ़ाइलों से विशेष सावधान रहें:", "ಈ ಹೆಸರಿನಲ್ಲಿ ಪ್ರಚಾರವಾಗುವ APK ಫೈಲ್‌ಗಳ ಬಗ್ಗೆ ವಿಶೇಷ ಎಚ್ಚರಿಕೆ ವಹಿಸಿ:"],
        ["app through unsolicited messages or unofficial download pages. A familiar name or logo does not prove an app is genuine.", "अनचाहे संदेशों या अनधिकृत डाउनलोड पृष्ठों पर। परिचित नाम या लोगो से ऐप असली साबित नहीं होता।", "ಅನಿರೀಕ್ಷಿತ ಸಂದೇಶಗಳು ಅಥವಾ ಅನಧಿಕೃತ ಡೌನ್‌ಲೋಡ್ ಪುಟಗಳ ಮೂಲಕ. ಪರಿಚಿತ ಹೆಸರು ಅಥವಾ ಲೋಗೋ ಆ್ಯಪ್ ನಿಜವೆಂದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ."],
        ["A text, WhatsApp message or caller insists you install an APK using a link they supplied.", "संदेश, WhatsApp या कॉल करने वाला अपने लिंक से APK इंस्टॉल करने का दबाव डालता है।", "SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಕರೆ ಮಾಡುವವರು ತಾವು ನೀಡಿದ ಲಿಂಕ್ ಮೂಲಕ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಒತ್ತಾಯಿಸುತ್ತಾರೆ."],
        ["A banking or government app asks you to enable accessibility service, read SMS, view notifications, display over other apps, install unknown apps or grant broad file access without a clear need.", "बैंक या सरकारी ऐप बिना स्पष्ट जरूरत के Accessibility सेवा, SMS पढ़ने, सूचनाएँ देखने, अन्य ऐप पर दिखने, अज्ञात ऐप इंस्टॉल करने या फ़ाइलों तक व्यापक पहुँच की अनुमति मांगता है।", "ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಆ್ಯಪ್ ಸ್ಪಷ್ಟ ಅಗತ್ಯವಿಲ್ಲದೆ Accessibility ಸೇವೆ, SMS ಓದುವಿಕೆ, ಅಧಿಸೂಚನೆ ನೋಡುವುದು, ಇತರ ಆ್ಯಪ್‌ಗಳ ಮೇಲೆ ಪ್ರದರ್ಶನ, ಅಪರಿಚಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಅಥವಾ ಫೈಲ್‌ಗಳಿಗೆ ವ್ಯಾಪಕ ಪ್ರವೇಶ ಕೇಳುತ್ತದೆ."],
        ["The app requests camera, microphone, contacts, location or SMS permissions that do not fit its purpose.", "ऐप अपने काम से असंबंधित कैमरा, माइक्रोफ़ोन, संपर्क, स्थान या SMS अनुमति मांगता है।", "ಆ್ಯಪ್ ತನ್ನ ಕೆಲಸಕ್ಕೆ ಸಂಬಂಧಿಸದ ಕ್ಯಾಮೆರಾ, ಮೈಕ್ರೊಫೋನ್, ಸಂಪರ್ಕಗಳು, ಸ್ಥಳ ಅಥವಾ SMS ಅನುಮತಿಗಳನ್ನು ಕೇಳುತ್ತದೆ."],
        ["The app is missing from the organisation's official app store listing or has an unusual name, publisher or spelling.", "ऐप संस्था की आधिकारिक ऐप स्टोर सूची में नहीं है या उसका नाम, प्रकाशक या वर्तनी अजीब है।", "ಆ್ಯಪ್ ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ ಅಥವಾ ಅದರ ಹೆಸರು, ಪ್ರಕಾಶಕರು ಅಥವಾ ಅಕ್ಷರಗಳು ವಿಚಿತ್ರವಾಗಿವೆ."],
        ["Android permission names and prompts can differ. Think carefully before approving access: permissions can give an app extensive access to mobile functions and information.", "Android अनुमति के नाम और संदेश अलग हो सकते हैं। अनुमति देने से पहले सोचें: इससे ऐप को मोबाइल सुविधाओं और जानकारी तक व्यापक पहुँच मिल सकती है।", "Android ಅನುಮತಿ ಹೆಸರುಗಳು ಮತ್ತು ಸೂಚನೆಗಳು ಬದಲಾಗಬಹುದು. ಪ್ರವೇಶ ಅನುಮೋದಿಸುವ ಮೊದಲು ಯೋಚಿಸಿ: ಅನುಮತಿಗಳು ಆ್ಯಪ್‌ಗೆ ಮೊಬೈಲ್ ಕಾರ್ಯಗಳು ಮತ್ತು ಮಾಹಿತಿಗೆ ವ್ಯಾಪಕ ಪ್ರವೇಶ ನೀಡಬಹುದು."],
        ["Install apps through Google Play or the organisation's official website. Do not install an APK sent by an unknown person.", "ऐप Google Play या संस्था की आधिकारिक वेबसाइट से इंस्टॉल करें। अज्ञात व्यक्ति का APK इंस्टॉल न करें।", "Google Play ಅಥವಾ ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಆ್ಯಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ. ಅಪರಿಚಿತರು ಕಳುಹಿಸಿದ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ."],
        ["Check the app publisher and exact name. Contact your bank using the number on your card or official website if unsure.", "ऐप के प्रकाशक और सही नाम की जांच करें। संदेह हो तो कार्ड या आधिकारिक वेबसाइट पर दिए नंबर से बैंक से संपर्क करें।", "ಆ್ಯಪ್ ಪ್ರಕಾಶಕರು ಮತ್ತು ನಿಖರ ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ. ಅನುಮಾನವಿದ್ದರೆ ಕಾರ್ಡ್ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಯಿಂದ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ."],
        ["Deny permissions that are not needed. Never grant accessibility or screen-sharing access just because a caller says so.", "अनावश्यक अनुमतियाँ अस्वीकार करें। कॉल करने वाला कहे इसलिए Accessibility या स्क्रीन साझा करने की अनुमति न दें।", "ಅಗತ್ಯವಿಲ್ಲದ ಅನುಮತಿಗಳನ್ನು ನಿರಾಕರಿಸಿ. ಕರೆ ಮಾಡುವವರು ಹೇಳುತ್ತಾರೆ ಎಂಬ ಕಾರಣಕ್ಕೆ Accessibility ಅಥವಾ ಪರದೆ ಹಂಚಿಕೆ ಪ್ರವೇಶ ನೀಡಬೇಡಿ."],
        ["Keep Android updated and leave “Install unknown apps” disabled unless you have a clear, trusted reason.", "Android अपडेट रखें और स्पष्ट, विश्वसनीय कारण न हो तो “अज्ञात ऐप इंस्टॉल करें” बंद रखें।", "Android ಅನ್ನು ನವೀಕರಿಸಿ ಮತ್ತು ಸ್ಪಷ್ಟವಾದ ವಿಶ್ವಾಸಾರ್ಹ ಕಾರಣವಿಲ್ಲದಿದ್ದರೆ “Install unknown apps” ಅನ್ನು ನಿಷ್ಕ್ರಿಯವಾಗಿಡಿ."],
        ["Do not open the app again. If safe, disconnect the phone from mobile data and Wi-Fi.", "ऐप दोबारा न खोलें। सुरक्षित हो तो फ़ोन का मोबाइल डेटा और Wi-Fi बंद करें।", "ಆ್ಯಪ್ ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಬೇಡಿ. ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ಫೋನ್‌ನ ಮೊಬೈಲ್ ಡೇಟಾ ಮತ್ತು Wi-Fi ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ."],
        ["From Android settings, revoke the app's permissions and uninstall it. Ask a trusted technician for help if it will not uninstall.", "Android सेटिंग में ऐप की अनुमतियाँ हटाएँ और उसे अनइंस्टॉल करें। न हटे तो विश्वसनीय तकनीशियन से मदद लें।", "Android ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಆ್ಯಪ್‌ನ ಅನುಮತಿಗಳನ್ನು ಹಿಂಪಡೆದು ಅದನ್ನು ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ. ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಆಗದಿದ್ದರೆ ವಿಶ್ವಾಸಾರ್ಹ ತಂತ್ರಜ್ಞರ ಸಹಾಯ ಪಡೆಯಿರಿ."],
        ["From a different trusted device, contact your bank, secure your accounts and change exposed passwords. Never share an OTP.", "दूसरे विश्वसनीय डिवाइस से बैंक से संपर्क करें, खाते सुरक्षित करें और उजागर पासवर्ड बदलें। OTP कभी साझा न करें।", "ಬೇರೆ ವಿಶ್ವಾಸಾರ್ಹ ಸಾಧನದಿಂದ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ, ಖಾತೆಗಳನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ ಮತ್ತು ಬಹಿರಂಗವಾದ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ. OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
        ["Save the download link and messages. Consider a security check or factory reset with trusted help if the phone still behaves strangely.", "डाउनलोड लिंक और संदेश सुरक्षित रखें। फ़ोन फिर भी अजीब व्यवहार करे तो विश्वसनीय सहायता से सुरक्षा जांच या फ़ैक्टरी रीसेट पर विचार करें।", "ಡೌನ್‌ಲೋಡ್ ಲಿಂಕ್ ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಉಳಿಸಿ. ಫೋನ್ ಇನ್ನೂ ವಿಚಿತ್ರವಾಗಿ ವರ್ತಿಸಿದರೆ, ವಿಶ್ವಾಸಾರ್ಹ ಸಹಾಯದಿಂದ ಭದ್ರತಾ ಪರಿಶೀಲನೆ ಅಥವಾ ಫ್ಯಾಕ್ಟರಿ ರೀಸೆಟ್ ಪರಿಗಣಿಸಿ."],
        ["If money or bank access may be at risk, call your bank immediately and the cybercrime helpline", "पैसे या बैंक खाते को खतरा हो तो तुरंत बैंक और साइबर अपराध हेल्पलाइन पर कॉल करें:", "ಹಣ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪ್ರವೇಶ ಅಪಾಯದಲ್ಲಿದ್ದರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ:"],
        ["A digital arrest scam is a fraud. A caller pretends to be a police officer or government official and falsely says you are under investigation. They may claim you must stay on a video call, pay money or keep the matter secret. An online call cannot place you under arrest.", "डिजिटल गिरफ्तारी धोखाधड़ी है। कॉल करने वाला पुलिस या सरकारी अधिकारी बनकर झूठा कहता है कि आपकी जांच हो रही है। वह वीडियो कॉल पर बने रहने, पैसे देने या बात गुप्त रखने को कह सकता है। ऑनलाइन कॉल से आपको गिरफ्तार नहीं किया जा सकता।", "ಡಿಜಿಟಲ್ ಬಂಧನ ವಂಚನೆಯಾಗಿದೆ. ಕರೆ ಮಾಡುವವರು ಪೊಲೀಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಎಂದು ನಟಿಸಿ ನಿಮ್ಮ ವಿರುದ್ಧ ತನಿಖೆ ನಡೆಯುತ್ತಿದೆ ಎಂದು ಸುಳ್ಳು ಹೇಳುತ್ತಾರೆ. ವೀಡಿಯೊ ಕರೆದಲ್ಲೇ ಇರಲು, ಹಣ ಪಾವತಿಸಲು ಅಥವಾ ವಿಷಯವನ್ನು ರಹಸ್ಯವಾಗಿಡಲು ಹೇಳಬಹುದು. ಆನ್‌ಲೈನ್ ಕರೆ ಮೂಲಕ ನಿಮ್ಮನ್ನು ಬಂಧಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ."],
        ["The scammer may use a fake official video call, copied identity card, forged notice or official-looking background. They threaten arrest, court action or account seizure. They may tell you to transfer money for “verification”, a “fine” or a “safe account”. These are pressure tactics used to steal money.", "धोखेबाज़ नकली आधिकारिक वीडियो कॉल, नकली पहचान पत्र, जाली नोटिस या सरकारी जैसा पृष्ठभूमि दिखा सकता है। वह गिरफ्तारी, अदालत की कार्रवाई या खाता जब्त करने की धमकी देता है। “सत्यापन”, “जुर्माने” या “सुरक्षित खाते” के नाम पर पैसे भेजने को कह सकता है। ये पैसे चुराने की दबाव वाली चालें हैं।", "ವಂಚಕರು ನಕಲಿ ಅಧಿಕೃತ ವೀಡಿಯೊ ಕರೆ, ನಕಲಿ ಗುರುತಿನ ಚೀಟಿ, ನಕಲಿ ನೋಟಿಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಕಚೇರಿಯಂತೆ ಕಾಣುವ ಹಿನ್ನೆಲೆ ಬಳಸಬಹುದು. ಬಂಧನ, ನ್ಯಾಯಾಲಯದ ಕ್ರಮ ಅಥವಾ ಖಾತೆ ವಶಪಡಿಸಿಕೊಳ್ಳುವ ಬೆದರಿಕೆ ಹಾಕುತ್ತಾರೆ. “ಪರಿಶೀಲನೆ”, “ದಂಡ” ಅಥವಾ “ಸುರಕ್ಷಿತ ಖಾತೆ”ಗಾಗಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಹೇಳಬಹುದು. ಇವು ಹಣ ಕದಿಯುವ ಒತ್ತಡದ ತಂತ್ರಗಳು."],
        ["An older person gets a video call from someone claiming to be police. The caller shows a fake notice and says a parcel or phone number is linked to a crime.", "एक बुज़ुर्ग को पुलिस बताने वाले व्यक्ति का वीडियो कॉल आता है। कॉलर नकली नोटिस दिखाकर कहता है कि पार्सल या फ़ोन नंबर अपराध से जुड़ा है।", "ಹಿರಿಯರಿಗೆ ಪೊಲೀಸ್ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವವರಿಂದ ವೀಡಿಯೊ ಕರೆ ಬರುತ್ತದೆ. ಕರೆ ಮಾಡುವವರು ನಕಲಿ ನೋಟಿಸ್ ತೋರಿಸಿ ಪಾರ್ಸೆಲ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ ಅಪರಾಧಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ ಎನ್ನುತ್ತಾರೆ."],
        ["A caller tells a person not to speak to family and orders them to stay on camera while transferring savings to a “government safe account”.", "कॉलर व्यक्ति को परिवार से बात न करने और बचत “सरकारी सुरक्षित खाते” में भेजते समय कैमरे पर बने रहने को कहता है।", "ಕರೆ ಮಾಡುವವರು ಕುಟುಂಬದವರೊಂದಿಗೆ ಮಾತನಾಡಬೇಡಿ ಎಂದು ಹೇಳಿ, ಉಳಿತಾಯವನ್ನು “ಸರ್ಕಾರಿ ಸುರಕ್ಷಿತ ಖಾತೆ”ಗೆ ವರ್ಗಾಯಿಸುವಾಗ ಕ್ಯಾಮೆರಾ ಮುಂದೆ ಇರಲು ಆದೇಶಿಸುತ್ತಾರೆ."],
        ["A message with a forged government logo says an arrest warrant will be issued unless a fee is paid immediately.", "नकली सरकारी लोगो वाला संदेश कहता है कि तुरंत शुल्क न देने पर गिरफ्तारी वारंट जारी होगा।", "ನಕಲಿ ಸರ್ಕಾರಿ ಲೋಗೋ ಇರುವ ಸಂದೇಶವು ತಕ್ಷಣ ಶುಲ್ಕ ಪಾವತಿಸದಿದ್ದರೆ ಬಂಧನ ವಾರಂಟ್ ಹೊರಡಿಸಲಾಗುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ."],
        ["Someone demands money, gift cards or a bank transfer to avoid arrest or prove innocence.", "कोई गिरफ्तारी से बचने या निर्दोष साबित करने के लिए पैसे, गिफ्ट कार्ड या बैंक ट्रांसफर मांगता है।", "ಬಂಧನ ತಪ್ಪಿಸಲು ಅಥವಾ ನಿರ್ದೋಷಿತ್ವ ಸಾಬೀತುಪಡಿಸಲು ಯಾರಾದರೂ ಹಣ, ಉಡುಗೊರೆ ಕಾರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ ಕೇಳುತ್ತಾರೆ."],
        ["They use a video call, fake badge or notice to frighten you.", "वे आपको डराने के लिए वीडियो कॉल, नकली बैज या नोटिस का उपयोग करते हैं।", "ಅವರು ನಿಮ್ಮನ್ನು ಹೆದರಿಸಲು ವೀಡಿಯೊ ಕರೆ, ನಕಲಿ ಬ್ಯಾಡ್ಜ್ ಅಥವಾ ನೋಟಿಸ್ ಬಳಸುತ್ತಾರೆ."],
        ["They tell you not to talk to family, your bank or a lawyer.", "वे परिवार, बैंक या वकील से बात न करने को कहते हैं।", "ಕುಟುಂಬ, ಬ್ಯಾಂಕ್ ಅಥವಾ ವಕೀಲರೊಂದಿಗೆ ಮಾತನಾಡಬೇಡಿ ಎಂದು ಹೇಳುತ್ತಾರೆ."],
        ["They ask for OTPs, PINs, passwords, screen sharing or remote-control apps.", "वे OTP, PIN, पासवर्ड, स्क्रीन साझा करने या रिमोट-कंट्रोल ऐप मांगते हैं।", "ಅವರು OTP, PIN, ಪಾಸ್‌ವರ್ಡ್, ಪರದೆ ಹಂಚಿಕೆ ಅಥವಾ ದೂರಸ್ಥ ನಿಯಂತ್ರಣ ಆ್ಯಪ್ ಕೇಳುತ್ತಾರೆ."],
        ["They insist you must act now or keep your phone on the call.", "वे तुरंत कार्रवाई करने या फ़ोन को कॉल पर बनाए रखने का दबाव डालते हैं।", "ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಬೇಕು ಅಥವಾ ಫೋನ್ ಅನ್ನು ಕರೆಯಲ್ಲೇ ಇರಿಸಬೇಕು ಎಂದು ಒತ್ತಾಯಿಸುತ್ತಾರೆ."],
        ["Pause and end the call. Do not pay or share an OTP, PIN or password.", "रुकें और कॉल काट दें। पैसे न दें और OTP, PIN या पासवर्ड साझा न करें।", "ನಿಲ್ಲಿಸಿ ಮತ್ತು ಕರೆಯನ್ನು ಮುಕ್ತಾಯಗೊಳಿಸಿ. ಹಣ ಪಾವತಿಸಬೇಡಿ ಅಥವಾ OTP, PIN, ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
        ["Tell a trusted family member or friend. Scammers rely on keeping people isolated.", "विश्वसनीय परिवारजन या मित्र को बताएं। धोखेबाज़ लोगों को अकेला रखने पर निर्भर करते हैं।", "ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ ಅಥವಾ ಸ್ನೇಹಿತರಿಗೆ ತಿಳಿಸಿ. ವಂಚಕರು ಜನರನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿಡುವುದನ್ನೇ ನಂಬುತ್ತಾರೆ."],
        ["Verify claims using an official number or office you find independently, not details supplied by the caller.", "कॉलर की दी जानकारी के बजाय स्वयं खोजे गए आधिकारिक नंबर या कार्यालय से दावे की पुष्टि करें।", "ಕರೆ ಮಾಡುವವರು ನೀಡಿದ ವಿವರಗಳ ಬದಲು ನೀವೇ ಹುಡುಕಿದ ಅಧಿಕೃತ ಸಂಖ್ಯೆ ಅಥವಾ ಕಚೇರಿಯ ಮೂಲಕ ಹೇಳಿಕೆ ಪರಿಶೀಲಿಸಿ."],
        ["Do not install remote-control apps or share your screen because a caller requests it.", "कॉलर कहे इसलिए रिमोट-कंट्रोल ऐप इंस्टॉल न करें और स्क्रीन साझा न करें।", "ಕರೆ ಮಾಡುವವರು ಕೇಳುತ್ತಾರೆ ಎಂಬ ಕಾರಣಕ್ಕೆ ದೂರಸ್ಥ ನಿಯಂತ್ರಣ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಪರದೆ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
        ["Stop communicating with the caller. Save messages, numbers, notices and payment receipts.", "कॉलर से बात बंद करें। संदेश, नंबर, नोटिस और भुगतान रसीदें सुरक्षित रखें।", "ಕರೆ ಮಾಡುವವರೊಂದಿಗೆ ಮಾತನಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ. ಸಂದೇಶಗಳು, ಸಂಖ್ಯೆಗಳು, ನೋಟಿಸ್‌ಗಳು ಮತ್ತು ಪಾವತಿ ರಸೀದಿಗಳನ್ನು ಉಳಿಸಿ."],
        ["If you sent money, call your bank immediately and ask them to stop or trace the transfer.", "पैसे भेजे हैं तो तुरंत बैंक को कॉल करके ट्रांसफर रोकने या पता लगाने को कहें।", "ಹಣ ಕಳುಹಿಸಿದ್ದರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ ವರ್ಗಾವಣೆಯನ್ನು ನಿಲ್ಲಿಸಲು ಅಥವಾ ಪತ್ತೆಹಚ್ಚಲು ಕೇಳಿ."],
        ["Call the cybercrime helpline 1930 as soon as possible. Tell a trusted person and do not feel ashamed to ask for help.", "जितनी जल्दी हो सके साइबर अपराध हेल्पलाइन 1930 पर कॉल करें। विश्वसनीय व्यक्ति को बताएं और मदद मांगने में संकोच न करें।", "ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ. ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಗೆ ತಿಳಿಸಿ ಮತ್ತು ಸಹಾಯ ಕೇಳಲು ಹಿಂಜರಿಯಬೇಡಿ."],
        ["Change exposed passwords using a trusted device and secure your bank and messaging accounts.", "विश्वसनीय डिवाइस से उजागर पासवर्ड बदलें और बैंक तथा संदेश खातों को सुरक्षित करें।", "ವಿಶ್ವಾಸಾರ್ಹ ಸಾಧನದಿಂದ ಬಹಿರಂಗವಾದ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಹಾಗೂ ಸಂದೇಶ ಖಾತೆಗಳನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ."],
        ["Call the Indian cybercrime helpline", "भारत की साइबर अपराध हेल्पलाइन पर कॉल करें:", "ಭಾರತದ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ:"],
        ["quickly if money was taken or a payment was made. File a report at the official", "अगर पैसे गए हैं या भुगतान किया है तो तुरंत। आधिकारिक पोर्टल पर शिकायत दर्ज करें:", "ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದರೆ ಅಥವಾ ಪಾವತಿ ಮಾಡಿದ್ದರೆ ತಕ್ಷಣ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವರದಿ ಸಲ್ಲಿಸಿ:"],

        ["YOUR SECURITY TOOLS", "आपके सुरक्षा उपकरण", "ನಿಮ್ಮ ಭದ್ರತಾ ಸಾಧನಗಳು"],
        ["View Information", "जानकारी देखें", "ಮಾಹಿತಿಯನ್ನು ನೋಡಿ"],
        ["Open URL scanner", "URL स्कैनर खोलें", "URL ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ"],
        ["Open PDF scanner", "PDF स्कैनर खोलें", "PDF ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ"],
        ["Open APK scanner", "APK स्कैनर खोलें", "APK ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ"],
        ["Back to CyberSafe Home", "CyberSafe होम पर वापस जाएँ", "CyberSafe ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ"],
        ["CYBERSAFE PROTECTION", "CYBERSAFE सुरक्षा", "CYBERSAFE ರಕ್ಷಣೆ"],
        ["Website URL Scanner", "वेबसाइट URL स्कैनर", "ವೆಬ್‌ಸೈಟ್ URL ಸ್ಕ್ಯಾನರ್"],
        ["Check suspicious website links before opening them. Identify warning signs and understand the risks.", "संदिग्ध वेबसाइट लिंक खोलने से पहले जांचें। चेतावनी संकेत और जोखिम समझें।", "ಅನುಮಾನಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ. ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಮತ್ತು ಅಪಾಯಗಳನ್ನು ತಿಳಿಯಿರಿ."],
        ["Scan a website link", "वेबसाइट लिंक स्कैन करें", "ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"],
        ["Enter the complete website URL below.", "नीचे पूरा वेबसाइट URL दर्ज करें।", "ಕೆಳಗೆ ಪೂರ್ಣ ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ."],
        ["Website URL", "वेबसाइट URL", "ವೆಬ್‌ಸೈಟ್ URL"],
        ["Checking the link...", "लिंक की जांच हो रही है...", "ಲಿಂಕ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Queued for scanning", "स्कैन के लिए कतार में", "ಸ್ಕ್ಯಾನ್‌ಗಾಗಿ ಸರದಿಯಲ್ಲಿದೆ"],
        ["Checking domain information", "डोमेन जानकारी जांच रहे हैं", "ಡೊಮೇನ್ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ"],
        ["Checking connection security", "कनेक्शन सुरक्षा जांच रहे हैं", "ಸಂಪರ್ಕ ಭದ್ರತೆಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ"],
        ["Checking available redirects", "रीडायरेक्ट जांच रहे हैं", "ಲಭ್ಯವಿರುವ ಮರುನಿರ್ದೇಶನಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ"],
        ["Analysing suspicious indicators", "संदिग्ध संकेतों का विश्लेषण हो रहा है", "ಅನುಮಾನಾಸ್ಪದ ಸೂಚನೆಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ"],
        ["Preparing the security report", "सुरक्षा रिपोर्ट तैयार हो रही है", "ಭದ್ರತಾ ವರದಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ"],
        ["Safety:", "सुरक्षा:", "ಸುರಕ್ಷತೆ:"],
        ["Do not enter passwords, OTPs or personal information.", "पासवर्ड, OTP या निजी जानकारी न डालें।", "ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ."],
        ["SCAN REPORT", "स्कैन रिपोर्ट", "ಸ್ಕ್ಯಾನ್ ವರದಿ"],
        ["Analysis Result", "विश्लेषण का परिणाम", "ವಿಶ್ಲೇಷಣೆಯ ಫಲಿತಾಂಶ"],
        ["🔊 Read Report", "🔊 रिपोर्ट सुनें", "🔊 ವರದಿಯನ್ನು ಓದಿ"],
        ["Risk level", "जोखिम स्तर", "ಅಪಾಯದ ಮಟ್ಟ"],
        ["Website analysed", "जांच की गई वेबसाइट", "ವಿಶ್ಲೇಷಿಸಿದ ವೆಬ್‌ಸೈಟ್"],
        ["Findings", "निष्कर्ष", "ಕಂಡುಬಂದ ಅಂಶಗಳು"],
        ["This is an automated preliminary security assessment. A low-risk result does not guarantee that a website is safe.", "यह स्वचालित प्रारंभिक सुरक्षा जांच है। कम जोखिम का परिणाम वेबसाइट सुरक्षित होने की गारंटी नहीं है।", "ಇದು ಸ್ವಯಂಚಾಲಿತ ಪ್ರಾಥಮಿಕ ಭದ್ರತಾ ಪರಿಶೀಲನೆ. ಕಡಿಮೆ ಅಪಾಯದ ಫಲಿತಾಂಶವು ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷಿತವೆಂದು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ."],
        ["Scan Another URL", "दूसरा URL स्कैन करें", "ಮತ್ತೊಂದು URL ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"],
        ["PDF Inspection", "PDF जांच", "PDF ಪರಿಶೀಲನೆ"],
        ["Check a PDF safely", "PDF की सुरक्षित जांच करें", "PDF ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ"],
        ["Inspect document text and links for common warning indicators.", "दस्तावेज़ के पाठ और लिंक में सामान्य चेतावनी संकेत जांचें।", "ದಾಖಲೆಯ ಪಠ್ಯ ಮತ್ತು ಲಿಂಕ್‌ಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."],
        ["Choose a PDF file", "PDF फ़ाइल चुनें", "PDF ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ"],
        ["No file selected", "कोई फ़ाइल नहीं चुनी गई", "ಯಾವುದೇ ಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ"],
        ["Checking the PDF...", "PDF की जांच हो रही है...", "PDF ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Uploading and inspecting the file.", "फ़ाइल अपलोड और जांच हो रही है।", "ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ."],
        ["PDF files are inspected temporarily and are not stored in the database.", "PDF फ़ाइलों की अस्थायी जांच होती है और उन्हें डेटाबेस में नहीं रखा जाता।", "PDF ಫೈಲ್‌ಗಳನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ."],
        ["APK Inspection", "APK जांच", "APK ಪರಿಶೀಲನೆ"],
        ["Check an Android app", "Android ऐप की जांच करें", "Android ಆ್ಯಪ್ ಪರಿಶೀಲಿಸಿ"],
        ["Review package details and requested permissions for concerning indicators.", "पैकेज विवरण और मांगी गई अनुमतियों में चिंताजनक संकेत जांचें।", "ಪ್ಯಾಕೇಜ್ ವಿವರಗಳು ಮತ್ತು ಕೇಳಲಾದ ಅನುಮತಿಗಳಲ್ಲಿನ ಆತಂಕಕಾರಿ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."],
        ["Choose an APK file", "APK फ़ाइल चुनें", "APK ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ"],
        ["Checking the APK...", "APK की जांच हो रही है...", "APK ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Uploading and inspecting the package.", "पैकेज अपलोड और जांच हो रहा है।", "ಪ್ಯಾಕೇಜ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ."],
        ["APK files are inspected temporarily and are not stored in the database.", "APK फ़ाइलों की अस्थायी जांच होती है और उन्हें डेटाबेस में नहीं रखा जाता।", "APK ಫೈಲ್‌ಗಳನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ."],
        ["New URL scan", "नया URL स्कैन", "ಹೊಸ URL ಸ್ಕ್ಯಾನ್"],
        ["New PDF scan", "नया PDF स्कैन", "ಹೊಸ PDF ಸ್ಕ್ಯಾನ್"],
        ["New APK scan", "नया APK स्कैन", "ಹೊಸ APK ಸ್ಕ್ಯಾನ್"],
        ["Loading URL report...", "URL रिपोर्ट लोड हो रही है...", "URL ವರದಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ..."],
        ["Loading PDF report...", "PDF रिपोर्ट लोड हो रही है...", "PDF ವರದಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ..."],
        ["Loading APK report...", "APK रिपोर्ट लोड हो रही है...", "APK ವರದಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ..."],
        ["RISK ASSESSMENT", "जोखिम आकलन", "ಅಪಾಯದ ಮೌಲ್ಯಮಾಪನ"],
        ["What we checked", "हमने क्या जांचा", "ನಾವು ಏನು ಪರಿಶೀಲಿಸಿದ್ದೇವೆ"],
        ["Statistics and technical details", "आँकड़े और तकनीकी विवरण", "ಅಂಕಿಅಂಶಗಳು ಮತ್ತು ತಾಂತ್ರಿಕ ವಿವರಗಳು"],
        ["Website preview", "वेबसाइट पूर्वावलोकन", "ವೆಬ್‌ಸೈಟ್ ಪೂರ್ವವೀಕ್ಷಣೆ"],
        ["Preview unavailable. CyberSafe does not load untrusted websites or capture screenshots.", "पूर्वावलोकन उपलब्ध नहीं है। CyberSafe अविश्वसनीय वेबसाइट नहीं खोलता और स्क्रीनशॉट नहीं लेता।", "ಪೂರ್ವವೀಕ್ಷಣೆ ಲಭ್ಯವಿಲ್ಲ. CyberSafe ನಂಬಿಕೆಯಾಗದ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ತೆರೆಯುವುದಿಲ್ಲ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ."],
        ["Guided next steps", "आगे के सुझाए गए कदम", "ಮುಂದಿನ ಮಾರ್ಗದರ್ಶಿತ ಹಂತಗಳು"],
        ["Do not enter passwords, OTPs, PINs or payment details on suspicious sites or documents.", "संदिग्ध साइट या दस्तावेज़ पर पासवर्ड, OTP, PIN या भुगतान विवरण न डालें।", "ಅನುಮಾನಾಸ್ಪದ ತಾಣಗಳು ಅಥವಾ ದಾಖಲೆಗಳಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್, OTP, PIN ಅಥವಾ ಪಾವತಿ ವಿವರಗಳನ್ನು ನಮೂದಿಸಬೇಡಿ."],
        ["Delete this scan history", "यह स्कैन इतिहास हटाएँ", "ಈ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಅಳಿಸಿ"],
        ["New URL scan", "नया URL स्कैन", "ಹೊಸ URL ಸ್ಕ್ಯಾನ್"],

        ["Ask CyberSafe", "CyberSafe से पूछें", "CyberSafe ಅನ್ನು ಕೇಳಿ"],
        ["Open CyberSafe AI Assistant", "CyberSafe AI सहायक खोलें", "CyberSafe AI ಸಹಾಯಕ ತೆರೆಯಿರಿ"],
        ["Close CyberSafe AI Assistant", "CyberSafe AI सहायक बंद करें", "CyberSafe AI ಸಹಾಯಕ ಮುಚ್ಚಿ"],
        ["Close chatbot", "चैटबॉट बंद करें", "ಚಾಟ್‌ಬಾಟ್ ಮುಚ್ಚಿ"],
        ["Cybersecurity help", "साइबर सुरक्षा सहायता", "ಸೈಬರ್ ಭದ್ರತಾ ಸಹಾಯ"],
        ["Clear conversation", "बातचीत साफ़ करें", "ಸಂಭಾಷಣೆ ತೆರವುಗೊಳಿಸಿ"],
        ["Suggested questions", "सुझाए गए सवाल", "ಸೂಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು"],
        ["What is a phishing attack?", "फ़िशिंग हमला क्या है?", "ಫಿಶಿಂಗ್ ದಾಳಿ ಎಂದರೇನು?"],
        ["What is a digital arrest scam?", "डिजिटल गिरफ्तारी धोखाधड़ी क्या है?", "ಡಿಜಿಟಲ್ ಬಂಧನ ವಂಚನೆ ಎಂದರೇನು?"],
        ["How can I identify a fake APK?", "नकली APK कैसे पहचानें?", "ನಕಲಿ APK ಅನ್ನು ಹೇಗೆ ಗುರುತಿಸಬಹುದು?"],
        ["Ask a cybersecurity question...", "साइबर सुरक्षा से जुड़ा सवाल पूछें...", "ಸೈಬರ್ ಭದ್ರತೆ ಕುರಿತು ಪ್ರಶ್ನೆ ಕೇಳಿ..."],
        ["Type your question", "अपना सवाल लिखें", "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ"],
        ["Send ➤", "भेजें ➤", "ಕಳುಹಿಸಿ ➤"],
        ["Educational guidance only. Never share passwords, OTPs or sensitive personal information.", "यह केवल शैक्षिक मार्गदर्शन है। पासवर्ड, OTP या संवेदनशील निजी जानकारी साझा न करें।", "ಇದು ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಸೂಕ್ಷ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
        ["Hello! I'm your cybersecurity assistant. Ask me about phishing, suspicious URLs, malicious APKs, PDF risks, digital arrest scams and online safety.", "नमस्ते! मैं आपका साइबर सुरक्षा सहायक हूँ। फ़िशिंग, संदिग्ध URL, हानिकारक APK, PDF जोखिम, डिजिटल गिरफ्तारी धोखाधड़ी और ऑनलाइन सुरक्षा के बारे में पूछें।", "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸೈಬರ್ ಭದ್ರತಾ ಸಹಾಯಕ. ಫಿಶಿಂಗ್, ಅನುಮಾನಾಸ್ಪದ URL, ಹಾನಿಕಾರಕ APK, PDF ಅಪಾಯಗಳು, ಡಿಜಿಟಲ್ ಬಂಧನ ವಂಚನೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆ ಕುರಿತು ಕೇಳಿ."],
        ["Hello! I'm your cybersecurity assistant. Ask me about online safety.", "नमस्ते! मैं आपका साइबर सुरक्षा सहायक हूँ। ऑनलाइन सुरक्षा के बारे में पूछें।", "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸೈಬರ್ ಭದ್ರತಾ ಸಹಾಯಕ. ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆ ಕುರಿತು ಕೇಳಿ."],
        ["You", "आप", "ನೀವು"],
        ["Speak your question", "अपना सवाल बोलें", "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ"],
        ["Stop speaking", "आवाज़ रोकें", "ಮಾತು ನಿಲ್ಲಿಸಿ"],
        ["Microphone", "माइक्रोफ़ोन", "ಮೈಕ್ರೊಫೋನ್"],
        ["Voice input is not supported in this browser. You can still type your question.", "इस ब्राउज़र में आवाज़ से सवाल पूछना उपलब्ध नहीं है। आप सवाल लिख सकते हैं।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು."],
        ["Microphone access was denied. You can still type your question.", "माइक्रोफ़ोन की अनुमति नहीं मिली। आप सवाल लिख सकते हैं।", "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ನೀವು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು."],
        ["If money was taken, call the cybercrime helpline", "अगर पैसे चले गए हैं, तो साइबर अपराध हेल्पलाइन पर कॉल करें:", "ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದರೆ, ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ:"],
        ["as soon as possible. Report online at the official", "जितनी जल्दी हो सके। आधिकारिक पोर्टल पर ऑनलाइन शिकायत करें:", "ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವರದಿ ಮಾಡಿ:"],
        ["portal. Contact your bank right away as well. If someone is in immediate physical danger, call", "पोर्टल पर। अपने बैंक से भी तुरंत संपर्क करें। किसी को तत्काल शारीरिक खतरा हो तो कॉल करें:", "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅನ್ನು ಕೂಡಲೇ ಸಂಪರ್ಕಿಸಿ. ಯಾರಿಗಾದರೂ ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯವಿದ್ದರೆ ಕರೆ ಮಾಡಿ:"],
        ["portal. For immediate physical danger, call", "पोर्टल पर। तत्काल शारीरिक खतरे में कॉल करें:", "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ. ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯವಿದ್ದರೆ ಕರೆ ಮಾಡಿ:"],
        [". Report the incident at the official", "। आधिकारिक पोर्टल पर घटना की शिकायत करें:", ". ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಘಟನೆಯನ್ನು ವರದಿ ಮಾಡಿ:"],
        ["portal. Contact your bank immediately. If there is immediate physical danger, call", "पोर्टल पर। अपने बैंक से तुरंत संपर्क करें। तत्काल शारीरिक खतरे में कॉल करें:", "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ. ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ. ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯವಿದ್ದರೆ ಕರೆ ಮಾಡಿ:"],
        ["Voice input failed. You can still type your question.", "आवाज़ से सवाल लेना संभव नहीं हुआ। आप सवाल लिख सकते हैं।", "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ವಿಫಲವಾಗಿದೆ. ನೀವು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು."],
        ["Listening... Speak your question.", "सुन रहा है... अपना सवाल बोलें।", "ಕೇಳುತ್ತಿದೆ... ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ."],
        ["Question recognized and sent.", "सवाल समझकर भेज दिया गया।", "ಪ್ರಶ್ನೆಯನ್ನು ಗುರುತಿಸಿ ಕಳುಹಿಸಲಾಗಿದೆ."],
        ["The assistant could not connect right now. Please try again.", "सहायक अभी जुड़ नहीं सका। कृपया फिर कोशिश करें।", "ಸಹಾಯಕನನ್ನು ಈಗ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["The assistant could not respond. Please try again.", "सहायक जवाब नहीं दे सका। कृपया फिर कोशिश करें।", "ಸಹಾಯಕ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["The selected language voice is not available in this browser. The answer is shown as text.", "इस ब्राउज़र में चुनी गई भाषा की आवाज़ उपलब्ध नहीं है। जवाब पाठ के रूप में दिखाया गया है।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ."],
        ["The page text is in English.", "पृष्ठ का पाठ अंग्रेज़ी में है।", "ಪುಟದ ಪಠ್ಯ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿದೆ."],
        ["The page text is in Hindi.", "पृष्ठ का पाठ हिन्दी में है।", "ಪುಟದ ಪಠ್ಯ ಹಿಂದಿಯಲ್ಲಿದೆ."],
        ["The page text is in Kannada.", "पृष्ठ का पाठ कन्नड़ में है।", "ಪುಟದ ಪಠ್ಯ ಕನ್ನಡದಲ್ಲಿದೆ."],
        ["Reading the page with the selected language voice.", "चुनी गई भाषा की आवाज़ में पृष्ठ पढ़ा जा रहा है।", "ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿಯಲ್ಲಿ ಪುಟವನ್ನು ಓದಲಾಗುತ್ತಿದೆ."],
        ["A voice for the selected language is not installed. The page is still available as text.", "इस ब्राउज़र में चुनी गई भाषा की आवाज़ उपलब्ध नहीं है। पृष्ठ पाठ के रूप में उपलब्ध है।", "ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ. ಪುಟವನ್ನು ಪಠ್ಯವಾಗಿ ಓದಬಹುದು."],
        ["The selected language voice is not available in this browser. The answer is shown as text.", "इस ब्राउज़र में चुनी गई भाषा की आवाज़ उपलब्ध नहीं है। जवाब पाठ के रूप में दिखाया गया है।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ."],
        ["Please select English, Hindi or Kannada.", "कृपया अंग्रेज़ी, हिन्दी या कन्नड़ चुनें।", "ದಯವಿಟ್ಟು ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡ ಆಯ್ಕೆಮಾಡಿ."],
        ["Gemini API key is not configured.", "Gemini API key सेट नहीं की गई है।", "Gemini API ಕೀ ಹೊಂದಿಸಲಾಗಿಲ್ಲ."],
        ["The AI assistant could not respond. Please try again.", "AI सहायक जवाब नहीं दे सका। कृपया फिर कोशिश करें।", "AI ಸಹಾಯಕ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["CyberSafe | Digital Protection", "CyberSafe | डिजिटल सुरक्षा", "CyberSafe | ಡಿಜಿಟಲ್ ರಕ್ಷಣೆ"],
        ["URL Safety | CyberSafe Awareness Centre", "URL सुरक्षा | CyberSafe जागरूकता केंद्र", "URL ಸುರಕ್ಷತೆ | CyberSafe ಜಾಗೃತಿ ಕೇಂದ್ರ"],
        ["PDF Safety | CyberSafe Awareness Centre", "PDF सुरक्षा | CyberSafe जागरूकता केंद्र", "PDF ಸುರಕ್ಷತೆ | CyberSafe ಜಾಗೃತಿ ಕೇಂದ್ರ"],
        ["APK Safety | CyberSafe Awareness Centre", "APK सुरक्षा | CyberSafe जागरूकता केंद्र", "APK ಸುರಕ್ಷತೆ | CyberSafe ಜಾಗೃತಿ ಕೇಂದ್ರ"],
        ["Digital Arrest Awareness | CyberSafe Awareness Centre", "डिजिटल गिरफ्तारी जागरूकता | CyberSafe जागरूकता केंद्र", "ಡಿಜಿಟಲ್ ಬಂಧನ ಜಾಗೃತಿ | CyberSafe ಜಾಗೃತಿ ಕೇಂದ್ರ"],
        ["URL Scanner | CyberSafe", "URL स्कैनर | CyberSafe", "URL ಸ್ಕ್ಯಾನರ್ | CyberSafe"],
        ["PDF Inspection | CyberSafe", "PDF जांच | CyberSafe", "PDF ಪರಿಶೀಲನೆ | CyberSafe"],
        ["APK Inspection | CyberSafe", "APK जांच | CyberSafe", "APK ಪರಿಶೀಲನೆ | CyberSafe"],
        ["URL Security Report | CyberSafe", "URL सुरक्षा रिपोर्ट | CyberSafe", "URL ಭದ್ರತಾ ವರದಿ | CyberSafe"],
        ["PDF Security Report | CyberSafe", "PDF सुरक्षा रिपोर्ट | CyberSafe", "PDF ಭದ್ರತಾ ವರದಿ | CyberSafe"],
        ["APK Security Report | CyberSafe", "APK सुरक्षा रिपोर्ट | CyberSafe", "APK ಭದ್ರತಾ ವರದಿ | CyberSafe"],
        ["Language changed. Voice input will use the selected language.", "भाषा बदल गई। आवाज़ इनपुट में चुनी गई भाषा उपयोग होगी।", "ಭಾಷೆ ಬದಲಾಗಿದೆ. ಧ್ವನಿ ಇನ್‌ಪುಟ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆ ಬಳಕೆಯಾಗುತ್ತದೆ."],
        ["The browser could not read this text. Please try again.", "ब्राउज़र यह पाठ नहीं पढ़ सका। फिर कोशिश करें।", "ಬ್ರೌಸರ್ ಈ ಪಠ್ಯವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["Error", "त्रुटि", "ದೋಷ"],
        ["No saved report is available for this browser session.", "इस ब्राउज़र सत्र के लिए कोई सहेजी हुई रिपोर्ट उपलब्ध नहीं है।", "ಈ ಬ್ರೌಸರ್ ಸೆಷನ್‌ಗೆ ಉಳಿಸಿದ ವರದಿ ಲಭ್ಯವಿಲ್ಲ."],
        ["The application was inspected, but this result does not establish that the APK is safe.", "ऐप की जांच हुई, लेकिन इससे APK सुरक्षित साबित नहीं होता।", "ಅಪ್ಲಿಕೇಶನ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ, ಆದರೆ ಈ ಫಲಿತಾಂಶ APK ಸುರಕ್ಷಿತವೆಂದು ಸ್ಥಾಪಿಸುವುದಿಲ್ಲ."],
        ["This is a preliminary heuristic scan, not a guarantee of safety.", "यह प्रारंभिक नियम-आधारित स्कैन है, सुरक्षा की गारंटी नहीं।", "ಇದು ಪ್ರಾಥಮಿಕ ನಿಯಮಾಧಾರಿತ ಸ್ಕ್ಯಾನ್, ಸುರಕ್ಷತೆಯ ಖಾತರಿ ಅಲ್ಲ."],
        ["This is preliminary static APK inspection. Permissions alone do not prove malicious behaviour.", "यह प्रारंभिक APK जांच है। केवल अनुमतियाँ दुर्भावनापूर्ण व्यवहार साबित नहीं करतीं।", "ಇದು ಪ್ರಾಥಮಿಕ APK ಪರಿಶೀಲನೆ. ಅನುಮತಿಗಳು ಮಾತ್ರ ದುರುದ್ದೇಶದ ವರ್ತನೆಯನ್ನು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ."],
        ["This is a preliminary PDF inspection. It does not execute or fully analyse embedded content.", "यह प्रारंभिक PDF जांच है। यह एम्बेड की गई सामग्री चलाती या पूरी तरह जांचती नहीं है।", "ಇದು ಪ್ರಾಥಮಿಕ PDF ಪರಿಶೀಲನೆ. ಇದು ಒಳಸೇರಿಸಿದ ವಿಷಯವನ್ನು ಚಲಾಯಿಸುವುದಿಲ್ಲ ಅಥವಾ ಸಂಪೂರ್ಣವಾಗಿ ವಿಶ್ಲೇಷಿಸುವುದಿಲ್ಲ."],
        ["Security awareness platform", "साइबर सुरक्षा जागरूकता मंच", "ಸೈಬರ್ ಭದ್ರತಾ ಜಾಗೃತಿ ವೇದಿಕೆ"],
        ["Animated 3D Earth", "3D में घूमती पृथ्वी", "ಚಲಿಸುವ 3D ಭೂಮಿ"],
        ["Text size controls", "पाठ आकार नियंत्रण", "ಪಠ್ಯದ ಗಾತ್ರ ನಿಯಂತ್ರಣಗಳು"],
        ["Check a suspicious link before opening it.", "संदिग्ध लिंक खोलने से पहले उसकी जांच करें।", "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ."],
        ["Paste the URL below to inspect potential warning signs.", "संभावित चेतावनी संकेत देखने के लिए नीचे URL डालें।", "ಸಂಭಾವ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಕೆಳಗೆ URL ಅಂಟಿಸಿ."],
        ["Enter or paste a website URL", "वेबसाइट URL लिखें या डालें", "ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ ಅಥವಾ ಅಂಟಿಸಿ"],
        ["Don't open suspicious links just to test them.", "सिर्फ जांचने के लिए संदिग्ध लिंक न खोलें।", "ಪರೀಕ್ಷಿಸಲು ಮಾತ್ರ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ."],
        ["This is a preliminary browser-based check, not a malware scan or a guarantee that the website is safe.", "यह ब्राउज़र में की गई प्रारंभिक जांच है, मैलवेयर स्कैन या वेबसाइट सुरक्षित होने की गारंटी नहीं।", "ಇದು ಬ್ರೌಸರ್‌ನ ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ ಮಾತ್ರ; ಮಾಲ್‌ವೇರ್ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷಿತವೆಂಬ ಖಾತರಿ ಅಲ್ಲ."],
        ["Inspect suspicious PDF documents before trusting their contents.", "संदिग्ध PDF दस्तावेज़ों पर भरोसा करने से पहले जांचें।", "ಅನುಮಾನಾಸ್ಪದ PDF ದಾಖಲೆಗಳ ವಿಷಯವನ್ನು ನಂಬುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ."],
        ["Select a PDF document to inspect its text and embedded links.", "पाठ और अंदर के लिंक जांचने के लिए PDF दस्तावेज़ चुनें।", "ಪಠ್ಯ ಮತ್ತು ಒಳಸೇರಿಸಿದ ಲಿಂಕ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲು PDF ದಾಖಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ."],
        ["Preliminary document inspection only. This tool does not execute or fully analyse embedded scripts, attachments, exploits or other malicious PDF behaviour.", "यह केवल प्रारंभिक दस्तावेज़ जांच है। यह एम्बेड स्क्रिप्ट, संलग्न फ़ाइलें, एक्सप्लॉइट या अन्य हानिकारक PDF गतिविधि नहीं चलाता या पूरी तरह जांचता।", "ಇದು ಪ್ರಾಥಮಿಕ ದಾಖಲೆ ಪರಿಶೀಲನೆ ಮಾತ್ರ. ಒಳಸೇರಿಸಿದ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು, ಲಗತ್ತುಗಳು, ಎಕ್ಸ್‌ಪ್ಲಾಯ್ಟ್‌ಗಳು ಅಥವಾ ಇತರ ಹಾನಿಕಾರಕ PDF ವರ್ತನೆಯನ್ನು ಈ ಸಾಧನ ಚಲಾಯಿಸುವುದಿಲ್ಲ ಅಥವಾ ಸಂಪೂರ್ಣವಾಗಿ ವಿಶ್ಲೇಷಿಸುವುದಿಲ್ಲ."],
        ["Your selected PDF is inspected locally in this browser. Do not upload confidential documents to untrusted websites.", "चुनी गई PDF इसी ब्राउज़र में जांची जाती है। गोपनीय दस्तावेज़ अविश्वसनीय वेबसाइटों पर अपलोड न करें।", "ಆಯ್ಕೆ ಮಾಡಿದ PDF ಅನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ. ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ನಂಬಿಕೆಯಾಗದ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ."],
        ["Inspect suspicious Android applications before installing them.", "संदिग्ध Android ऐप इंस्टॉल करने से पहले जांचें।", "ಅನುಮಾನಾಸ್ಪದ Android ಆ್ಯಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ."],
        ["Upload an APK to inspect its package structure and identify preliminary warning indicators.", "पैकेज संरचना और शुरुआती चेतावनी संकेत देखने के लिए APK अपलोड करें।", "ಪ್ಯಾಕೇಜ್ ರಚನೆ ಮತ್ತು ಪ್ರಾಥಮಿಕ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು APK ಅಪ್‌ಲೋಡ್ ಮಾಡಿ."],
        ["Preliminary static package inspection only. This browser prototype does not decode binary Android manifests or perform complete malware detection.", "यह केवल प्रारंभिक स्थिर पैकेज जांच है। यह ब्राउज़र नमूना बाइनरी Android मैनिफ़ेस्ट नहीं पढ़ता और पूर्ण मैलवेयर जांच नहीं करता।", "ಇದು ಪ್ರಾಥಮಿಕ ಸ್ಥಿರ ಪ್ಯಾಕೇಜ್ ಪರಿಶೀಲನೆ ಮಾತ್ರ. ಈ ಬ್ರೌಸರ್ ಮಾದರಿ ಬೈನರಿ Android ಮ್ಯಾನಿಫೆಸ್ಟ್‌ಗಳನ್ನು ಡಿಕೋಡ್ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಸಂಪೂರ್ಣ ಮಾಲ್‌ವೇರ್ ಪತ್ತೆ ಮಾಡುವುದಿಲ್ಲ."],
        ["Never install an unknown APK just because it looks like an official banking or customer-support application.", "केवल बैंक या ग्राहक सहायता ऐप जैसा दिखने के कारण अज्ञात APK इंस्टॉल न करें।", "ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಗ್ರಾಹಕ ಸಹಾಯ ಆ್ಯಪ್‌ನಂತೆ ಕಾಣುತ್ತದೆ ಎಂಬ ಕಾರಣಕ್ಕೆ ಅಪರಿಚಿತ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ."],
        ["Published:", "प्रकाशित:", "ಪ್ರಕಟಣೆ:"],
        ["Source:", "स्रोत:", "ಮೂಲ:"],
        ["Reported financial losses:", "रिपोर्ट किया गया वित्तीय नुकसान:", "ವರದಿಯಾದ ಹಣಕಾಸಿನ ನಷ್ಟ:"],
        [". These are published annual figures, not live daily counts.", "। ये प्रकाशित वार्षिक आँकड़े हैं, रोज़ के लाइव आँकड़े नहीं।", ". ಇವು ಪ್ರಕಟಿತ ವಾರ್ಷಿಕ ಅಂಕಿಅಂಶಗಳು, ನೈಜ-ಸಮಯದ ದೈನಂದಿನ ಸಂಖ್ಯೆ ಅಲ್ಲ."],
        ["crore", "करोड़", "ಕೋಟಿ"],
        ["The selected language voice is not available in this browser. The answer is shown as text.", "इस ब्राउज़र में चुनी गई भाषा की आवाज़ उपलब्ध नहीं है। जवाब पाठ के रूप में दिखाया गया है।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ."],
        ["Please enter a valid website URL.", "कृपया सही वेबसाइट URL दर्ज करें।", "ದಯವಿಟ್ಟು ಮಾನ್ಯ ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ."],
        ["Only PDF files are allowed.", "केवल PDF फ़ाइलें स्वीकार हैं।", "PDF ಫೈಲ್‌ಗಳಿಗೆ ಮಾತ್ರ ಅನುಮತಿಯಿದೆ."],
        ["Only APK files are supported.", "केवल APK फ़ाइलें समर्थित हैं।", "APK ಫೈಲ್‌ಗಳಿಗೆ ಮಾತ್ರ ಬೆಂಬಲವಿದೆ."],
        ["Analyzing PDF...", "PDF का विश्लेषण हो रहा है...", "PDF ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Analysing PDF...", "PDF का विश्लेषण हो रहा है...", "PDF ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Inspecting APK...", "APK की जांच हो रही है...", "APK ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Unable to Analyse PDF", "PDF का विश्लेषण नहीं हो सका", "PDF ವಿಶ್ಲೇಷಿಸಲಾಗಲಿಲ್ಲ"],
        ["No APK selected", "कोई APK नहीं चुना गया", "ಯಾವುದೇ APK ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ"],
        ["No file selected", "कोई फ़ाइल नहीं चुनी गई", "ಯಾವುದೇ ಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ"],
        ["Invalid file or file larger than 10 MB.", "फ़ाइल अमान्य है या 10 MB से बड़ी है।", "ಫೈಲ್ ಅಮಾನ್ಯವಾಗಿದೆ ಅಥವಾ 10 MB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ."],
        ["Invalid APK or file larger than 50 MB.", "APK अमान्य है या फ़ाइल 50 MB से बड़ी है।", "APK ಅಮಾನ್ಯವಾಗಿದೆ ಅಥವಾ ಫೈಲ್ 50 MB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ."],
        ["PDF.js could not load. Check your internet connection.", "PDF.js लोड नहीं हो सका। इंटरनेट कनेक्शन जांचें।", "PDF.js ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ."],
        ["JSZip could not load. Check your internet connection.", "JSZip लोड नहीं हो सका। इंटरनेट कनेक्शन जांचें।", "JSZip ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ."],
        ["The URL contains an @ symbol, which can obscure the intended destination.", "URL में @ चिह्न है, जो असली गंतव्य छिपा सकता है।", "URLನಲ್ಲಿ @ ಚಿಹ್ನೆಯಿದೆ; ಅದು ಉದ್ದೇಶಿತ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಮರೆಮಾಡಬಹುದು."],
        ["The document requests account or KYC verification.", "दस्तावेज़ खाता या KYC सत्यापन मांगता है।", "ದಾಖಲೆಯು ಖಾತೆ ಅಥವಾ KYC ಪರಿಶೀಲನೆ ಕೇಳುತ್ತದೆ."],
        ["The document contains account suspension or blocking claims.", "दस्तावेज़ में खाता बंद या रोकने का दावा है।", "ದಾಖಲೆಯಲ್ಲಿ ಖಾತೆ ಅಮಾನತು ಅಥವಾ ನಿರ್ಬಂಧದ ಹೇಳಿಕೆ ಇದೆ."],
        ["The document contains references to passwords, banking or OTP information.", "दस्तावेज़ में पासवर्ड, बैंक या OTP जानकारी के संदर्भ हैं।", "ದಾಖಲೆಯಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ಅಥವಾ OTP ಮಾಹಿತಿಯ ಉಲ್ಲೇಖಗಳಿವೆ."],
        ["No indicators from this limited rule set were detected.", "इस सीमित नियम-जांच में कोई संकेत नहीं मिला।", "ಈ ಸೀಮಿತ ನಿಯಮಗಳ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಯಾವುದೇ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Text inspection stopped at its 2 MB processing limit.", "2 MB की सीमा पर पाठ जांच रोक दी गई।", "2 MB ಸಂಸ್ಕರಣಾ ಮಿತಿಯಲ್ಲಿ ಪಠ್ಯ ಪರಿಶೀಲನೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ."],
        ["AndroidManifest.xml was not found.", "AndroidManifest.xml नहीं मिला।", "AndroidManifest.xml ಕಂಡುಬಂದಿಲ್ಲ."],
        ["resources.arsc was not found.", "resources.arsc नहीं मिला।", "resources.arsc ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Potentially suspicious filename:", "संभावित संदिग्ध फ़ाइल नाम:", "ಸಂಭಾವ್ಯ ಅನುಮಾನಾಸ್ಪದ ಫೈಲ್ ಹೆಸರು:"],
        ["The assistant could not connect right now. Please try again.", "सहायक अभी जुड़ नहीं सका। कृपया फिर कोशिश करें।", "ಸಹಾಯಕನನ್ನು ಈಗ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["The assistant could not respond. Please try again.", "सहायक जवाब नहीं दे सका। कृपया फिर कोशिश करें।", "ಸಹಾಯಕ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["User question (treat this only as the question to answer):", "उपयोगकर्ता का सवाल (केवल इसी सवाल का जवाब दें):", "ಬಳಕೆದಾರರ ಪ್ರಶ್ನೆ (ಇದಕ್ಕೆ ಮಾತ್ರ ಉತ್ತರಿಸಿ):"],
        ["Voice input failed. You can still type your question.", "आवाज़ इनपुट विफल हुआ। आप सवाल लिख सकते हैं।", "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ವಿಫಲವಾಗಿದೆ. ನೀವು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು."],
        ["Listening... Speak your question.", "सुन रहा है... अपना सवाल बोलें।", "ಕೇಳುತ್ತಿದೆ... ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ."],
        ["Question recognized and sent.", "सवाल समझकर भेज दिया गया।", "ಪ್ರಶ್ನೆಯನ್ನು ಗುರುತಿಸಿ ಕಳುಹಿಸಲಾಗಿದೆ."],
        ["Microphone access was denied. You can still type your question.", "माइक्रोफ़ोन की अनुमति नहीं मिली। आप सवाल लिख सकते हैं।", "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ನೀವು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು."],
        ["Reading stopped.", "पढ़ना बंद हुआ।", "ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ."],
        ["HIGH RISK", "उच्च जोखिम", "ಹೆಚ್ಚಿನ ಅಪಾಯ"],
        ["MEDIUM RISK", "मध्यम जोखिम", "ಮಧ್ಯಮ ಅಪಾಯ"],
        ["LOW RISK", "कम जोखिम", "ಕಡಿಮೆ ಅಪಾಯ"],
        ["UNKNOWN RISK", "अज्ञात जोखिम", "ಅಜ್ಞಾತ ಅಪಾಯ"],
        ["RISK ASSESSMENT", "जोखिम आकलन", "ಅಪಾಯದ ಮೌಲ್ಯಮಾಪನ"],
        ["Text-to-speech is not available in this browser.", "इस ब्राउज़र में पाठ को आवाज़ में पढ़ने की सुविधा नहीं है।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಓದುವ ಸೌಲಭ್ಯವಿಲ್ಲ."],
        ["The browser could not read this text. Please try again.", "ब्राउज़र यह पाठ नहीं पढ़ सका। फिर कोशिश करें।", "ಬ್ರೌಸರ್ ಈ ಪಠ್ಯವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
        ["Reading finished.", "पढ़ना पूरा हुआ।", "ಓದುವುದು ಮುಗಿದಿದೆ."],
        ["Reading paused.", "पढ़ना रोक दिया गया।", "ಓದುವುದನ್ನು ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ."],
        ["Reading resumed.", "पढ़ना फिर शुरू हुआ।", "ಓದುವುದನ್ನು ಮುಂದುವರಿಸಲಾಗಿದೆ."],
        ["Reading stopped.", "पढ़ना बंद हुआ।", "ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ."],
        ["Language changed. Press Listen to start again.", "भाषा बदल गई। फिर से सुनने के लिए सुनें दबाएँ।", "ಭಾಷೆ ಬದಲಾಗಿದೆ. ಮತ್ತೆ ಕೇಳಲು ಕೇಳಿ ಬಟನ್ ಒತ್ತಿ."],
        ["This browser does not have a", "इस ब्राउज़र में चुनी गई भाषा की आवाज़ नहीं है:", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಇಲ್ಲ:"],
        ["voice installed. Install or enable a matching voice in your browser or operating system, then try again.", "आवाज़ इंस्टॉल या सक्षम करें, फिर कोशिश करें।", "ಹೊಂದುವ ಧ್ವನಿಯನ್ನು ಬ್ರೌಸರ್ ಅಥವಾ ಆಪರೇಟಿಂಗ್ ಸಿಸ್ಟಮ್‌ನಲ್ಲಿ ಸಕ್ರಿಯಗೊಳಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],

        ["Loading previous scans...", "पिछले स्कैन लोड हो रहे हैं...", "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..."],
        ["No previous scans found.", "कोई पिछला स्कैन नहीं मिला।", "ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Please paste a URL.", "कृपया URL डालें।", "ದಯವಿಟ್ಟು URL ಅಂಟಿಸಿ."],
        ["Please enter a valid URL.", "कृपया सही URL दर्ज करें।", "ದಯವಿಟ್ಟು ಸರಿಯಾದ URL ನಮೂದಿಸಿ."],
        ["Please select a file.", "कृपया फ़ाइल चुनें।", "ದಯವಿಟ್ಟು ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ."],
        ["Checking the link...", "लिंक की जांच हो रही है...", "ಲಿಂಕ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Analysing URL", "URL का विश्लेषण हो रहा है", "URL ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ"],
        ["Preparing report...", "रिपोर्ट तैयार हो रही है...", "ವರದಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Almost done", "लगभग पूरा हुआ", "ಬಹುತೇಕ ಮುಗಿದಿದೆ"],
        ["Checking the file...", "फ़ाइल की जांच हो रही है...", "ಫೈಲ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."],
        ["Uploading and analysing", "अपलोड और विश्लेषण हो रहा है", "ಅಪ್‌ಲೋಡ್ ಮತ್ತು ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ"],
        ["Scan could not be completed.", "स्कैन पूरा नहीं हो सका।", "ಸ್ಕ್ಯಾನ್ ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ."],
        ["No specific information was returned.", "कोई विशेष जानकारी नहीं मिली।", "ನಿರ್ದಿಷ್ಟ ಮಾಹಿತಿ ದೊರಕಲಿಲ್ಲ."],
        ["No specific findings were returned.", "कोई विशेष निष्कर्ष नहीं मिला।", "ನಿರ್ದಿಷ್ಟ ಅಂಶಗಳು ದೊರಕಲಿಲ್ಲ."],
        ["No additional technical details were collected.", "अतिरिक्त तकनीकी विवरण एकत्र नहीं किए गए।", "ಹೆಚ್ಚುವರಿ ತಾಂತ್ರಿಕ ವಿವರಗಳನ್ನು ಸಂಗ್ರಹಿಸಲಾಗಿಲ್ಲ."],
        ["Verify the item independently before using or sharing it.", "उपयोग या साझा करने से पहले वस्तु की स्वतंत्र रूप से पुष्टि करें।", "ಬಳಸುವ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ವಿಷಯವನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ."],
        ["No links were extracted.", "कोई लिंक नहीं निकाला गया।", "ಯಾವುದೇ ಲಿಂಕ್‌ಗಳನ್ನು ಹೊರತೆಗೆದಿಲ್ಲ."],
        ["No URLs were extracted from inspected text files.", "जांची गई पाठ फ़ाइलों से कोई URL नहीं निकाला गया।", "ಪರಿಶೀಲಿಸಿದ ಪಠ್ಯ ಫೈಲ್‌ಗಳಿಂದ ಯಾವುದೇ URL ಹೊರತೆಗೆದಿಲ್ಲ."],
        ["Please enter a website URL.", "कृपया वेबसाइट URL दर्ज करें।", "ದಯವಿಟ್ಟು ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ."],
        ["Please enter a valid website address.", "कृपया सही वेबसाइट पता दर्ज करें।", "ದಯವಿಟ್ಟು ಸರಿಯಾದ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ ನಮೂದಿಸಿ."],
        ["Scanning...", "स्कैन हो रहा है...", "ಸ್ಕ್ಯಾನ್ ನಡೆಯುತ್ತಿದೆ..."],
        ["Analysing website URL. Please wait...", "वेबसाइट URL का विश्लेषण हो रहा है। प्रतीक्षा करें...", "ವೆಬ್‌ಸೈಟ್ URL ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ..."],
        ["Scan completed. Opening report...", "स्कैन पूरा हुआ। रिपोर्ट खुल रही है...", "ಸ್ಕ್ಯಾನ್ ಪೂರ್ಣಗೊಂಡಿದೆ. ವರದಿ ತೆರೆಯುತ್ತಿದೆ..."],
        ["Scan completed.", "स्कैन पूरा हुआ।", "ಸ್ಕ್ಯಾನ್ ಪೂರ್ಣಗೊಂಡಿದೆ."],
        ["Unable to scan:", "स्कैन नहीं हो सका:", "ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ:"],
        ["Voice reading is not supported in this browser.", "इस ब्राउज़र में आवाज़ से पढ़ना समर्थित नहीं है।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ."],
        ["Please select a PDF file.", "कृपया PDF फ़ाइल चुनें।", "ದಯವಿಟ್ಟು PDF ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ."],
        ["PDF files must be 10 MB or smaller.", "PDF फ़ाइल 10 MB या उससे छोटी होनी चाहिए।", "PDF ಫೈಲ್ 10 MB ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು."],
        ["PDF scan failed.", "PDF स्कैन विफल हुआ।", "PDF ಸ್ಕ್ಯಾನ್ ವಿಫಲವಾಗಿದೆ."],
        ["Please select an APK file.", "कृपया APK फ़ाइल चुनें।", "ದಯವಿಟ್ಟು APK ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ."],
        ["APK files must be 100 MB or smaller.", "APK फ़ाइल 100 MB या उससे छोटी होनी चाहिए।", "APK ಫೈಲ್ 100 MB ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು."],
        ["APK scan failed.", "APK स्कैन विफल हुआ।", "APK ಸ್ಕ್ಯಾನ್ ವಿಫಲವಾಗಿದೆ."],
        ["Report unavailable.", "रिपोर्ट उपलब्ध नहीं है।", "ವರದಿ ಲಭ್ಯವಿಲ್ಲ."],
        ["No saved report is available for this browser session.", "इस ब्राउज़र सत्र के लिए कोई सहेजी हुई रिपोर्ट उपलब्ध नहीं है।", "ಈ ಬ್ರೌಸರ್ ಸೆಷನ್‌ಗೆ ಉಳಿಸಿದ ವರದಿ ಲಭ್ಯವಿಲ್ಲ."],
        ["Delete this scan history?", "क्या यह स्कैन इतिहास हटाएँ?", "ಈ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸವನ್ನು ಅಳಿಸಬೇಕೇ?"],
        ["Could not delete scan history.", "स्कैन इतिहास नहीं हटाया जा सका।", "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಅಳಿಸಲಾಗಲಿಲ್ಲ."],
        ["Scan history deleted.", "स्कैन इतिहास हटा दिया गया।", "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಅಳಿಸಲಾಗಿದೆ."],
        ["Analysis completed.", "विश्लेषण पूरा हुआ।", "ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ."],
        ["Security report completed.", "सुरक्षा रिपोर्ट पूरी हुई।", "ಭದ್ರತಾ ವರದಿ ಪೂರ್ಣಗೊಂಡಿದೆ."],
        ["Automated analysis cannot guarantee that this item is safe.", "स्वचालित विश्लेषण इस वस्तु के सुरक्षित होने की गारंटी नहीं देता।", "ಸ್ವಯಂಚಾಲಿತ ವಿಶ್ಲೇಷಣೆ ಈ ವಿಷಯ ಸುರಕ್ಷಿತವೆಂದು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ."],
        ["No common warning indicators were detected.", "कोई सामान्य चेतावनी संकेत नहीं मिला।", "ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Multiple warning indicators detected.", "कई चेतावनी संकेत मिले।", "ಹಲವು ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿವೆ."],
        ["Some warning indicators detected.", "कुछ चेतावनी संकेत मिले।", "ಕೆಲವು ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿವೆ."],
        ["No warning indicators from this limited inspection were detected.", "इस सीमित जांच में कोई चेतावनी संकेत नहीं मिला।", "ಈ ಸೀಮಿತ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಯಾವುದೇ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Potential warning indicator:", "संभावित चेतावनी संकेत:", "ಸಂಭಾವ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆ:"],
        ["The website does not use HTTPS encryption.", "वेबसाइट HTTPS एन्क्रिप्शन का उपयोग नहीं करती।", "ವೆಬ್‌ಸೈಟ್ HTTPS ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಬಳಸುವುದಿಲ್ಲ."],
        ["The website uses an IP address instead of a domain name.", "वेबसाइट डोमेन नाम के बजाय IP पता इस्तेमाल करती है।", "ವೆಬ್‌ಸೈಟ್ ಡೊಮೇನ್ ಹೆಸರಿನ ಬದಲು IP ವಿಳಾಸ ಬಳಸುತ್ತದೆ."],
        ["The domain contains internationalized characters encoded using Punycode.", "डोमेन में Punycode से लिखे अंतरराष्ट्रीय अक्षर हैं।", "ಡೊಮೇನ್‌ನಲ್ಲಿ Punycode ಮೂಲಕ ಎನ್‌ಕೋಡ್ ಮಾಡಿದ ಅಂತರರಾಷ್ಟ್ರೀಯ ಅಕ್ಷರಗಳಿವೆ."],
        ["The URL contains an @ symbol, which can obscure the intended destination.", "URL में @ चिह्न है, जो असली गंतव्य छिपा सकता है।", "URLನಲ್ಲಿ @ ಚಿಹ್ನೆಯಿದೆ; ಅದು ಉದ್ದೇಶಿತ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಮರೆಮಾಡಬಹುದು."],
        ["The URL is unusually long.", "URL असामान्य रूप से लंबा है।", "URL ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾಗಿದೆ."],
        ["The domain contains an unusually high number of subdomains.", "डोमेन में असामान्य रूप से कई सबडोमेन हैं।", "ಡೊಮೇನ್‌ನಲ್ಲಿ ಅಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚಿನ ಉಪಡೊಮೇನ್‌ಗಳಿವೆ."],
        ["The URL uses a link-shortening service that hides the final destination.", "URL लिंक छोटा करने वाली सेवा इस्तेमाल करता है, जो अंतिम पता छिपाती है।", "URL ಅಂತಿಮ ವಿಳಾಸವನ್ನು ಮರೆಮಾಡುವ ಲಿಂಕ್-ಸಂಕ್ಷಿಪ್ತ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ."],
        ["Multiple Warning Indicators", "कई चेतावनी संकेत", "ಹಲವು ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು"],
        ["Potential Warning Signs", "संभावित चेतावनी संकेत", "ಸಂಭಾವ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು"],
        ["No Basic Warning Indicators Found", "कोई बुनियादी चेतावनी संकेत नहीं मिला", "ಮೂಲಭೂತ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ"],
        ["Several suspicious characteristics were found. Avoid opening this link until it is independently verified.", "कई संदिग्ध बातें मिलीं। स्वतंत्र रूप से जांच होने तक यह लिंक न खोलें।", "ಹಲವು ಅನುಮಾನಾಸ್ಪದ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿವೆ. ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸುವವರೆಗೆ ಈ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ."],
        ["Some characteristics need further investigation.", "कुछ बातों की और जांच ज़रूरी है।", "ಕೆಲವು ಲಕ್ಷಣಗಳಿಗೆ ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ."],
        ["This preliminary check did not identify the indicators tested. This does not mean the website is safe.", "इस प्रारंभिक जांच में जांचे गए संकेत नहीं मिले। इसका मतलब वेबसाइट सुरक्षित है, ऐसा नहीं है।", "ಈ ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಿದ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇದರಿಂದ ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷಿತವೆಂದರ್ಥವಲ್ಲ."],
        ["Do not enter passwords, OTPs or banking information. Verify the website through its official app or manually typed official address.", "पासवर्ड, OTP या बैंक जानकारी न डालें। आधिकारिक ऐप या स्वयं टाइप किए गए सही पते से वेबसाइट जांचें।", "ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ. ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ನೀವೇ ಟೈಪ್ ಮಾಡಿದ ಅಧಿಕೃತ ವಿಳಾಸದ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."],
        ["Be careful. Do not share personal or financial information. Verify the link independently.", "सावधान रहें। निजी या वित्तीय जानकारी साझा न करें। लिंक की स्वतंत्र रूप से पुष्टि करें।", "ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ. ವೈಯಕ್ತಿಕ ಅಥವಾ ಹಣಕಾಸಿನ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಲಿಂಕ್ ಅನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ."],
        ["Check the domain independently. Never share OTPs, passwords or banking details with an unverified website.", "डोमेन की स्वतंत्र रूप से जांच करें। अपुष्ट वेबसाइट पर OTP, पासवर्ड या बैंक विवरण साझा न करें।", "ಡೊಮೇನ್ ಅನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಪರಿಶೀಲಿಸದ ವೆಬ್‌ಸೈಟ್‌ಗೆ OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
        ["The document contains characteristics that need further investigation.", "दस्तावेज़ में ऐसी बातें हैं जिनकी और जांच ज़रूरी है।", "ದಾಖಲೆಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವ ಲಕ್ಷಣಗಳಿವೆ."],
        ["Avoid clicking embedded links or sharing personal information. Verify the sender through an independent channel.", "दस्तावेज़ के लिंक न खोलें और निजी जानकारी साझा न करें। दूसरे भरोसेमंद तरीके से भेजने वाले की पुष्टि करें।", "ದಾಖಲೆಯೊಳಗಿನ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಬೇರೆ ಸ್ವತಂತ್ರ ಮಾರ್ಗದ ಮೂಲಕ ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ."],
        ["This preliminary inspection did not identify the tested warning indicators. The PDF is not certified safe.", "इस प्रारंभिक जांच में चेतावनी संकेत नहीं मिले। इससे PDF सुरक्षित प्रमाणित नहीं होता।", "ಈ ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇದರಿಂದ PDF ಸುರಕ್ಷಿತವೆಂದು ಪ್ರಮಾಣೀಕರಿಸಲಾಗುವುದಿಲ್ಲ."],
        ["Only open documents from trusted sources. This inspection cannot detect every malicious PDF.", "केवल विश्वसनीय स्रोतों के दस्तावेज़ खोलें। यह जांच हर हानिकारक PDF नहीं पहचान सकती।", "ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲಗಳಿಂದ ಬಂದ ದಾಖಲೆಗಳನ್ನಷ್ಟೇ ತೆರೆಯಿರಿ. ಈ ಪರಿಶೀಲನೆ ಪ್ರತಿಯೊಂದು ಹಾನಿಕಾರಕ PDF ಅನ್ನು ಪತ್ತೆಹಚ್ಚಲಾರದು."],
        ["The document may be damaged, encrypted or unsupported.", "दस्तावेज़ क्षतिग्रस्त, एन्क्रिप्टेड या असमर्थित हो सकता है।", "ದಾಖಲೆ ಹಾನಿಗೊಂಡಿರಬಹುದು, ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿರಬಹುದು ಅಥವಾ ಬೆಂಬಲಿತವಾಗಿರದಿರಬಹುದು."],
        ["Try another PDF file from a trusted source.", "विश्वसनीय स्रोत से दूसरी PDF फ़ाइल आज़माएँ।", "ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲದಿಂದ ಮತ್ತೊಂದು PDF ಫೈಲ್ ಪ್ರಯತ್ನಿಸಿ."],
        ["Package Structure Needs Investigation", "पैकेज संरचना की जांच ज़रूरी है", "ಪ್ಯಾಕೇಜ್ ರಚನೆಗೆ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ"],
        ["Preliminary Inspection Completed", "प्रारंभिक जांच पूरी हुई", "ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ"],
        ["The inspection found package characteristics that require further analysis.", "जांच में पैकेज की ऐसी बातें मिलीं जिनका और विश्लेषण ज़रूरी है।", "ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ ಹೆಚ್ಚಿನ ವಿಶ್ಲೇಷಣೆ ಅಗತ್ಯವಿರುವ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿವೆ."],
        ["The package was inspected, but this result does not establish that the APK is safe.", "पैकेज की जांच हुई, लेकिन इससे APK सुरक्षित साबित नहीं होता।", "ಪ್ಯಾಕೇಜ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ, ಆದರೆ ಈ ಫಲಿತಾಂಶ APK ಸುರಕ್ಷಿತವೆಂದು ಸ್ಥಾಪಿಸುವುದಿಲ್ಲ."],
        ["Do not install an APK received through an unexpected WhatsApp, SMS or Telegram message. Verify the application through its official developer and trusted app store. A full permission and malware analysis requires deeper inspection.", "अनचाहे WhatsApp, SMS या Telegram संदेश से मिला APK इंस्टॉल न करें। ऐप को आधिकारिक निर्माता और विश्वसनीय ऐप स्टोर से जांचें। पूरी अनुमति और मैलवेयर जांच के लिए गहन विश्लेषण ज़रूरी है।", "ಅನಿರೀಕ್ಷಿತ WhatsApp, SMS ಅಥವಾ Telegram ಸಂದೇಶದಿಂದ ಬಂದ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ. ಅಧಿಕೃತ ಡೆವಲಪರ್ ಮತ್ತು ನಂಬಿಕಸ್ತ ಆ್ಯಪ್ ಸ್ಟೋರ್ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ. ಸಂಪೂರ್ಣ ಅನುಮತಿ ಮತ್ತು ಮಾಲ್‌ವೇರ್ ವಿಶ್ಲೇಷಣೆಗೆ ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಅಗತ್ಯ."],
        ["The file may be damaged, unsupported or not a valid ZIP-based APK.", "फ़ाइल क्षतिग्रस्त, असमर्थित या सही ZIP-आधारित APK नहीं हो सकती।", "ಫೈಲ್ ಹಾನಿಗೊಂಡಿರಬಹುದು, ಬೆಂಬಲಿತವಾಗಿರದಿರಬಹುದು ಅಥವಾ ಮಾನ್ಯ ZIP ಆಧಾರಿತ APK ಆಗಿರದಿರಬಹುದು."],
        ["Only test with APK files from trusted sources. Do not install the file.", "केवल विश्वसनीय स्रोत के APK से जांच करें। फ़ाइल इंस्टॉल न करें।", "ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲದ APK ಫೈಲ್‌ಗಳನ್ನಷ್ಟೇ ಪರೀಕ್ಷಿಸಿ. ಫೈಲ್ ಅನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ."],
        ["The application can both read and send SMS messages.", "ऐप SMS पढ़ और भेज सकता है।", "ಆ್ಯಪ್ SMS ಓದಬಹುದು ಮತ್ತು ಕಳುಹಿಸಬಹುದು."],
        ["Can send SMS messages.", "SMS संदेश भेज सकता है।", "SMS ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಬಹುದು."],
        ["Can read SMS messages.", "SMS संदेश पढ़ सकता है।", "SMS ಸಂದೇಶಗಳನ್ನು ಓದಬಹುದು."],
        ["Can receive SMS messages.", "SMS संदेश प्राप्त कर सकता है।", "SMS ಸಂದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸಬಹುದು."],
        ["Can read call history.", "कॉल इतिहास पढ़ सकता है।", "ಕರೆ ಇತಿಹಾಸವನ್ನು ಓದಬಹುದು."],
        ["Can modify call history.", "कॉल इतिहास बदल सकता है।", "ಕರೆ ಇತಿಹಾಸವನ್ನು ಬದಲಾಯಿಸಬಹುದು."],
        ["Can record audio.", "ऑडियो रिकॉर्ड कर सकता है।", "ಆಡಿಯೊ ದಾಖಲಿಸಬಹುದು."],
        ["Can access the camera.", "कैमरा इस्तेमाल कर सकता है।", "ಕ್ಯಾಮೆರಾವನ್ನು ಪ್ರವೇಶಿಸಬಹುದು."],
        ["Can read contacts.", "संपर्क पढ़ सकता है।", "ಸಂಪರ್ಕಗಳನ್ನು ಓದಬಹುದು."],
        ["Can request installation of other applications.", "अन्य ऐप इंस्टॉल करने का अनुरोध कर सकता है।", "ಇತರ ಅಪ್ಲಿಕೇಶನ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ವಿನಂತಿಸಬಹುದು."],
        ["Can display windows over other applications.", "अन्य ऐप के ऊपर विंडो दिखा सकता है।", "ಇತರ ಅಪ್ಲಿಕೇಶನ್‌ಗಳ ಮೇಲೆ ವಿಂಡೋಗಳನ್ನು ತೋರಿಸಬಹುದು."],
        ["Can access precise location.", "सटीक स्थान तक पहुँच सकता है।", "ನಿಖರ ಸ್ಥಳವನ್ನು ಪ್ರವೇಶಿಸಬಹುದು."],
        ["Can access phone state information.", "फ़ोन की स्थिति की जानकारी पा सकता है।", "ಫೋನ್ ಸ್ಥಿತಿಯ ಮಾಹಿತಿಯನ್ನು ಪ್ರವೇಶಿಸಬಹುದು."],
        ["The application requests both microphone and precise location access.", "ऐप माइक्रोफ़ोन और सटीक स्थान दोनों की अनुमति मांगता है।", "ಆ್ಯಪ್ ಮೈಕ್ರೊಫೋನ್ ಮತ್ತು ನಿಖರ ಸ್ಥಳ ಎರಡಕ್ಕೂ ಪ್ರವೇಶ ಕೇಳುತ್ತದೆ."],
        ["The application requests overlay and package installation permissions.", "ऐप ओवरले और पैकेज इंस्टॉल करने की अनुमति मांगता है।", "ಆ್ಯಪ್ ಓವರ್‌ಲೇ ಮತ್ತು ಪ್ಯಾಕೇಜ್ ಇನ್‌ಸ್ಟಾಲ್ ಅನುಮತಿಗಳನ್ನು ಕೇಳುತ್ತದೆ."],
        ["Potentially concerning permission indicators were detected.", "संभावित रूप से चिंताजनक अनुमति संकेत मिले।", "ಸಂಭಾವ್ಯ ಆತಂಕಕಾರಿ ಅನುಮತಿ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿವೆ."],
        ["No configured permission warning indicators were detected.", "तय किए गए अनुमति चेतावनी संकेत नहीं मिले।", "ನಿಗದಿಪಡಿಸಿದ ಅನುಮತಿ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["No indicators from this limited rule set were detected.", "इस सीमित नियम-जांच में कोई संकेत नहीं मिला।", "ಈ ಸೀಮಿತ ನಿಯಮಗಳ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಯಾವುದೇ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["The URL uses HTTPS.", "URL HTTPS का उपयोग करता है।", "URL HTTPS ಬಳಸುತ್ತದೆ."],
        ["The URL does not use HTTPS.", "URL HTTPS का उपयोग नहीं करता।", "URL HTTPS ಬಳಸುವುದಿಲ್ಲ."],
        ["Redirect detected. CyberSafe did not follow or inspect the destination.", "रीडायरेक्ट मिला। CyberSafe ने गंतव्य का पीछा करके जांच नहीं की।", "ಮರುನಿರ್ದೇಶನ ಕಂಡುಬಂದಿದೆ. CyberSafe ಗಮ್ಯಸ್ಥಾನವನ್ನು ಅನುಸರಿಸಿ ಪರಿಶೀಲಿಸಿಲ್ಲ."],
        ["No redirect response was observed; redirects were not followed.", "रीडायरेक्ट प्रतिक्रिया नहीं मिली; रीडायरेक्ट का पीछा नहीं किया गया।", "ಮರುನಿರ್ದೇಶನ ಪ್ರತಿಕ್ರಿಯೆ ಕಂಡುಬಂದಿಲ್ಲ; ಮರುನಿರ್ದೇಶನಗಳನ್ನು ಅನುಸರಿಸಲಾಗಿಲ್ಲ."],
        ["Redirect status was not checked because the website could not be reached.", "वेबसाइट तक पहुँच न होने के कारण रीडायरेक्ट स्थिति नहीं जांची गई।", "ವೆಬ್‌ಸೈಟ್ ತಲುಪಲಾಗದ ಕಾರಣ ಮರುನಿರ್ದೇಶನ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ."],
        ["Available", "उपलब्ध", "ಲಭ್ಯವಿದೆ"],
        ["Could not be verified", "पुष्टि नहीं हो सकी", "ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ"],
        ["The website could not be reached during this check.", "इस जांच के दौरान वेबसाइट तक पहुँचा नहीं जा सका।", "ಈ ಪರಿಶೀಲನೆಯ ಸಮಯದಲ್ಲಿ ವೆಬ್‌ಸೈಟ್ ತಲುಪಲಾಗಲಿಲ್ಲ."],
        ["Avoid opening the website or entering personal information.", "वेबसाइट न खोलें और निजी जानकारी न डालें।", "ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಬೇಡಿ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ನಮೂದಿಸಬೇಡಿ."],
        ["Verify the domain carefully before sharing sensitive information.", "संवेदनशील जानकारी साझा करने से पहले डोमेन अच्छी तरह जांचें।", "ಸೂಕ್ಷ್ಮ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ಡೊಮೇನ್ ಅನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ."],
        ["No common warning indicators were detected. This does not guarantee safety.", "कोई सामान्य चेतावनी संकेत नहीं मिला। इससे सुरक्षा की गारंटी नहीं मिलती।", "ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇದರಿಂದ ಸುರಕ್ಷತೆ ಖಚಿತವಾಗುವುದಿಲ್ಲ."],
        ["The URL uses a link-shortening service.", "URL लिंक छोटा करने वाली सेवा का उपयोग करता है।", "URL ಲಿಂಕ್ ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸುವ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ."],
        ["An extracted link does not use HTTPS:", "निकाला गया लिंक HTTPS का उपयोग नहीं करता:", "ಹೊರತೆಗೆದ ಲಿಂಕ್ HTTPS ಬಳಸುವುದಿಲ್ಲ:"],
        ["An extracted link uses Punycode:", "निकाला गया लिंक Punycode उपयोग करता है:", "ಹೊರತೆಗೆದ ಲಿಂಕ್ Punycode ಬಳಸುತ್ತದೆ:"],
        ["The document contains references to passwords, banking or OTP information.", "दस्तावेज़ में पासवर्ड, बैंक या OTP जानकारी के संदर्भ हैं।", "ದಾಖಲೆಯಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ಅಥವಾ OTP ಮಾಹಿತಿಯ ಉಲ್ಲೇಖಗಳಿವೆ."],
        ["Urgency-related language was found.", "जल्दी करने का दबाव डालने वाली भाषा मिली।", "ತುರ್ತು ಕ್ರಮಕ್ಕೆ ಒತ್ತಾಯಿಸುವ ಭಾಷೆ ಕಂಡುಬಂದಿದೆ."],
        ["The document contains account suspension or blocking claims.", "दस्तावेज़ में खाता बंद या रोकने का दावा है।", "ದಾಖಲೆಯಲ್ಲಿ ಖಾತೆ ಅಮಾನತು ಅಥವಾ ನಿರ್ಬಂಧದ ಹೇಳಿಕೆ ಇದೆ."],
        ["The document requests account or KYC verification.", "दस्तावेज़ खाता या KYC सत्यापन मांगता है।", "ದಾಖಲೆಯು ಖಾತೆ ಅಥವಾ KYC ಪರಿಶೀಲನೆ ಕೇಳುತ್ತದೆ."],
        ["Prize or reward-related language was found.", "इनाम या पुरस्कार से जुड़ी भाषा मिली।", "ಬಹುಮಾನ ಅಥವಾ ಪುರಸ್ಕಾರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಭಾಷೆ ಕಂಡುಬಂದಿದೆ."],
        ["An extracted link could not be validated.", "निकाले गए लिंक की पुष्टि नहीं हो सकी।", "ಹೊರತೆಗೆದ ಲಿಂಕ್ ಅನ್ನು ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ."],
        ["No indicators from this limited inspection were detected.", "इस सीमित जांच में कोई संकेत नहीं मिला।", "ಈ ಸೀಮಿತ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಯಾವುದೇ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ."],
        ["The document contains characteristics that need further investigation.", "दस्तावेज़ में ऐसी बातें हैं जिनकी और जांच ज़रूरी है।", "ದಾಖಲೆಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವ ಲಕ್ಷಣಗಳಿವೆ."],
        ["The APK could not be inspected. It may be damaged or unsupported.", "APK की जांच नहीं हो सकी। यह क्षतिग्रस्त या असमर्थित हो सकता है।", "APK ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ. ಅದು ಹಾನಿಗೊಂಡಿರಬಹುದು ಅಥವಾ ಬೆಂಬಲಿತವಾಗಿರದಿರಬಹುದು."],
        ["The PDF could not be inspected. It may be damaged or unsupported.", "PDF की जांच नहीं हो सकी। यह क्षतिग्रस्त या असमर्थित हो सकता है।", "PDF ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ. ಅದು ಹಾನಿಗೊಂಡಿರಬಹುದು ಅಥವಾ ಬೆಂಬಲಿತವಾಗಿರದಿರಬಹುದು."],
        ["Suspicious Indicators Found", "संदिग्ध संकेत मिले", "ಅನುಮಾನಾಸ್ಪದ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿವೆ"],
        ["Unable to Analyse PDF", "PDF का विश्लेषण नहीं हो सका", "PDF ವಿಶ್ಲೇಷಿಸಲಾಗಲಿಲ್ಲ"],
        ["Unable to Inspect APK", "APK की जांच नहीं हो सकी", "APK ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ"],
        ["Potentially sensitive words found:", "संभावित संवेदनशील शब्द मिले:", "ಸಂಭಾವ್ಯ ಸೂಕ್ಷ್ಮ ಪದಗಳು ಕಂಡುಬಂದಿವೆ:"],
        ["An extracted link uses Punycode:", "निकाला गया लिंक Punycode उपयोग करता है:", "ಹೊರತೆಗೆದ ಲಿಂಕ್ Punycode ಬಳಸುತ್ತದೆ:"],
        ["Filename:", "फ़ाइल का नाम:", "ಫೈಲ್ ಹೆಸರು:"],
        ["File size:", "फ़ाइल का आकार:", "ಫೈಲ್ ಗಾತ್ರ:"],
        ["Package entries:", "पैकेज प्रविष्टियाँ:", "ಪ್ಯಾಕೇಜ್ ನಮೂದುಗಳು:"],
        ["Manifest present:", "मैनिफ़ेस्ट मौजूद:", "ಮ್ಯಾನಿಫೆಸ್ಟ್ ಇದೆ:"],
        ["DEX file present:", "DEX फ़ाइल मौजूद:", "DEX ಫೈಲ್ ಇದೆ:"],
        ["Resource table present:", "रिसोर्स तालिका मौजूद:", "ಸಂಪನ್ಮೂಲ ಕೋಷ್ಟಕ ಇದೆ:"],
        ["Readable files inspected:", "पढ़ने योग्य फ़ाइलों की जांच:", "ಓದಬಹುದಾದ ಫೈಲ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ:"],
        ["Yes", "हाँ", "ಹೌದು"],
        ["No", "नहीं", "ಇಲ್ಲ"],
        ["Invalid URL", "अमान्य URL", "ಅಮಾನ್ಯ URL"],
        ["Check the spelling and enter a complete website address.", "वर्तनी जांचें और पूरा वेबसाइट पता दर्ज करें।", "ಅಕ್ಷರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪೂರ್ಣ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ ನಮೂದಿಸಿ."],
        ["Unsupported protocol", "असमर्थित प्रोटोकॉल", "ಬೆಂಬಲಿಸದ ಪ್ರೋಟೋಕಾಲ್"],
        ["Invalid hostname", "अमान्य होस्टनाम", "ಅಮಾನ್ಯ ಹೋಸ್ಟ್ ಹೆಸರು"],
        ["Embedded credentials", "URL में एम्बेड की गई लॉगिन जानकारी", "URLನಲ್ಲಿ ಅಳವಡಿಸಿದ ಲಾಗಿನ್ ವಿವರಗಳು"],
        ["The domain contains an unusually high number of subdomains.", "डोमेन में असामान्य रूप से कई सबडोमेन हैं।", "ಡೊಮೇನ್‌ನಲ್ಲಿ ಅಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚಿನ ಉಪಡೊಮೇನ್‌ಗಳಿವೆ."],
        ["The domain contains many subdomains.", "डोमेन में कई सबडोमेन हैं।", "ಡೊಮೇನ್‌ನಲ್ಲಿ ಹಲವು ಉಪಡೊಮೇನ್‌ಗಳಿವೆ."],
        ["The domain contains Punycode characters.", "डोमेन में Punycode अक्षर हैं।", "ಡೊಮೇನ್‌ನಲ್ಲಿ Punycode ಅಕ್ಷರಗಳಿವೆ."],
        ["The URL contains an @ symbol.", "URL में @ चिह्न है।", "URLನಲ್ಲಿ @ ಚಿಹ್ನೆಯಿದೆ."],
        ["The website uses an IP address instead of a domain.", "वेबसाइट डोमेन के बजाय IP पता इस्तेमाल करती है।", "ವೆಬ್‌ಸೈಟ್ ಡೊಮೇನ್ ಬದಲು IP ವಿಳಾಸ ಬಳಸುತ್ತದೆ."],
        ["The website returned a redirect. Its destination was not followed.", "वेबसाइट ने रीडायरेक्ट किया। उसके गंतव्य का पीछा नहीं किया गया।", "ವೆಬ್‌ಸೈಟ್ ಮರುನಿರ್ದೇಶನ ನೀಡಿದೆ. ಅದರ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಅನುಸರಿಸಲಾಗಿಲ್ಲ."],
        ["A URL is required.", "URL आवश्यक है।", "URL ಅಗತ್ಯವಿದೆ."],
        ["Please enter a valid HTTP or HTTPS URL.", "कृपया सही HTTP या HTTPS URL दर्ज करें।", "ದಯವಿಟ್ಟು ಮಾನ್ಯ HTTP ಅಥವಾ HTTPS URL ನಮೂದಿಸಿ."],
        ["URL is too long.", "URL बहुत लंबा है।", "URL ತುಂಬಾ ಉದ್ದವಾಗಿದೆ."],
        ["The website domain could not be resolved.", "वेबसाइट डोमेन का पता नहीं चल सका।", "ವೆಬ್‌ಸೈಟ್ ಡೊಮೇನ್ ಪರಿಹರಿಸಲಾಗಲಿಲ್ಲ."],
        ["Private or internal addresses are not allowed.", "निजी या आंतरिक पते स्वीकार नहीं हैं।", "ಖಾಸಗಿ ಅಥವಾ ಆಂತರಿಕ ವಿಳಾಸಗಳಿಗೆ ಅನುಮತಿಯಿಲ್ಲ."],
        ["The uploaded file is not a valid PDF.", "अपलोड की गई फ़ाइल सही PDF नहीं है।", "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಫೈಲ್ ಮಾನ್ಯ PDF ಅಲ್ಲ."],
        ["The uploaded PDF is empty.", "अपलोड की गई PDF खाली है।", "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ PDF ಖಾಲಿಯಾಗಿದೆ."],
        ["Only PDF files are allowed.", "केवल PDF फ़ाइलें स्वीकार हैं।", "PDF ಫೈಲ್‌ಗಳಿಗೆ ಮಾತ್ರ ಅನುಮತಿಯಿದೆ."],
        ["The PDF file could not be found.", "PDF फ़ाइल नहीं मिली।", "PDF ಫೈಲ್ ಕಂಡುಬಂದಿಲ್ಲ."],
        ["The PDF contains no pages.", "PDF में कोई पृष्ठ नहीं है।", "PDFನಲ್ಲಿ ಯಾವುದೇ ಪುಟಗಳಿಲ್ಲ."],
        ["Password-protected PDFs are not supported.", "पासवर्ड-सुरक्षित PDF समर्थित नहीं हैं।", "ಪಾಸ್‌ವರ್ಡ್-ರಕ್ಷಿತ PDF ಬೆಂಬಲಿತವಲ್ಲ."],
        ["PDF files with more than 100 pages are not supported.", "100 से अधिक पृष्ठों वाली PDF समर्थित नहीं है।", "100ಕ್ಕಿಂತ ಹೆಚ್ಚು ಪುಟಗಳ PDF ಬೆಂಬಲಿತವಲ್ಲ."],
        ["The uploaded file is not a valid APK archive.", "अपलोड की गई फ़ाइल सही APK संग्रह नहीं है।", "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಫೈಲ್ ಮಾನ್ಯ APK ಸಂಗ್ರಹವಲ್ಲ."],
        ["The APK archive appears to be damaged.", "APK संग्रह क्षतिग्रस्त लगता है।", "APK ಸಂಗ್ರಹ ಹಾನಿಗೊಂಡಂತೆ ಕಾಣುತ್ತದೆ."],
        ["AndroidManifest.xml was not found in the APK.", "APK में AndroidManifest.xml नहीं मिला।", "APKನಲ್ಲಿ AndroidManifest.xml ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Only Android APK files are supported.", "केवल Android APK फ़ाइलें समर्थित हैं।", "Android APK ಫೈಲ್‌ಗಳಿಗೆ ಮಾತ್ರ ಬೆಂಬಲವಿದೆ."],
        ["The uploaded APK file is empty.", "अपलोड की गई APK फ़ाइल खाली है।", "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ APK ಫೈಲ್ ಖಾಲಿಯಾಗಿದೆ."],
        ["No standard DEX bytecode file was found.", "मानक DEX बाइटकोड फ़ाइल नहीं मिली।", "ಪ್ರಮಾಣಿತ DEX ಬೈಟ್‌ಕೋಡ್ ಫೈಲ್ ಕಂಡುಬಂದಿಲ್ಲ."],
        ["The uploaded APK file could not be found.", "अपलोड की गई APK फ़ाइल नहीं मिली।", "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ APK ಫೈಲ್ ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Only APK files are supported.", "केवल APK फ़ाइलें समर्थित हैं।", "APK ಫೈಲ್‌ಗಳಿಗೆ ಮಾತ್ರ ಬೆಂಬಲವಿದೆ."],
        ["An internal scanning error occurred.", "आंतरिक स्कैनिंग त्रुटि हुई।", "ಆಂತರಿಕ ಸ್ಕ್ಯಾನಿಂಗ್ ದೋಷ ಸಂಭವಿಸಿದೆ."],
        ["An internal PDF scanning error occurred.", "आंतरिक PDF स्कैनिंग त्रुटि हुई।", "ಆಂತರಿಕ PDF ಸ್ಕ್ಯಾನಿಂಗ್ ದೋಷ ಸಂಭವಿಸಿದೆ."],
        ["An unexpected APK scanning error occurred.", "अनपेक्षित APK स्कैनिंग त्रुटि हुई।", "ಅನಿರೀಕ್ಷಿತ APK ಸ್ಕ್ಯಾನಿಂಗ್ ದೋಷ ಸಂಭವಿಸಿದೆ."],
        ["Scan history is temporarily unavailable.", "स्कैन इतिहास अस्थायी रूप से उपलब्ध नहीं है।", "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ."],
        ["Scan report was not found.", "स्कैन रिपोर्ट नहीं मिली।", "ಸ್ಕ್ಯಾನ್ ವರದಿ ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Scan history was not found.", "स्कैन इतिहास नहीं मिला।", "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಕಂಡುಬಂದಿಲ್ಲ."],
        ["Invalid scan ID.", "अमान्य स्कैन ID।", "ಅಮಾನ್ಯ ಸ್ಕ್ಯಾನ್ ID."],
        ["No saved report is available for this browser session.", "इस ब्राउज़र सत्र के लिए कोई सहेजी हुई रिपोर्ट उपलब्ध नहीं है।", "ಈ ಬ್ರೌಸರ್ ಸೆಷನ್‌ಗೆ ಉಳಿಸಿದ ವರದಿ ಲಭ್ಯವಿಲ್ಲ."],
        ["Temporary anonymous history is retained for 30 days.", "अस्थायी गुमनाम इतिहास 30 दिनों तक रखा जाता है।", "ತಾತ್ಕಾಲಿಕ ಅನಾಮಧೇಯ ಇತಿಹಾಸವನ್ನು 30 ದಿನಗಳವರೆಗೆ ಉಳಿಸಲಾಗುತ್ತದೆ."],

        ["The microphone is listening. Speak your question.", "माइक्रोफ़ोन सुन रहा है। अपना सवाल बोलें।", "ಮೈಕ್ರೊಫೋನ್ ಕೇಳುತ್ತಿದೆ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ."],
        ["Your browser does not provide a matching voice for this language. The response is available as text.", "आपके ब्राउज़र में इस भाषा की आवाज़ उपलब्ध नहीं है। जवाब पाठ के रूप में उपलब्ध है।", "ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಈ ಭಾಷೆಗೆ ಹೊಂದುವ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರ ಪಠ್ಯವಾಗಿ ಲಭ್ಯವಿದೆ."],
        ["The assistant response is shown as text because no matching voice is installed.", "इस भाषा की आवाज़ उपलब्ध न होने के कारण सहायक का जवाब पाठ में दिखाया गया है।", "ಹೊಂದುವ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ಸಹಾಯಕನ ಉತ್ತರವನ್ನು ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ."],
        ["The selected language voice is not available in this browser. The answer is shown as text.", "इस ब्राउज़र में चुनी गई भाषा की आवाज़ उपलब्ध नहीं है। जवाब पाठ के रूप में दिखाया गया है।", "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ."],
    ];

    const languages = ["en", "hi", "kn"];
    const dictionaries = {en: Object.create(null), hi: Object.create(null), kn: Object.create(null)};
    for (const [english, hindi, kannada] of rows) {
        dictionaries.hi[english] = hindi;
        dictionaries.kn[english] = kannada;
    }

    const languageLabels = {en: "English", hi: "Hindi", kn: "Kannada"};
    const locales = {en: "en-IN", hi: "hi-IN", kn: "kn-IN"};
    const translatedNodes = new WeakMap();
    const translatedAttributes = new WeakMap();
    const storedLanguage = localStorage.getItem("cybersafe-language") || "en";
    let activeLanguage = languages.includes(storedLanguage) ? storedLanguage : "en";
    let observer = null;

    function normalize(value) {
        return value.replace(/\s+/g, " ").trim();
    }

    function preserveWhitespace(original, translated) {
        const leading = original.match(/^\s*/)[0];
        const trailing = original.match(/\s*$/)[0];
        return `${leading}${translated}${trailing}`;
    }

    function translate(value, language = activeLanguage) {
        if (!value || language === "en") return value;
        const key = normalize(value);
        const result = dictionaries[language]?.[key];
        return result === undefined ? value : preserveWhitespace(value, result);
    }

    function translateTextNode(node) {
        const current = node.textContent;
        let record = translatedNodes.get(node);
        if (!record || current !== record.lastOutput) {
            record = {original: current, lastOutput: current};
            translatedNodes.set(node, record);
        }
        const output = translate(record.original);
        if (output !== current) node.textContent = output;
        record.lastOutput = output;
    }

    function translateAttributes(element) {
        const attributes = ["aria-label", "placeholder", "title", "alt"];
        let records = translatedAttributes.get(element);
        if (!records) {
            records = new Map();
            translatedAttributes.set(element, records);
        }
        for (const name of attributes) {
            if (!element.hasAttribute(name)) continue;
            const current = element.getAttribute(name);
            let record = records.get(name);
            if (!record || current !== record.lastOutput) {
                record = {original: current, lastOutput: current};
                records.set(name, record);
            }
            if (element instanceof HTMLMetaElement && element.name === "description") {
                const current = element.content;
                let record = records.get("content");
                if (!record || current !== record.lastOutput) {
                    record = {original: current, lastOutput: current};
                    records.set("content", record);
                }
                const output = translate(record.original);
                if (output !== current) element.content = output;
                record.lastOutput = output;
            }
            const output = translate(record.original);
            if (output !== current) element.setAttribute(name, output);
            record.lastOutput = output;
        }
    }

    function isExcluded(element) {
        return element.closest("script, style, noscript, code, pre, svg, [translate='no'], .notranslate");
    }

    function translateRoot(root) {
        if (!root) return;
        if (root.nodeType === Node.TEXT_NODE) {
            if (root.parentElement && !isExcluded(root.parentElement)) {
                translateTextNode(root);
            }
            return;
        }
        const start = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
        if (start && !isExcluded(start)) translateAttributes(start);

        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT;
                    const parent = node.parentElement;
                    if (!parent || isExcluded(parent)) return NodeFilter.FILTER_REJECT;
                    if (parent.closest("input, textarea, select, option")) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );
        let node;
        while ((node = walker.nextNode())) translateTextNode(node);

        if (root.nodeType === Node.ELEMENT_NODE) {
            root.querySelectorAll("*").forEach(element => {
                if (!isExcluded(element)) translateAttributes(element);
            });
        }
    }

    function setLanguage(language) {
        const normalized = languages.includes(language) ? language : "en";
        activeLanguage = normalized;
        localStorage.setItem("cybersafe-language", normalized);
        document.documentElement.lang = normalized;
        document.querySelectorAll("#languageSelect, #awarenessSpeechLanguage, [data-language-selector]")
            .forEach(selector => {
                if (selector.value !== normalized) selector.value = normalized;
            });
        translateRoot(document.documentElement);
        window.dispatchEvent(new CustomEvent("cybersafe-language-change", {
            detail: {language: normalized, locale: locales[normalized]}
        }));
    }

    function initialize() {
        const saved = localStorage.getItem("cybersafe-language") || "en";
        activeLanguage = languages.includes(saved) ? saved : "en";
        document.querySelectorAll("#languageSelect, #awarenessSpeechLanguage, [data-language-selector]")
            .forEach(selector => {
                selector.value = activeLanguage;
                selector.addEventListener("change", event => setLanguage(event.target.value));
            });
        document.documentElement.lang = activeLanguage;
        translateRoot(document.documentElement);

        if (!observer && document.body) {
            observer = new MutationObserver(records => {
                for (const record of records) {
                    if (record.type === "characterData") {
                        translateTextNode(record.target);
                    } else if (record.type === "attributes") {
                        translateAttributes(record.target);
                    } else {
                        record.addedNodes.forEach(node => translateRoot(node));
                    }
                }
            });
            observer.observe(document.body, {
                childList: true,
                characterData: true,
                attributes: true,
                attributeFilter: ["aria-label", "placeholder", "title", "alt", "content"],
                subtree: true
            });
        }
    }

    window.CyberSafeI18n = {
        getLanguage: () => activeLanguage,
        getLocale: () => locales[activeLanguage],
        getLanguageName: () => languageLabels[activeLanguage],
        setLanguage,
        t: translate
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {once: true});
    } else {
        initialize();
    }
})();
