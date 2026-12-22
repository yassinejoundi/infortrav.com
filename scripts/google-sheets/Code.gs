function doPost(event) {
  try {
    const input = JSON.parse(event.postData.contents);
    const expectedToken = PropertiesService.getScriptProperties().getProperty("GOOGLE_APPS_SCRIPT_TOKEN");
    if (!expectedToken || input.token !== expectedToken) return reply({ ok: false });

    if (input.action === "append" && input.quote) {
      appendQuote(input.quote);
      return reply({ ok: true });
    }
    if (input.action === "list") return reply({ ok: true, data: listQuotes() });
    return reply({ ok: false });
  } catch (error) {
    return reply({ ok: false });
  }
}

function quoteSheet() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = properties.getProperty("GOOGLE_SHEETS_ID");
  if (!spreadsheetId) throw new Error("Set GOOGLE_SHEETS_ID in script properties.");
  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName("Demandes");
  if (!sheet) throw new Error("The Demandes sheet tab is missing.");
  return sheet;
}

function appendQuote(quote) {
  const values = [
    quote.id,
    new Date(quote.submittedAt),
    quote.service,
    quote.city,
    quote.project,
    quote.name,
    quote.phone,
    quote.email,
  ].map((value) => {
    const text = String(value || "");
    return /^[=+\-@]/.test(text) ? "'" + text : text;
  });
  quoteSheet().appendRow(values);
}

function listQuotes() {
  const rows = quoteSheet().getDataRange().getValues().slice(1);
  return rows.filter((row) => row[0]).map((row) => ({
    id: String(row[0]),
    submittedAt: row[1] instanceof Date ? row[1].toISOString() : String(row[1]),
    service: String(row[2]),
    city: String(row[3]),
    project: String(row[4]),
    name: String(row[5]),
    phone: String(row[6]),
    email: String(row[7]),
  }));
}

function reply(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
