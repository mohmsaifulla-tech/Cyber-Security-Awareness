document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("pdfForm");
  const input = document.getElementById("pdfFile");
  const name = document.getElementById("pdfFileName");
  const progress = document.getElementById("pdfProgress");
  const button = document.getElementById("pdfScanButton");
  input.addEventListener("change", () => name.textContent = input.files[0] ? input.files[0].name : "No file selected");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const file = input.files[0];
    if (!file || !file.name.toLowerCase().endsWith(".pdf")) return alert("Please select a PDF file.");
    if (file.size > 10 * 1024 * 1024) return alert("PDF files must be 10 MB or smaller.");
    button.disabled = true; progress.hidden = false;
    const formData = new FormData(); formData.append("file", file);
    formData.append("language", window.CyberSafeI18n?.getLanguage() || "en");
    try {
      const response = await window.CyberSafeAPI.fetch("/api/scan/pdf", {method:"POST", body:formData});
      const data = await response.json();
      if (!response.ok || data.status !== "success") throw new Error(data.message || "PDF scan failed.");
      location.href = data.scan_id ? `pdf-result.html?id=${encodeURIComponent(data.scan_id)}` : "pdf-result.html";
    } catch (error) { alert(error.message); progress.hidden = true; }
    finally { button.disabled = false; }
  });
});
