document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("apkForm");
  const input = document.getElementById("apkFile");
  const name = document.getElementById("apkFileName");
  const progress = document.getElementById("apkProgress");
  const button = document.getElementById("apkScanButton");
  input.addEventListener("change", () => name.textContent = input.files[0] ? input.files[0].name : "No file selected");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const file = input.files[0];
    if (!file || !file.name.toLowerCase().endsWith(".apk")) return alert("Please select an APK file.");
    if (file.size > 100 * 1024 * 1024) return alert("APK files must be 100 MB or smaller.");
    button.disabled = true; progress.hidden = false;
    const formData = new FormData(); formData.append("file", file);
    formData.append("language", window.CyberSafeI18n?.getLanguage() || "en");
    try {
      const response = await window.CyberSafeAPI.fetch("/api/scan/apk", {method:"POST", body:formData});
      const data = await response.json();
      if (!response.ok || data.status !== "success") throw new Error(data.message || "APK scan failed.");
      location.href = data.scan_id ? `apk-result.html?id=${encodeURIComponent(data.scan_id)}` : "apk-result.html";
    } catch (error) { alert(error.message); progress.hidden = true; }
    finally { button.disabled = false; }
  });
});
