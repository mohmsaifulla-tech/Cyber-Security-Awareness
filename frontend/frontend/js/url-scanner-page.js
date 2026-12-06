
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("urlPageForm");
    const input = document.getElementById("urlPageInput");
    const scanButton = document.getElementById("urlPageScanButton");
    const status = document.getElementById("urlPageStatus");
    const report = document.getElementById("urlPageReport");
    const progress = document.getElementById("urlScanProgress");
    const progressAddress = document.getElementById("urlProgressAddress");

    const API_URL = "/api/scan/url";

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const url = input.value.trim();

        if (!url) {
            status.textContent = "Please enter a website URL.";
            return;
        }

        try {
            new URL(url);
        } catch {
            status.textContent = "Please enter a valid URL.";
            return;
        }

        scanButton.disabled = true;
        scanButton.textContent = "Scanning...";
        status.textContent = "Analysing website URL. Please wait...";
        progress.hidden = false;
        progressAddress.textContent = url;
        setProgressStep("queued", "active");
        report.hidden = true;

        try {
            const response = await window.CyberSafeAPI.fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    url,
                    language: window.CyberSafeI18n?.getLanguage() ||
                        localStorage.getItem("cybersafe-language") ||
                        "en"
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || result.message || "URL scan failed."
                );
            }

            progressStepAvailable(result.result || result);

            if (result.scan_id) {
                status.textContent = "Scan completed. Opening report...";
                window.location.href =
                    "url-result.html?id=" + encodeURIComponent(result.scan_id);
            } else {
                displayURLReport(result.result || result, url);
                status.textContent = "Scan completed.";
                progress.hidden = true;
            }

        } catch (error) {
            status.textContent =
                "Unable to scan: " + error.message;
            progress.hidden = true;
        } finally {
            scanButton.disabled = false;
            scanButton.textContent = "Scan URL";
        }
    });

    function setProgressStep(step, state) {
        const item = progress.querySelector(`[data-step="${step}"]`);
        if (!item) return;
        item.classList.remove("active", "completed");
        item.classList.add(state);
    }

    function progressStepAvailable(result) {
        setProgressStep("queued", "completed");
        setProgressStep("domain", "completed");
        setProgressStep("https", "completed");
        setProgressStep("redirect", "completed");
        setProgressStep("indicators", "completed");
        setProgressStep("report", "completed");
    }

    function displayURLReport(result, scannedURL) {
        const risk = String(
            result.risk_level || "UNKNOWN"
        ).toUpperCase();

        const findings = result.findings || [];
        const advice = result.recommendations || [];

        document.getElementById("urlPageRiskTitle").textContent =
            risk + " RISK";

        document.getElementById("urlPageRiskSummary").textContent =
            result.message || "Analysis completed.";

        document.getElementById("urlPageRiskIcon").textContent =
            risk === "HIGH" ? "🚨" :
            risk === "MEDIUM" ? "⚠️" :
            risk === "LOW" ? "🛡️" : "❔";

        document.getElementById("urlPageScannedAddress").textContent =
            result.url || scannedURL;

        fillList("urlPageFindings", findings);
        fillList("urlPageAdvice", advice);

        report.hidden = false;
        report.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function fillList(elementId, items) {
        const list = document.getElementById(elementId);
        list.replaceChildren();

        if (!Array.isArray(items) || items.length === 0) {
            const item = document.createElement("li");
            item.textContent = "No specific information was returned.";
            list.appendChild(item);
            return;
        }

        items.forEach(value => {
            const item = document.createElement("li");

            item.textContent =
                typeof value === "string"
                    ? value
                    : JSON.stringify(value);

            list.appendChild(item);
        });
    }

    document.getElementById("urlPageResetButton")
        .addEventListener("click", () => {
            form.reset();
            report.hidden = true;
            status.textContent = "";
            input.focus();
        });

    document.getElementById("urlPageSpeakButton")
        .addEventListener("click", () => {
            if (!window.CyberSafeSpeech) {
                status.textContent =
                    "Text-to-speech is not available in this browser.";
                return;
            }

            const text = [
                document.getElementById("urlPageRiskTitle").textContent,
                document.getElementById("urlPageRiskSummary").textContent,
                document.getElementById("urlPageFindings").innerText,
                document.getElementById("urlPageAdvice").innerText
            ].join(". ");
            const result = window.CyberSafeSpeech.speak(text, {
                onError: () => {
                    status.textContent =
                        "The browser could not read this text. Please try again.";
                }
            });
            if (!result.ok) {
                const message = result.reason === "unavailable"
                    ? "Text-to-speech is not available in this browser."
                    : "A voice for the selected language is not installed. The page is still available as text.";
                status.textContent = message;
            }
        });
});
