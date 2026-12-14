/**
 * AVGOVA SOLUTIONS PRIVATE LIMITED – Google Form & Sheet Automated Enrollment Bridge
 *
 * Attach this script to the existing Form Responses Google Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1DCjBA_CLASZtzE52lQ4GQd6hCkNHReIluWeOeRCZ6Nw/edit?gid=1197309852
 *
 * Setup:
 * 1. Open Extensions -> Apps Script in the Google Sheet.
 * 2. Paste this file into Code.gs.
 * 3. In Project Settings -> Script Properties, set:
 *    - WEBHOOK_URL: https://your-api-domain.com/api/registrations/webhook/google-form
 *    - WEBHOOK_SECRET: <same value as GOOGLE_FORM_WEBHOOK_SECRET in LMS .env>
 * 4. Add an Installable Trigger:
 *    - Function: onFormSubmit
 *    - Event source: From spreadsheet
 *    - Event type: On form submit
 */

function onFormSubmit(e) {
  var props = PropertiesService.getScriptProperties();
  var webhookUrl = props.getProperty("WEBHOOK_URL");
  var webhookSecret = props.getProperty("WEBHOOK_SECRET");

  if (!webhookUrl || !webhookSecret) {
    Logger.log("Missing WEBHOOK_URL or WEBHOOK_SECRET in Script Properties.");
    return;
  }

  var sheet = e && e.range ? e.range.getSheet() : SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rowNumber = e && e.range ? e.range.getRow() : sheet.getLastRow();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var rowValues = sheet.getRange(rowNumber, 1, 1, sheet.getLastColumn()).getValues()[0];

  var fields = {};
  for (var i = 0; i < headers.length; i++) {
    var header = String(headers[i] || "").trim();
    if (header) {
      fields[header] = rowValues[i];
    }
  }

  var responseId = "";
  try {
    if (e && e.response && typeof e.response.getId === "function") {
      responseId = e.response.getId();
    }
  } catch (err) {
    // Spreadsheet onFormSubmit events may not expose FormResponse directly
  }

  var submittedAt = fields["Timestamp"]
    ? new Date(fields["Timestamp"]).toISOString()
    : new Date().toISOString();

  var payload = {
    responseId: responseId || ("sheet_row_" + rowNumber + "_" + Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, JSON.stringify(fields)).map(function (b) { return ("0" + (b & 0xff).toString(16)).slice(-2); }).join("").slice(0, 16)),
    sheetRowNumber: rowNumber,
    submittedAt: submittedAt,
    namedValues: e && e.namedValues ? e.namedValues : fields,
    fields: fields
  };

  var bodyString = JSON.stringify(payload);
  var signatureBytes = Utilities.computeHmacSha256Signature(bodyString, webhookSecret);
  var signatureHex = signatureBytes
    .map(function (byte) {
      var v = byte & 0xff;
      return (v < 16 ? "0" : "") + v.toString(16);
    })
    .join("");

  var options = {
    method: "post",
    contentType: "application/json",
    payload: bodyString,
    headers: {
      "x-avigenx-signature": signatureHex
    },
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(webhookUrl, options);
  var statusCode = response.getResponseCode();
  var responseText = response.getContentText();
  Logger.log("AVGOVA LMS webhook status: " + statusCode + " -> " + responseText);

  writeBackSyncStatus(sheet, rowNumber, headers, statusCode, responseText);
}

/**
 * Writes the LMS processing result back into the submission row so admins can
 * see sync state at a glance. Disable by setting WRITE_BACK_TO_SHEET=false in
 * Script Properties.
 */
function writeBackSyncStatus(sheet, rowNumber, headers, statusCode, responseText) {
  try {
    var props = PropertiesService.getScriptProperties();
    if (props.getProperty("WRITE_BACK_TO_SHEET") === "false") return;

    var ok = statusCode >= 200 && statusCode < 300;
    var parsed = null;
    try { parsed = JSON.parse(responseText); } catch (e) { /* non-JSON response */ }
    var result = parsed && parsed.data ? parsed.data : {};

    var cols = {
      "LMS Sync Status": ok ? "SYNCED" : "FAILED: " + statusCode,
      "Student ID": result.studentCode || "",
      "Registration Status": result.registrationStatus || "",
      "LMS Account Status": result.lmsAccountStatus || "",
      "Enrollment Status": result.enrollmentStatus || "",
      "Offer Letter": result.offerLetterNumber || "",
      "Invoice": result.invoiceNumber || ""
    };

    Object.keys(cols).forEach(function (name) {
      var value = cols[name];
      if (value === "") return;
      var col = headers.indexOf(name);
      if (col === -1) {
        col = headers.length;
        headers.push(name);
        sheet.getRange(1, col + 1).setValue(name);
      }
      sheet.getRange(rowNumber, col + 1).setValue(value);
    });
  } catch (err) {
    Logger.log("writeBackSyncStatus error: " + err);
  }
}

/** Run once to install the onFormSubmit trigger programmatically. */
function installTrigger() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.newTrigger("onFormSubmit")
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();
  Logger.log("Form-submit trigger installed.");
}

/**
 * Resubmits rows whose "LMS Sync Status" starts with FAILED.
 * Safe to run repeatedly — the LMS deduplicates by responseId/idempotencyKey.
 */
function retryFailedRows() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var statusCol = -1;
  for (var h = 0; h < headers.length; h++) {
    if (String(headers[h]).trim() === "LMS Sync Status") { statusCol = h; break; }
  }
  if (statusCol === -1) { Logger.log("No 'LMS Sync Status' column found."); return; }

  for (var r = 2; r <= lastRow; r++) {
    var status = String(sheet.getRange(r, statusCol + 1).getValue() || "");
    if (status.indexOf("FAILED") !== 0) continue;
    onFormSubmit({ range: sheet.getRange(r, 1) });
    Utilities.sleep(1500);
  }
}

/**
 * Optional manual helper to backfill existing rows in the spreadsheet safely.
 * Because the LMS backend enforces idempotencyKey, already-imported rows are safely skipped.
 */
function backfillExistingRegistrations() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  for (var r = 2; r <= lastRow; r++) {
    onFormSubmit({
      range: sheet.getRange(r, 1)
    });
    Utilities.sleep(300);
  }
}

/**
 * Optional Drive PDF Uploader Web App (for personal Gmail My Drive folders,
 * since Google Service Accounts have 0 GB personal My Drive quota).
 * Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.
 * Then set GOOGLE_DRIVE_APPS_SCRIPT_URL in .env to the Web App URL.
 */
function doPost(e) {
  try {
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty("WEBHOOK_SECRET");
    var data = JSON.parse(e.postData.contents);

    if (expectedSecret && data.secret !== expectedSecret) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var folder = DriveApp.getFolderById(data.folderId);
    var bytes = Utilities.base64Decode(data.base64Pdf);
    var blob = Utilities.newBlob(bytes, "application/pdf", data.fileName);
    var file = folder.createFile(blob);

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        fileId: file.getId(),
        webViewLink: file.getUrl()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
