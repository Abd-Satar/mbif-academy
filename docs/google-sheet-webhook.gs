/**
 * Google Apps Script — appends website form submissions to a spreadsheet.
 *
 * ── SETUP ──────────────────────────────────────────────────────────────────
 *  1. Create a Google Sheet. Name the first tab whatever you like.
 *  2. Extensions → Apps Script. Delete the placeholder and paste this file in.
 *  3. Set SECRET below to a long random string of your own.
 *  4. Deploy → New deployment → type "Web app".
 *       Execute as:        Me
 *       Who has access:    Anyone
 *     "Anyone" is required — the website calls this from a server, not from a
 *     signed-in browser. The SECRET is what actually protects it, which is why
 *     it must not be guessable.
 *  5. Copy the deployment URL (ends in /exec) into .env.local:
 *
 *       FORMS_DELIVERY=resend,sheet
 *       SHEET_WEBHOOK_URL=https://script.google.com/macros/s/..../exec
 *       SHEET_WEBHOOK_SECRET=the same string as SECRET below
 *
 *  6. Re-deploy after any edit here — Apps Script serves the last deployed
 *     version, not the last saved one. This catches everyone out once.
 *
 * Columns are created from the first submission of each type and reused after
 * that, so a new field appears as a new column rather than shifting the data.
 */

const SECRET = "CHANGE-ME-to-a-long-random-string";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);

    if (!SECRET || payload.secret !== SECRET) {
      return json({ ok: false, error: "unauthorised" });
    }

    // One tab per submission type keeps applications away from newsletter
    // sign-ups. Rename these if you prefer them all in one place.
    const sheetName =
      { application: "Applications", enquiry: "Enquiries", subscription: "Newsletter" }[
        payload.type
      ] || "Other";

    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName(sheetName);
    if (!sheet) sheet = book.insertSheet(sheetName);

    // `secret` is never written to the sheet.
    const row = Object.assign({}, payload);
    delete row.secret;

    let headers =
      sheet.getLastRow() === 0
        ? []
        : sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].filter(String);

    // Add any keys this submission has that the sheet has not seen before.
    const incoming = Object.keys(row);
    const missing = incoming.filter(function (k) {
      return headers.indexOf(k) === -1;
    });
    if (missing.length) {
      headers = headers.concat(missing);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow(
      headers.map(function (h) {
        return row[h] === undefined ? "" : row[h];
      }),
    );

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
