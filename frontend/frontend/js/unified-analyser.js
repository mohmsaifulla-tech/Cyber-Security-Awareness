
(() => {
    "use strict";

    const tabs = document.querySelectorAll(".scanner-tab");
    if (!tabs.length) return;

    const urlPanel = document.getElementById("scannerUrlPanel");
    const pdfPanel = document.getElementById("scannerPdfPanel");
    const apkPanel = document.getElementById("scannerApkPanel");
    const progress = document.getElementById("unifiedProgress");
    const progressTitle = document.getElementById("unifiedProgressTitle");
    const progressMessage = document.getElementById("scanProgressMessage");
    const progressBar = document.getElementById("scanProgressBar");

    const pdfInput = document.getElementById("unifiedPdfFile");
    const apkInput = document.getElementById("unifiedApkFile");
    const requiredElements = [
        urlPanel,
        pdfPanel,
        apkPanel,
        progress,
        progressTitle,
        progressMessage,
        progressBar,
        pdfInput,
        apkInput,
        document.getElementById("unifiedText"),
        document.getElementById("unifiedScanButton"),
        document.getElementById("unifiedPdfFileName"),
        document.getElementById("unifiedApkFileName"),
        document.getElementById("scanPdfButton"),
        document.getElementById("scanApkButton"),
        document.getElementById("loadScanHistory"),
        document.getElementById("scanHistoryStatus"),
        document.getElementById("scanHistoryList"),
    ];

    if (requiredElements.some(element => !element)) {
        console.error("CyberSafe analyser: Required interface elements are missing.");
        return;
    }

    if (!window.CyberSafeAPI) {
        console.error("CyberSafe analyser: API configuration did not load.");
        return;
    }

    function showProgress(title, message, percent) {
        progress.hidden = false;
        progressTitle.textContent = title;
        progressMessage.textContent = message;
        progressBar.style.width = `${percent}%`;
    }

    function selectedLanguage() {
        return window.CyberSafeI18n?.getLanguage() ||
            localStorage.getItem("cybersafe-language") ||
            "en";
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(item => {
                const active = item === tab;
                item.classList.toggle("active", active);
                item.setAttribute("aria-selected", String(active));
            });

            urlPanel.hidden = tab.dataset.tab !== "url";
            pdfPanel.hidden = tab.dataset.tab !== "pdf";
            apkPanel.hidden = tab.dataset.tab !== "apk";
            progress.hidden = true;
        });
    });

    pdfInput.addEventListener("change", () => {
        document.getElementById("unifiedPdfFileName").textContent =
            pdfInput.files[0]?.name || "No file selected";
    });

    apkInput.addEventListener("change", () => {
        document.getElementById("unifiedApkFileName").textContent =
            apkInput.files[0]?.name || "No file selected";
    });

    async function postJSON(url, body) {
        const response = await window.CyberSafeAPI.fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({...body, language: selectedLanguage()})
        });
        const data = await response.json();
        if (!response.ok || data.status !== "success") {
            throw new Error(data.message || "Scan could not be completed.");
        }
        return data;
    }

    document.getElementById("unifiedScanButton").addEventListener("click", async event => {
        const button = event.currentTarget;
        const url = document.getElementById("unifiedText").value.trim();

        if (!url) {
            alert("Please paste a URL.");
            return;
        }

        try {
            new URL(url.startsWith("http") ? url : `https://${url}`);
        } catch {
            alert("Please enter a valid URL.");
            return;
        }

        button.disabled = true;
        try {
            showProgress("Checking the link...", "Analysing URL", 30);
            const data = await postJSON("/api/scan/url", { url });
            showProgress("Preparing report...", "Almost done", 95);
            window.location.href = data.scan_id
                ? `url-result.html?id=${encodeURIComponent(data.scan_id)}`
                : "url-result.html";
        } catch (error) {
            progress.hidden = true;
            alert(error.message);
        } finally {
            button.disabled = false;
        }
    });

    async function uploadFile(endpoint, file, resultPage) {
        if (!file) {
            alert("Please select a file.");
            return;
        }

        showProgress("Checking the file...", "Uploading and analysing", 40);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("language", selectedLanguage());

        const response = await window.CyberSafeAPI.fetch(endpoint, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok || data.status !== "success") {
            throw new Error(data.message || "Scan could not be completed.");
        }

        showProgress("Preparing report...", "Almost done", 95);
        window.location.href = data.scan_id
            ? `${resultPage}?id=${encodeURIComponent(data.scan_id)}`
            : resultPage;
    }

    document.getElementById("scanPdfButton").addEventListener("click", async event => {
        event.currentTarget.disabled = true;
        try {
            await uploadFile("/api/scan/pdf", pdfInput.files[0], "pdf-result.html");
        } catch (error) {
            progress.hidden = true;
            alert(error.message);
        } finally {
            event.currentTarget.disabled = false;
        }
    });

    document.getElementById("scanApkButton").addEventListener("click", async event => {
        event.currentTarget.disabled = true;
        try {
            await uploadFile("/api/scan/apk", apkInput.files[0], "apk-result.html");
        } catch (error) {
            progress.hidden = true;
            alert(error.message);
        } finally {
            event.currentTarget.disabled = false;
        }
    });

    document.getElementById("loadScanHistory").addEventListener("click", async () => {
        const status = document.getElementById("scanHistoryStatus");
        const list = document.getElementById("scanHistoryList");

        status.textContent = "Loading previous scans...";
        list.replaceChildren();

        try {
            const response = await window.CyberSafeAPI.fetch("/api/history");
            const data = await response.json();

            if (!response.ok) throw new Error(data.message || "History unavailable.");

            if (!Array.isArray(data.data) || !data.data.length) {
                status.textContent = "No previous scans found.";
                return;
            }

            status.textContent = "Previous scans";
            data.data.forEach(item => {
                const li = document.createElement("li");
                const link = document.createElement("a");
                const type = String(item.scan_type || "").toLowerCase();

                link.href = `${type}-result.html?id=${encodeURIComponent(item.scan_id)}`;
                link.textContent = `${item.scan_type} - ${item.risk_level}`;
                li.appendChild(link);
                list.appendChild(li);
            });
        } catch (error) {
            status.textContent = error.message;
        }
    });
})();
