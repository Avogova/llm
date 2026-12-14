/**
 * AVGOVA SOLUTIONS PRIVATE LIMITED – Google Form & Sheet Automated Enrollment Bridge
 *
 * Attach this script to the linked Form Responses Google Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1pjhdmJ-Bwx85tAAK-IP3eJz7ew1GZjqSD3HC2ZxlWBQ/edit?gid=1535523702
 *
 * Setup:
 * 1. Open Extensions -> Apps Script in the Google Sheet.
 * 2. Paste this file into Code.gs.
 * 3. In Project Settings -> Script Properties, set:
 *    - WEBHOOK_URL: https://avigenx-api.onrender.com/api/registrations/webhook/google-form
 *    - WEBHOOK_SECRET: <same value as GOOGLE_FORM_WEBHOOK_SECRET in Render API env>
 *    - WRITE_BACK_TO_SHEET: true
 * 4. Run installTrigger() once (or add an Installable Trigger: onFormSubmit / From spreadsheet / On form submit).
 */

function normalizeHeaderName_(header) {
  return String(header || "")
    .toLowerCase()
    .replace(/\u00a0/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function findFieldByPrefixes_(fields, prefixes) {
  var keys = Object.keys(fields || {});
  for (var p = 0; p < prefixes.length; p++) {
    var target = prefixes[p];
    for (var i = 0; i < keys.length; i++) {
      if (normalizeHeaderName_(keys[i]) === target) {
        var directVal = fields[keys[i]];
        if (directVal !== "" && directVal !== null && directVal !== undefined) {
          return directVal;
        }
      }
    }
  }
  for (var p2 = 0; p2 < prefixes.length; p2++) {
    var prefix = prefixes[p2];
    for (var j = 0; j < keys.length; j++) {
      var norm = normalizeHeaderName_(keys[j]);
      if (norm.indexOf(prefix) === 0 || norm.indexOf(prefix) !== -1) {
        var val = fields[keys[j]];
        if (val !== "" && val !== null && val !== undefined) {
          return val;
        }
      }
    }
  }
  return "";
}

function formatCellAsDdMmYyyy_(val, tz) {
  if (val instanceof Date && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, tz || Session.getScriptTimeZone() || "Asia/Kolkata", "dd/MM/yyyy");
  }
  return String(val === null || val === undefined ? "" : val).trim();
}

function onFormSubmit(e) {
  var props = PropertiesService.getScriptProperties();
  var webhookUrl = props.getProperty("WEBHOOK_URL");
  var webhookSecret = props.getProperty("WEBHOOK_SECRET");

  if (!webhookUrl || !webhookSecret) {
    Logger.log("Missing WEBHOOK_URL or WEBHOOK_SECRET in Script Properties.");
    return;
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tz = ss.getSpreadsheetTimeZone() || "Asia/Kolkata";
  var sheet = e && e.range ? e.range.getSheet() : ss.getSheetByName("Form Responses 1") || ss.getActiveSheet();
  var rowNumber = e && e.range ? e.range.getRow() : sheet.getLastRow();
  var lastCol = sheet.getLastColumn();
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var rowValues = sheet.getRange(rowNumber, 1, 1, lastCol).getValues()[0];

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

  var submittedAt = new Date().toISOString();
  var rawTs = findFieldByPrefixes_(fields, ["timestamp"]);
  if (rawTs) {
    var parsedTs = rawTs instanceof Date ? rawTs : new Date(rawTs);
    if (!isNaN(parsedTs.getTime())) {
      submittedAt = parsedTs.toISOString();
    }
  }

  var fullName = String(findFieldByPrefixes_(fields, ["full name", "student name", "name"]) || "").trim();
  var email = String(findFieldByPrefixes_(fields, ["email", "e mail"]) || "").trim().toLowerCase();
  var mobileNumber = String(findFieldByPrefixes_(fields, ["phone no", "phone number", "mobile number", "phone", "mobile"]) || "").trim();
  var rollNumber = String(findFieldByPrefixes_(fields, ["roll no", "roll number"]) || "").trim();
  var collegeName = String(findFieldByPrefixes_(fields, ["college name", "college"]) || "").trim();
  var collegeType = String(findFieldByPrefixes_(fields, ["collage type", "college type"]) || "").trim();
  var domain = String(findFieldByPrefixes_(fields, ["domain", "course"]) || "").trim();
  var startDate = formatCellAsDdMmYyyy_(findFieldByPrefixes_(fields, ["start date"]), tz);
  var duration = String(findFieldByPrefixes_(fields, ["duration"]) || "").trim();
  var paidAmount = findFieldByPrefixes_(fields, ["paid amount"]);

  var dedupeSeed = JSON.stringify({
    email: email,
    domain: domain,
    rollNumber: rollNumber,
    submittedAt: submittedAt,
    rowNumber: rowNumber
  });
  var hashHex = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, dedupeSeed)
    .map(function (b) { return ("0" + (b & 0xff).toString(16)).slice(-2); })
    .join("")
    .slice(0, 16);

  var payload = {
    responseId: responseId || ("sheet_row_" + rowNumber + "_" + hashHex),
    sheetRowNumber: rowNumber,
    submittedAt: submittedAt,
    fullName: fullName,
    email: email,
    mobileNumber: mobileNumber,
    rollNumber: rollNumber,
    collegeName: collegeName,
    collegeType: collegeType,
    domain: domain,
    startDate: startDate,
    duration: duration,
    paidAmount: paidAmount === "" ? undefined : paidAmount,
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

  try {
    var response = UrlFetchApp.fetch(webhookUrl, options);
    var statusCode = response.getResponseCode();
    var responseText = response.getContentText();
    Logger.log("AVGOVA LMS webhook row=" + rowNumber + " status=" + statusCode);

    writeBackSyncStatus(sheet, rowNumber, headers, statusCode, responseText);
  } catch (err) {
    Logger.log("AVGOVA LMS webhook fetch error on row=" + rowNumber + ": " + String(err));
    writeBackSyncStatus(sheet, rowNumber, headers, 0, JSON.stringify({ message: String(err) }));
  }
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
    Logger.log("writeBackSyncStatus error: " + String(err));
  }
}

/** Run once to install the onFormSubmit trigger programmatically (dedupes existing trigger). */
function installTrigger() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var existing = ScriptApp.getProjectTriggers();
  for (var i = 0; i < existing.length; i++) {
    if (existing[i].getHandlerFunction() === "onFormSubmit") {
      ScriptApp.deleteTrigger(existing[i]);
    }
  }
  ScriptApp.newTrigger("onFormSubmit")
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();
  Logger.log("Form-submit trigger installed for onFormSubmit.");
}

/**
 * Resubmits rows whose "LMS Sync Status" starts with FAILED.
 * Safe to run repeatedly — the LMS deduplicates by responseId/idempotencyKey.
 */
function retryFailedRows() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Form Responses 1") || ss.getActiveSheet();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var statusCol = headers.indexOf("LMS Sync Status");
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
 * Rows already marked "SYNCED" in "LMS Sync Status" are skipped; backend also
 * enforces idempotencyKey so duplicates are ignored.
 */
function backfillExistingRegistrations() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Form Responses 1") || ss.getActiveSheet();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var statusCol = headers.indexOf("LMS Sync Status");

  for (var r = 2; r <= lastRow; r++) {
    if (statusCol !== -1) {
      var syncStatus = String(sheet.getRange(r, statusCol + 1).getValue() || "").trim();
      if (syncStatus === "SYNCED") continue;
    }
    onFormSubmit({
      range: sheet.getRange(r, 1)
    });
    Utilities.sleep(400);
  }
}

/**
 * Optional Drive PDF Uploader Web App (for personal Gmail My Drive folders,
 * since Google Service Accounts have 0 GB personal My Drive quota).
 * Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.
 * Then set GOOGLE_DRIVE_APPS_SCRIPT_URL in Render env to the Web App URL.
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
