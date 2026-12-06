const themeToggle = document.getElementById("themeToggle");

// Restore the user's selected theme

const hasElements = ids => ids.every(id => document.getElementById(id));

const savedTheme = localStorage.getItem("cybersafe-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    if (themeToggle) themeToggle.textContent = "☾";

}

themeToggle?.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (themeToggle) themeToggle.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(

        "cybersafe-theme",

        isLight ? "light" : "dark"

    );

});

// =================================

// SIMPLE-LANGUAGE EXPERIENCE (DEFAULT)

// Beginner/Advanced mode switching has been removed.

// =================================

document.body.classList.add("simple-language-mode");

// =================================

// TEXT SIZE CONTROLS

// =================================

const increaseText = document.getElementById("increaseText");

const decreaseText = document.getElementById("decreaseText");

const textSizeLabel = document.getElementById("textSizeLabel");

let textSize = localStorage.getItem("cybersafe-text-size") || "normal";

function updateTextSize() {

    document.body.classList.remove(

        "text-size-small",

        "text-size-large"

    );

    if (textSize === "small") {

        document.body.classList.add("text-size-small");

        if (textSizeLabel) textSizeLabel.textContent = "Small";

    } else if (textSize === "large") {

        document.body.classList.add("text-size-large");

        if (textSizeLabel) textSizeLabel.textContent = "Large";

    } else {

        if (textSizeLabel) textSizeLabel.textContent = "Normal";

    }

    localStorage.setItem("cybersafe-text-size", textSize);

}

increaseText?.addEventListener("click", () => {

    textSize = "large";

    updateTextSize();

});

decreaseText?.addEventListener("click", () => {

    textSize = "small";

    updateTextSize();

});

updateTextSize();

// =================================

// OFFICIAL GOVERNMENT FINANCIAL CYBER-FRAUD STATISTICS

let governmentChart = null;
let governmentStats = null;

function renderGovernmentFraudChart() {
    if (!governmentStats) return;

    const status = document.getElementById("governmentStatsStatus");
    const canvas = document.getElementById("governmentFraudChart");
    const source = document.getElementById("governmentStatsSource");
    if (!canvas || !status) return;

    const translate = text => window.CyberSafeI18n?.t(text) || text;
    const chartLocale = {
        en: "en-IN",
        hi: "hi-IN",
        kn: "kn-IN"
    }[window.CyberSafeI18n?.getLanguage() || "en"] || "en-IN";
    const rows = governmentStats.data.data;

    governmentChart?.destroy();
    governmentChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: rows.map(item => String(item.year)),
            datasets: [{
                label: translate("Financial cyber-fraud complaints"),
                data: rows.map(item => Number(item.complaints)),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: value =>
                            Number(value).toLocaleString(chartLocale)
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: context =>
                            `${context.dataset.label}: ${
                                Number(context.raw).toLocaleString(chartLocale)
                            }`
                    }
                }
            }
        }
    });

    const losses = rows.map(item =>
        `${item.year}: ₹${Number(item.amount_crore).toLocaleString(chartLocale)} ${translate("crore")}`
    ).join(" | ");
    status.textContent =
        `${translate("Reported financial losses:")} ${losses}` +
        translate(". These are published annual figures, not live daily counts.");

    if (source) {
        source.textContent = [
            translate("Source:"),
            governmentStats.data.source,
            "|",
            translate("Published:"),
            governmentStats.data.published_date
        ].join(" ");
    }
}

async function loadGovernmentFraudChart() {
    const status = document.getElementById("governmentStatsStatus");
    const translate = text => window.CyberSafeI18n?.t(text) || text;

    if (!status || !document.getElementById("governmentFraudChart")) return;

    try {
        status.textContent = translate("Loading government statistics...");

        const response = await window.CyberSafeAPI.fetch("/api/government/stats");

        if (!response.ok) {
            throw new Error("Failed to fetch government statistics");
        }

        const result = await response.json();

        if (
            result.status !== "success" ||
            !Array.isArray(result.data?.data)
        ) {
            throw new Error("Invalid statistics response");
        }

        governmentStats = result;
        renderGovernmentFraudChart();

    } catch (error) {
        console.error("Government statistics error:", error);
        status.textContent = translate(
            "Government statistics could not be loaded. Please try again."
        );
    }
}

window.addEventListener("cybersafe-language-change", renderGovernmentFraudChart);
loadGovernmentFraudChart();


// =================================

// CYBERSAFE URL SCANNER

// PRELIMINARY CLIENT-SIDE CHECK

// =================================

const urlScanForm = document.getElementById("urlScanForm");

const urlInput = document.getElementById("urlInput");

const urlResult = document.getElementById("urlResult");

if (
    urlScanForm && urlInput && urlResult &&
    hasElements(["resultTitle", "resultDescription", "resultIcon", "resultFindings", "resultAdvice"]) &&
    !urlScanForm.closest("[hidden]")
) {

urlScanForm?.addEventListener("submit", function (event) {

    event.preventDefault();

    const inputValue = urlInput.value.trim();

    urlResult.hidden = false;

    const resultTitle = document.getElementById("resultTitle");

    const resultDescription = document.getElementById("resultDescription");

    const resultIcon = document.getElementById("resultIcon");

    const resultFindings = document.getElementById("resultFindings");

    const resultAdvice = document.getElementById("resultAdvice");

    resultFindings.innerHTML = "";

    let url;

    // Validate URL format

    try {

        const normalizedInput = /^https?:\/\//i.test(inputValue)

            ? inputValue

            : "https://" + inputValue;

        url = new URL(normalizedInput);

        if (!["http:", "https:"].includes(url.protocol)) {

            throw new Error("Unsupported protocol");

        }

        if (!url.hostname.includes(".") || url.hostname.length < 4) {

            throw new Error("Invalid hostname");

        }

        if (url.username || url.password) {

            throw new Error("Embedded credentials");

        }

    } catch (error) {

        resultIcon.textContent = "âš ï¸";

        resultTitle.textContent = "Invalid URL";

        resultDescription.textContent =

            "Please enter a valid website address.";

        resultFindings.innerHTML =

            "\<li>The entered address could not be validated.\</li>";

        resultAdvice.textContent =

            "Check the spelling and enter a complete website address.";

        return;

    }

    const host = url.hostname.toLowerCase();

    const findings = [];

    // Check HTTPS

    if (url.protocol !== "https:") {

        findings.push("The website does not use HTTPS encryption.");

    }

    // Check IP address instead of domain

    const isIPv4 = /^(\d{1,3}\.){3}\d{1,3}$/.test(host);

    if (isIPv4) {

        findings.push("The website uses an IP address instead of a domain name.");

    }

    // Check punycode

    if (host.startsWith("xn--") || host.includes(".xn--")) {

        findings.push("The domain contains internationalized characters encoded using Punycode.");

    }

    // Check suspicious URL characters

    if (url.href.includes("@")) {

        findings.push("The URL contains an @ symbol, which can obscure the intended destination.");

    }

    // Check unusually long URL

    if (url.href.length > 120) {

        findings.push("The URL is unusually long.");

    }

    // Check suspicious words

    const suspiciousWords = [

        "login",

        "verify",

        "password",

        "account",

        "banking",

        "kyc",

        "urgent",

        "update",

        "free",

        "claim",

        "wallet"

    ];

    const matchedWords = suspiciousWords.filter(word =>

        url.href.toLowerCase().includes(word)

    );

    if (matchedWords.length > 0) {

        findings.push(

            "Potentially sensitive words found: " +

            matchedWords.join(", ")

        );

    }

    // Check excessive subdomains

    if (host.split(".").length > 4) {

        findings.push("The domain contains an unusually high number of subdomains.");

    }

    // Check URL shorteners

    const shorteners = [

        "bit.ly",

        "tinyurl.com",

        "t.co",

        "is.gd",

        "cutt.ly"

    ];

    if (shorteners.includes(host)) {

        findings.push("The URL uses a link-shortening service that hides the final destination.");

    }

    // Display result

    if (findings.length >= 3) {

        resultIcon.textContent = "ðŸš¨";

        resultTitle.textContent = "Multiple Warning Indicators";

        resultDescription.textContent =

            "Several suspicious characteristics were found. Avoid opening this link until it is independently verified.";

        resultAdvice.textContent =

            "Do not enter passwords, OTPs or banking information. Verify the website through its official app or manually typed official address.";

    } else if (findings.length > 0) {

        resultIcon.textContent = "âš ï¸";

        resultTitle.textContent = "Potential Warning Signs";

        resultDescription.textContent =

            "Some characteristics need further investigation.";

        resultAdvice.textContent =

            "Be careful. Do not share personal or financial information. Verify the link independently.";

    } else {

        resultIcon.textContent = "â„¹ï¸";

        resultTitle.textContent = "No Basic Warning Indicators Found";

        resultDescription.textContent =

            "This preliminary check did not identify the indicators tested. This does not mean the website is safe.";

        resultAdvice.textContent =

            "Check the domain independently. Never share OTPs, passwords or banking details with an unverified website.";

    }

    if (findings.length === 0) {

        findings.push("No indicators from this limited rule set were detected.");

    }

    findings.forEach(function (finding) {

        const item = document.createElement("li");

        item.textContent = finding;

        resultFindings.appendChild(item);

    });

});

}

// =================================

// CYBERSAFE PDF SCANNER

// LOCAL BROWSER INSPECTION

// =================================

const pdfInput = document.getElementById("pdfInput");

if (
    pdfInput &&
    hasElements([
        "pdfScanButton", "pdfFileName", "pdfResult", "pdfFindings", "pdfLinks",
        "pdfInformation", "pdfResultIcon", "pdfResultTitle",
        "pdfResultDescription", "pdfAdvice"
    ]) &&
    !pdfInput.closest("[hidden]")
) {

const pdfScanButton = document.getElementById("pdfScanButton");

const pdfFileName = document.getElementById("pdfFileName");

const pdfResult = document.getElementById("pdfResult");

let selectedPDF = null;

// Select PDF

pdfInput?.addEventListener("change", function () {

    selectedPDF = this.files[0] || null;

    pdfResult.hidden = true;

    if (!selectedPDF) {

        pdfFileName.textContent = "No file selected";

        pdfScanButton.disabled = true;

        return;

    }

    const validType =

        selectedPDF.type === "application/pdf" ||

        selectedPDF.name.toLowerCase().endsWith(".pdf");

    if (!validType || selectedPDF.size > 10 * 1024 * 1024) {

        pdfFileName.textContent =

            "Invalid file or file larger than 10 MB.";

        selectedPDF = null;

        pdfScanButton.disabled = true;

        return;

    }

    pdfFileName.textContent =

        selectedPDF.name + " (" +

        (selectedPDF.size / 1024 / 1024).toFixed(2) +

        " MB)";

    pdfScanButton.disabled = false;

});

// Analyse PDF

pdfScanButton?.addEventListener("click", async function () {

    if (!selectedPDF) return;

    if (typeof pdfjsLib === "undefined") {

        alert("PDF.js could not load. Check your internet connection.");

        return;

    }

    pdfScanButton.disabled = true;

    pdfScanButton.textContent = "Analysing PDF...";

    pdfResult.hidden = false;

    const findingsElement = document.getElementById("pdfFindings");

    const linksElement = document.getElementById("pdfLinks");

    findingsElement.innerHTML = "";

    linksElement.innerHTML = "";

    try {

       pdfjsLib.GlobalWorkerOptions.workerSrc =

    "vendor/pdf.worker.min.js";

        const fileBuffer = await selectedPDF.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({

            data: new Uint8Array(fileBuffer)

        }).promise;

        let extractedText = "";

        let extractedLinks = [];

        let suspiciousPDFActions = [];

        // Read PDF pages

        for (let pageNumber = 1;

             pageNumber <= pdf.numPages;

             pageNumber++) {

            const page = await pdf.getPage(pageNumber);

            const textContent = await page.getTextContent();

            extractedText += textContent.items

                .map(item => item.str)

                .join(" ") + " ";

            // Extract links

            const annotations = await page.getAnnotations();

            annotations.forEach(annotation => {

                // Preserve existing HTTP/HTTPS link extraction.
                if (annotation.url) {
                    try {
                        const parsedAnnotationURL = new URL(annotation.url);

                        if (["http:", "https:"].includes(parsedAnnotationURL.protocol)) {
                            extractedLinks.push(annotation.url);
                        }
                    } catch (error) {
                        // Ignore malformed annotation URLs; continue inspecting the PDF.
                    }
                }

                // Inspect action metadata exposed by PDF.js.
                const actionValue =
                    typeof annotation.action === "string"
                        ? annotation.action
                        : annotation.action?.type || annotation.action?.name || "";

                const action = String(actionValue).toLowerCase();

                const riskyActions = [
                    "launch",
                    "javascript",
                    "submitform",
                    "importdata"
                ];

                if (riskyActions.includes(action)) {
                    suspiciousPDFActions.push(
                        `Potentially risky PDF action detected: ${action}`
                    );
                }

            });

        }

        // Find URLs in extracted text

        const textURLs =

            extractedText.match(/https?:\/\/[^\s<>"']+/gi) || [];

        extractedLinks.push(...textURLs);

        extractedLinks = [...new Set(extractedLinks)];

        const findings = [];

        // Include suspicious PDF actions exposed by the annotation parser.
        findings.push(...suspiciousPDFActions);

        // Inspect text

        const suspiciousPatterns = [

            {

                pattern: /password|bank account|OTP/gi,

                message: "The document contains references to passwords, banking or OTP information."

            },

            {

                pattern: /urgent|immediately|act now/gi,

                message: "Urgency-related language was found."

            },

            {

                pattern: /account suspended|account blocked/gi,

                message: "The document contains account suspension or blocking claims."

            },

            {

                pattern: /verify your account|update your KYC/gi,

                message: "The document requests account or KYC verification."

            },

            {

                pattern: /prize winner|claim your reward/gi,

                message: "Prize or reward-related language was found."

            }

        ];

        suspiciousPatterns.forEach(item => {

            if (item.pattern.test(extractedText)) {

                findings.push(item.message);

            }

            item.pattern.lastIndex = 0;

        });

        // Inspect extracted URLs

        extractedLinks.forEach(link => {

            try {

                const parsedURL = new URL(link);

                if (parsedURL.protocol !== "https:") {

                    findings.push(

                        "An extracted link does not use HTTPS: " + link

                    );

                }

                if (parsedURL.hostname.includes("xn--")) {

                    findings.push(

                        "An extracted link uses Punycode: " + link

                    );

                }

            } catch (error) {

                findings.push("An extracted link could not be validated.");

            }

        });

        // Display document information

        document.getElementById("pdfInformation").textContent =

            "Filename: " + selectedPDF.name +

            " | Pages: " + pdf.numPages +

            " | Extracted characters: " + extractedText.length +

            " | Extracted links: " + extractedLinks.length;

        // Display findings

        if (findings.length === 0) {

            findings.push(

                "No indicators from this limited inspection were detected."

            );

        }

        findings.forEach(finding => {

            const li = document.createElement("li");

            li.textContent = finding;

            findingsElement.appendChild(li);

        });

        // Display extracted links safely

        if (extractedLinks.length === 0) {

            const li = document.createElement("li");

            li.textContent = "No links were extracted.";

            linksElement.appendChild(li);

        } else {

            extractedLinks.forEach(link => {

                const li = document.createElement("li");

                li.textContent = link;

                linksElement.appendChild(li);

            });

        }

        // Preliminary result

        const resultIcon = document.getElementById("pdfResultIcon");

        const resultTitle = document.getElementById("pdfResultTitle");

        const resultDescription =

            document.getElementById("pdfResultDescription");

        const resultAdvice = document.getElementById("pdfAdvice");

        if (findings.length > 1) {

            resultIcon.textContent = "âš ï¸";

            resultTitle.textContent = "Suspicious Indicators Found";

            resultDescription.textContent =

                "The document contains characteristics that need further investigation.";

            resultAdvice.textContent =

                "Avoid clicking embedded links or sharing personal information. Verify the sender through an independent channel.";

        } else {

            resultIcon.textContent = "â„¹ï¸";

            resultTitle.textContent = "No Basic Warning Indicators Found";

            resultDescription.textContent =

                "This preliminary inspection did not identify the tested warning indicators. The PDF is not certified safe.";

            resultAdvice.textContent =

                "Only open documents from trusted sources. This inspection cannot detect every malicious PDF.";

        }

    } catch (error) {

        console.error("PDF analysis error:", error);

        document.getElementById("pdfResultIcon").textContent = "âŒ";

        document.getElementById("pdfResultTitle").textContent =

            "Unable to Analyse PDF";

        document.getElementById("pdfResultDescription").textContent =

            "The document may be damaged, encrypted or unsupported.";

        document.getElementById("pdfAdvice").textContent =

            "Try another PDF file from a trusted source.";

    }

    pdfScanButton.disabled = false;

    pdfScanButton.textContent = "Analyse PDF â†’";

});

}

// =================================

// CYBERSAFE APK SCANNER

// BROWSER-BASED PACKAGE INSPECTION

// =================================

const apkInput = document.getElementById("apkInput");

if (
    apkInput &&
    hasElements([
        "apkFileName", "apkScanButton", "apkResult", "apkInformation", "apkFindings",
        "apkLinks", "apkResultIcon", "apkResultTitle", "apkResultDescription",
        "apkAdvice"
    ]) &&
    !apkInput.closest("[hidden]")
) {

const apkFileName = document.getElementById("apkFileName");

const apkScanButton = document.getElementById("apkScanButton");

const apkResult = document.getElementById("apkResult");

let selectedAPK = null;

const APK_MAX_SIZE = 50 * 1024 * 1024;

// Select APK

apkInput?.addEventListener("change", function () {

    selectedAPK = this.files[0] || null;

    apkResult.hidden = true;
        if (!selectedAPK) {

        apkFileName.textContent = "No APK selected";

        apkScanButton.disabled = true;

        return;

    }

    const isAPK = selectedAPK.name.toLowerCase().endsWith(".apk");

    if (!isAPK || selectedAPK.size > APK_MAX_SIZE) {

        apkFileName.textContent =

            "Invalid APK or file larger than 50 MB.";

        selectedAPK = null;

        apkScanButton.disabled = true;

        return;

    }

    apkFileName.textContent =

        selectedAPK.name + " (" +

        (selectedAPK.size / 1024 / 1024).toFixed(2) +

        " MB)";

    apkScanButton.disabled = false;

});

// Analyse APK

apkScanButton?.addEventListener("click", async function () {

    if (!selectedAPK) return;

    if (typeof JSZip === "undefined") {

        alert("JSZip could not load. Check your internet connection.");

        return;

    }

    apkScanButton.disabled = true;

    apkScanButton.textContent = "Inspecting APK...";

    apkResult.hidden = false;

    const information = document.getElementById("apkInformation");

    const findingsList = document.getElementById("apkFindings");

    const linksList = document.getElementById("apkLinks");

    information.innerHTML = "";

    findingsList.innerHTML = "";

    linksList.innerHTML = "";

    try {

        const zip = await JSZip.loadAsync(selectedAPK, {

            checkCRC32: false

        });

        const files = Object.keys(zip.files)

            .filter(name => !zip.files[name].dir);

        const findings = [];

        const extractedURLs = [];

        // Basic APK structure

        const hasManifest = files.includes("AndroidManifest.xml");

        const hasDex = files.some(name => /^classes\d*\.dex$/.test(name));

        const hasResources = files.includes("resources.arsc");

        if (!hasManifest) {

            findings.push("AndroidManifest.xml was not found.");

        }

        if (!hasDex) {

            findings.push("No standard DEX bytecode file was found.");

        }

        if (!hasResources) {

            findings.push("resources.arsc was not found.");

        }

        // Identify potentially suspicious file names

        const suspiciousNames = [

            "payload",

            "keylogger",

            "stealer",

            "spy",

            "rat",

            "backdoor",

            "credential"

        ];

        files.forEach(name => {

            const lowerName = name.toLowerCase();

            suspiciousNames.forEach(keyword => {

                if (lowerName.includes(keyword)) {

                    findings.push(

                        "Potentially suspicious filename: " + name

                    );

                }

            });

        });

        // Inspect readable text-based package files

        const textExtensions = [

            ".txt", ".xml", ".json", ".html", ".js", ".properties"

        ];

        const textFiles = files.filter(name =>

            textExtensions.some(extension =>

                name.toLowerCase().endsWith(extension)

            )

        );

        let inspectedCount = 0;

        let totalTextBytes = 0;

        for (const name of textFiles) {

            if (inspectedCount >= 40) break;

            const file = zip.file(name);

            if (!file) continue;

            const content = await file.async("string");

            totalTextBytes += content.length;

            inspectedCount++;

            if (totalTextBytes > 2 * 1024 * 1024) {

                findings.push(

                    "Text inspection stopped at its 2 MB processing limit."

                );

                break;

            }

            const matches = content.match(

                /https?:\/\/[^\s"'<>]+/gi

            ) || [];

            extractedURLs.push(...matches);

        }

        const uniqueURLs = [...new Set(extractedURLs)].slice(0, 50);

        // Display package information

        const infoItems = [

            "Filename: " + selectedAPK.name,

            "File size: " +

                (selectedAPK.size / 1024 / 1024).toFixed(2) + " MB",

            "Package entries: " + files.length,

            "Manifest present: " + (hasManifest ? "Yes" : "No"),

            "DEX file present: " + (hasDex ? "Yes" : "No"),

            "Resource table present: " + (hasResources ? "Yes" : "No"),

            "Readable files inspected: " + inspectedCount

        ];

        infoItems.forEach(info => {

            const li = document.createElement("li");

            li.textContent = info;

            information.appendChild(li);

        });

        // Findings

        if (findings.length === 0) {

            findings.push(

                "No warning indicators from this limited package inspection were detected."

            );

        }

        findings.forEach(finding => {

            const li = document.createElement("li");

            li.textContent = finding;

            findingsList.appendChild(li);

        });

        // Extracted URLs

        if (uniqueURLs.length === 0) {

            const li = document.createElement("li");

            li.textContent = "No URLs were extracted from inspected text files.";

            linksList.appendChild(li);

        } else {

            uniqueURLs.forEach(link => {

                const li = document.createElement("li");

                li.textContent = link;

                linksList.appendChild(li);

            });

        }

        // Result

        const icon = document.getElementById("apkResultIcon");

        const title = document.getElementById("apkResultTitle");

        const description =

            document.getElementById("apkResultDescription");

        const advice = document.getElementById("apkAdvice");

        if (findings.some(item =>

            item.includes("not found") ||

            item.includes("suspicious filename")

        )) {

            icon.textContent = "âš ï¸";

            title.textContent = "Package Structure Needs Investigation";

            description.textContent =

                "The inspection found package characteristics that require further analysis.";

        } else {

            icon.textContent = "â„¹ï¸";

            title.textContent = "Preliminary Inspection Completed";

            description.textContent =

                "The package was inspected, but this result does not establish that the APK is safe.";

        }

        advice.textContent =

            "Do not install an APK received through an unexpected WhatsApp, SMS or Telegram message. Verify the application through its official developer and trusted app store. A full permission and malware analysis requires deeper inspection.";

    } catch (error) {

        console.error("APK inspection error:", error);

        document.getElementById("apkResultIcon").textContent = "âŒ";

        document.getElementById("apkResultTitle").textContent =

            "Unable to Inspect APK";

        document.getElementById("apkResultDescription").textContent =

            "The file may be damaged, unsupported or not a valid ZIP-based APK.";

        document.getElementById("apkAdvice").textContent =

            "Only test with APK files from trusted sources. Do not install the file.";

    }

    apkScanButton.disabled = false;

    apkScanButton.textContent = "Analyse APK â†’";

});

}

/* =================================

   CYBERSAFE AI CHAT INTERFACE

   FLASK BACKEND CONNECTION

================================= */

const chatForm = document.getElementById("chatForm");

const chatInput = document.getElementById("chatInput");

const chatMessages = document.getElementById("chatMessages");

const sendMessage = document.getElementById("sendMessage");

const clearChat = document.getElementById("clearChat");

const chatMicrophone = document.getElementById("chatMicrophone");

const chatStopSpeaking = document.getElementById("chatStopSpeaking");

const chatVoiceStatus = document.getElementById("chatVoiceStatus");

const chatLauncher = document.getElementById("chatLauncher");

const chatPanel = document.getElementById("ai-assistant");

const closeChat = document.getElementById("closeChat");

if (
    chatForm && chatInput && chatMessages && sendMessage && clearChat &&
    chatLauncher && chatPanel && closeChat && chatMicrophone &&
    chatStopSpeaking && chatVoiceStatus
) {

function currentChatLanguage() {
    return window.CyberSafeI18n?.getLanguage() ||
        localStorage.getItem("cybersafe-language") ||
        "en";
}

function currentChatLocale() {
    const language = currentChatLanguage();
    return window.CyberSafeI18n?.getLocale() ||
        ({en: "en-IN", hi: "hi-IN", kn: "kn-IN"}[language] || "en-IN");
}

let recognition = null;
let recognizing = false;
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

function setChatOpen(open) {

    chatPanel.hidden = !open;

    chatLauncher.setAttribute("aria-expanded", String(open));

    chatLauncher.setAttribute("aria-label", open ? "Close CyberSafe AI Assistant" : "Open CyberSafe AI Assistant");

    if (open) chatInput.focus();

}

chatLauncher?.addEventListener("click", () => setChatOpen(chatPanel.hidden));

closeChat?.addEventListener("click", () => setChatOpen(false));

const toggleChatSize = document.getElementById("toggleChatSize");
toggleChatSize?.addEventListener("click", () => {
    const maximized = chatPanel.classList.toggle("chat-maximized");
    if (maximized) {
        chatPanel.style.position = "fixed";
        chatPanel.style.top = "10px";
        chatPanel.style.left = "10px";
        chatPanel.style.right = "10px";
        chatPanel.style.bottom = "10px";
        chatPanel.style.width = "calc(100vw - 20px)";
        chatPanel.style.maxWidth = "none";
        chatPanel.style.height = "calc(100vh - 20px)";
        chatPanel.style.maxHeight = "none";
        chatPanel.style.transform = "none";
        chatPanel.style.zIndex = "99999";
        chatMessages.style.maxHeight = "none";
        chatMessages.style.flex = "1 1 auto";
    } else {
        chatPanel.style.cssText = "";
        chatMessages.style.maxHeight = "";
        chatMessages.style.flex = "";
    }
    toggleChatSize.innerHTML = maximized ? "&#x1F5D7;" : "&#x26F6;";
    toggleChatSize.setAttribute("aria-label", maximized ? "Minimize chat" : "Maximize chat");
    chatMessages.scrollTop = chatMessages.scrollHeight;
});

// Display a message safely

function addChatMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.className =

        sender === "user"

            ? "chat-message user-message"

            : "chat-message assistant-message";

    const avatar = document.createElement("div");

    avatar.className = "message-avatar";

    avatar.textContent = sender === "user" ? "You" : "✦";

    const content = document.createElement("div");

    content.className = "message-content";

    const name = document.createElement("strong");

    name.textContent =

        sender === "user" ? "You" : "CyberSafe Assistant";

    const paragraph = document.createElement("p");

    paragraph.textContent = message;

    content.appendChild(name);

    content.appendChild(paragraph);

    messageDiv.appendChild(avatar);

    messageDiv.appendChild(content);

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}

function showAssistantSpeechStatus(result) {
    if (result.reason === "unavailable") {
        chatVoiceStatus.textContent =
            "Text-to-speech is not available in this browser.";
    } else {
        chatVoiceStatus.textContent =
            "The selected language voice is not available in this browser. The answer is shown as text.";
    }
}

function speakAssistantAnswer(answer) {
    if (!window.CyberSafeSpeech) {
        showAssistantSpeechStatus({reason: "unavailable"});
        return;
    }

    const result = window.CyberSafeSpeech.speak(answer, {
        onError: () => {
            chatVoiceStatus.textContent =
                "The browser could not read this text. Please try again.";
        }
    });
    if (!result.ok) showAssistantSpeechStatus(result);
    else chatVoiceStatus.textContent = "";
}

function stopChatSpeech() {
    window.CyberSafeSpeech?.stop();
}

function stopRecognition() {
    if (!recognition || !recognizing) return;
    recognition.stop();
}

if (typeof SpeechRecognition === "function") {
    chatMicrophone.disabled = false;
    chatMicrophone.addEventListener("click", () => {
        if (recognizing) {
            stopRecognition();
            return;
        }

        recognition = new SpeechRecognition();
        recognition.lang = currentChatLocale();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onstart = () => {
            recognizing = true;
            chatMicrophone.disabled = true;
            chatVoiceStatus.textContent = "Listening... Speak your question.";
        };
        recognition.onresult = event => {
            const transcript = event.results?.[0]?.[0]?.transcript?.trim();
            if (!transcript) return;
            chatInput.value = transcript;
            chatVoiceStatus.textContent = "Question recognized and sent.";
            chatForm.requestSubmit();
        };
        recognition.onerror = event => {
            if (event.error === "not-allowed" || event.error === "service-not-allowed") {
                chatVoiceStatus.textContent =
                    "Microphone access was denied. You can still type your question.";
            } else if (event.error !== "aborted") {
                chatVoiceStatus.textContent =
                    "Voice input failed. You can still type your question.";
            }
        };
        recognition.onend = () => {
            recognizing = false;
            chatMicrophone.disabled = false;
        };

        try {
            recognition.start();
        } catch (error) {
            recognizing = false;
            chatMicrophone.disabled = false;
            chatVoiceStatus.textContent =
                "Voice input failed. You can still type your question.";
            console.error("Speech recognition error:", error);
        }
    });
} else {
    chatMicrophone.disabled = true;
    chatVoiceStatus.textContent =
        "Voice input is not supported in this browser. You can still type your question.";
}

chatStopSpeaking.addEventListener("click", () => {
    stopChatSpeech();
    chatVoiceStatus.textContent = "Reading stopped.";
});

window.addEventListener("cybersafe-language-change", () => {
    stopChatSpeech();
    stopRecognition();
    if (!SpeechRecognition) {
        chatVoiceStatus.textContent =
            "Voice input is not supported in this browser. You can still type your question.";
    } else {
        chatVoiceStatus.textContent = "";
    }
});

// Submit question

chatForm?.addEventListener("submit", async function (event) {

    event.preventDefault();

    const question = chatInput.value.trim();

    if (!question) return;

    addChatMessage(question, "user");

    chatInput.value = "";

    sendMessage.disabled = true;

    try {

        const response = await window.CyberSafeAPI.fetch("/api/chat", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({
                message: question,
                language: currentChatLanguage()
            })

        });

        if (!response.ok) {

            throw new Error("Backend request failed.");

        }

        const data = await response.json();

        if (!data.reply) {

            throw new Error("No assistant response received.");

        }

        addChatMessage(data.reply, "assistant");
        speakAssistantAnswer(data.reply);
    } catch (error) {

        const defaultMessage = error instanceof TypeError
            ? "The assistant could not connect right now. Please try again."
            : "The assistant could not respond. Please try again.";
        addChatMessage(defaultMessage, "assistant");
        chatVoiceStatus.textContent = defaultMessage;

        console.error("Chat API error:", error);

    } finally {

        sendMessage.disabled = false;

        chatInput.focus();

    }

});

// Suggested questions

document.querySelectorAll(".suggestion-btn").forEach(button => {

    button?.addEventListener("click", function () {

        chatInput.value = this.textContent;

        chatInput.focus();

    });

});

// Clear conversation

clearChat?.addEventListener("click", function () {

    stopChatSpeech();
    stopRecognition();
    chatMessages.innerHTML = "";

    addChatMessage(

        "Hello! I'm your cybersecurity assistant. Ask me about phishing, suspicious URLs, malicious APKs, PDF risks, digital arrest scams and online safety.",
        "assistant"
    );
    chatVoiceStatus.textContent = "";

});

}
