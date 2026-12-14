# Google Form → LMS Registration Webhook (Apps Script)

`Code.gs` forwards Google Form submissions to the AVGOVA LMS backend.

## Backend endpoint

`POST {WEBHOOK_URL}` → `/api/registrations/webhook/google-form`

Auth: HMAC-SHA256 signature in the `x-avigenx-signature` header (the script
computes it from the request body + `WEBHOOK_SECRET`). The backend also accepts
`Authorization: Bearer <secret>`.

The endpoint is **idempotent** — duplicate submissions are safely ignored.

## Setup

1. Open the form-responses spreadsheet → **Extensions → Apps Script**.
2. Paste `Code.gs` into the script editor.
3. **Project Settings → Script Properties**, add:
   - `WEBHOOK_URL` = `https://avigenx-api.onrender.com/api/registrations/webhook/google-form`
   - `WEBHOOK_SECRET` = same value as `GOOGLE_FORM_WEBHOOK_SECRET` on the API
   - `WRITE_BACK_TO_SHEET` = `true` (optional; writes Student ID/status back)
4. Run **`installTrigger`** once and authorize permissions.
5. Submit a test entry; check **Executions** and the admin registrations page.

## What the script does

- `onFormSubmit` — sends each submission (all sheet columns as `fields` +
  `namedValues`, `responseId`, `sheetRowNumber`, `submittedAt`) to the webhook.
- `writeBackSyncStatus` — writes `LMS Sync Status`, `Student ID`,
  `Registration Status`, `LMS Account Status`, `Enrollment Status`,
  `Offer Letter`, `Invoice` back into the row.
- `retryFailedRows` — resubmits rows marked `FAILED: <code>`.
- `backfillExistingRegistrations` — safely replays all existing rows
  (backend dedupes already-imported ones).
- `doPost` — optional Drive PDF uploader web app (see comments in `Code.gs`).

## Field mapping

The backend mapper recognises common headers: name, email, phone/mobile
(incl. "Phone no"), domain/course, roll no, college, dates, paid amount,
payment details, consent.

**Temporary password = the student's phone number**; first login forces a
password change.
