document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const status = document.getElementById("reportStatus");
  const content = document.getElementById("reportContent");
  let report = null;

  if (id) {
    try {
      const response = await window.CyberSafeAPI.fetch(`/api/history/${encodeURIComponent(id)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Report unavailable.");
      report = data.data.report;
    } catch (error) {
      status.textContent = error.message;
      return;
    }
  }

  if (!report) {
    status.textContent = "No saved report is available for this browser session.";
    return;
  }

  const risk = String(report.risk_level || "UNKNOWN").toUpperCase();
  const findings = Array.isArray(report.findings) ? report.findings : [];
  const recommendations = Array.isArray(report.recommendations) ? report.recommendations : [];
  const technical = {};
  ["url","domain","domain_information","https_information","connection_information","redirect_information","suspicious_pattern_information","website_availability","website_status","pages","extracted_characters","total_links","app_name","package_name","permission_count","extracted_links"].forEach(key => {
    if (report[key] !== undefined && report[key] !== null && report[key] !== "") technical[key] = report[key];
  });

  content.innerHTML = `
    <section class="risk-banner risk-${risk.toLowerCase()}">
      <span>${risk === "HIGH" ? "🚨" : risk === "MEDIUM" ? "⚠️" : risk === "LOW" ? "🛡️" : "ⓘ"}</span>
      <div><span class="eyebrow">RISK ASSESSMENT</span><h1>${risk} RISK</h1><p>${escapeHtml(report.message || "Security report completed.")}</p></div>
    </section>
    <section class="report-section"><h2>What we checked</h2><ul>${findings.length ? findings.map(item => `<li>${escapeHtml(item)}</li>`).join("") : "<li>No specific findings were returned.</li>"}</ul></section>
    <section class="report-section"><h2>Statistics and technical details</h2><dl>${Object.entries(technical).map(([key,value]) => `<div><dt>${escapeHtml(key.replaceAll("_"," "))}</dt><dd>${escapeHtml(String(value))}</dd></div>`).join("") || "<div><dt>Details</dt><dd>No additional technical details were collected.</dd></div>"}</dl></section>
    ${document.body.dataset.resultType === "URL" ? '<section class="report-section"><h2>Website preview</h2><p>Preview unavailable. CyberSafe does not load untrusted websites or capture screenshots.</p></section>' : ""}
    <section class="report-section"><h2>Guided next steps</h2><ul>${recommendations.length ? recommendations.map(item => `<li>${escapeHtml(item)}</li>`).join("") : "<li>Verify the item independently before using or sharing it.</li>"}</ul><p><strong>Do not enter passwords, OTPs, PINs or payment details on suspicious sites or documents.</strong></p></section>
    <section class="report-disclaimer"><p>${escapeHtml(report.disclaimer || "Automated analysis cannot guarantee that this item is safe.")}</p></section>
    ${id ? '<button type="button" id="deleteReportButton" class="delete-report-button">Delete this scan history</button>' : ""}
  `;
  status.hidden = true;
  content.hidden = false;

  const deleteButton = document.getElementById("deleteReportButton");
  if (deleteButton) {
    deleteButton.addEventListener("click", async () => {
      if (!confirm("Delete this scan history?")) return;
      const response = await window.CyberSafeAPI.fetch(`/api/history/${encodeURIComponent(id)}`, {method:"DELETE"});
      const data = await response.json();
      if (!response.ok) {
        alert(data.message || "Could not delete scan history.");
        return;
      }
      alert("Scan history deleted.");
      location.href = "index.html";
    });
  }

  function escapeHtml(value) {
    const node = document.createElement("div");
    node.textContent = value;
    return node.innerHTML;
  }
});
