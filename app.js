const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTF23OYrBDSd72X-lmOTJwzQFu21-oZ125TYfx4TEgYBikmlig9rGZwcc_kKuKxZ46yk7PNy0NaEYe6/pub?output=csv";

const urlParams = new URLSearchParams(window.location.search);
const link = urlParams.get("link");

function showError(title, message, details = null) {
  const errorContainer = document.getElementById("error-container");
  errorContainer.innerHTML = `
                <div class="error">
                    <h2>${title}</h2>
                    <p>${message}</p>
                    ${
                      details
                        ? `<div class="error-details">${details}</div>`
                        : ""
                    }
                </div>
            `;
}

function updateStatus(message) {
  document.getElementById("status").textContent = message;
}

async function loadRedirects() {
  if (!link) {
    showError(
      "No Link Specified",
      "Please provide a link parameter in the URL.",
      "Example: ?link=home"
    );
    return;
  }

  updateStatus(`Looking up ${link}...`);

  try {
    const response = await fetch(SHEET_CSV_URL);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch sheet: ${response.status} ${response.statusText}`
      );
    }

    const csvText = await response.text();

    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
    });

    if (parsed.errors.length > 0) {
      throw new Error("CSV parsing error: " + JSON.stringify(parsed.errors));
    }

    const redirect = parsed.data.find(
      (row) =>
        row.Link &&
        row.Link.trim().toLowerCase() === link.toLowerCase()
    );

    if (redirect && redirect.URL) {
      updateStatus(`Found! Redirecting to ${link}...`);

      let targetUrl = redirect.URL.trim();
      if (!targetUrl.match(/^https?:\/\//i)) {
        targetUrl = "https://" + targetUrl;
      }

      setTimeout(() => {
        window.location.href = targetUrl;
      }, 500);
    } else {
      showError(
        "Link Not Found",
        `No redirect configured for "${link}".`,
        "Available links: " +
          parsed.data
            .map((r) => r.Link)
            .filter((s) => s)
            .join(", ")
      );
    }
  } catch (error) {
    showError(
      "Error Loading Redirects",
      "Could not load redirect configuration from Google Sheets.",
      error.message
    );
    console.error("Full error:", error);
  }
}


loadRedirects();
