/**
 * Mintaera website leads → Google Sheets
 *
 * Paste this into Extensions → Apps Script of your leads Google Sheet (SHEET_ID below),
 * set SECRET below (and the same value as GOOGLE_SHEETS_SECRET on Vercel),
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Full steps: README.md → "Contact form → Google Sheets".
 */

// Must match GOOGLE_SHEETS_SECRET in Vercel. Use a long random string.
const SECRET = "CHANGE-ME-to-a-long-random-string";

// Optional: also email each new lead. Leave "" to turn off.
const NOTIFY_EMAIL = "business@mintaeratech.com";

// Your leads spreadsheet (from its URL: docs.google.com/spreadsheets/d/<THIS PART>/edit)
const SHEET_ID = "1WYMepKQZwRvzbMsdGEQPL6PxYqMjnBFITmibgae0Ly0";
const SHEET_NAME = "Leads";
const HEADERS = ["Received", "Name", "Email", "Company", "Message", "Page", "Source", "Status"];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (data.secret !== SECRET) return json({ ok: false, error: "unauthorized" });

    const sheet = getSheet();
    sheet.appendRow([
      new Date(),
      clean(data.name),
      clean(data.email),
      clean(data.company),
      clean(data.message),
      clean(data.page),
      clean(data.source),
      "New",
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: String(data.email || ""),
        subject: "New website lead: " + String(data.name || "") + (data.company ? " (" + data.company + ")" : ""),
        body:
          "Name: " + (data.name || "") + "\n" +
          "Email: " + (data.email || "") + "\n" +
          "Company: " + (data.company || "-") + "\n" +
          "Page: " + (data.page || "-") + "\n" +
          "Source: " + (data.source || "-") + "\n\n" +
          (data.message || "") + "\n\n" +
          "Sheet: https://docs.google.com/spreadsheets/d/" + SHEET_ID + "/edit",
      });
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Opening the web app URL in a browser shows this, so you can check the deployment works.
function doGet() {
  return json({ ok: true, message: "Mintaera leads endpoint is running." });
}

function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#0E9C8E").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(5, 420);
  }
  return sheet;
}

// Stop a submission from being run as a spreadsheet formula (e.g. text starting with "=").
function clean(v) {
  const s = String(v == null ? "" : v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
