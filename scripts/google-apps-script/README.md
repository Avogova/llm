# Google Form → LMS Registration Webhook (Apps Script)

`Code.gs` forwards submissions from the new Google Form (`AVGOVA SOLUTIONS course  allotment `, tab `Form Responses 1`) to the AVGOVA LMS Render API.

## Backend endpoint

`POST {WEBHOOK_URL}` → `https://avigenx-api.onrender.com/api/registrations/webhook/google-form`

Auth: HMAC-SHA256 signature in the `x-avigenx-signature` header computed from the JSON request body + `WEBHOOK_SECRET` (or `Authorization: Bearer <secret>`).

The endpoint is **idempotent** — duplicate submissions are safely ignored.

## Setup

1. Open the linked response spreadsheet (`Form Responses 1`) → **Extensions → Apps Script**.
2. Paste `Code.gs` into the script editor.
3. **Project Settings → Script Properties**, add:
   - `WEBHOOK_URL` = `https://avigenx-api.onrender.com/api/registrations/webhook/google-form`
   - `WEBHOOK_SECRET` = same value as `GOOGLE_FORM_WEBHOOK_SECRET` on the Render API
   - `WRITE_BACK_TO_SHEET` = `true`
4. Run **`installTrigger`** once and authorize permissions (remove any legacy `onFormSubmit` triggers from old scripts).
5. Submit a test entry; check **Executions**, `LMS Sync Status` in the sheet, and `/admin/registrations/`.

## Mapped Google Form fields

| Google Form Question | Backend Field |
| --- | --- |
| Full name | `fullName` |
| Email | `email` |
| Phone no | `mobileNumber` |
| Roll No. | `rollNumber` |
| College Name | `collegeName` |
| Collage Type | `collegeType` |
| Domain | `domain` |
| Start Date (`dd/mm/yyyy`) | `startDate` |
| Duration (numbers only) | `duration` / `courseDuration` |
| Paid amount | `paidAmount` |

## Account & Credential Flow

- New registrations with `Phone no` receive an `ACTIVE` student account with a **cryptographically generated one-time temporary password** (bcrypt-hashed, emailed securely) and mandatory password change on first login (`mustChangePassword: true` → `/change-password/`).
- Registrations without a phone number fall back to `PENDING_ACTIVATION` with an email OTP activation link (`/activate-account/`).
