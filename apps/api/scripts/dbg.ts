import { getGoogleAccessToken, getGoogleServiceAccountCredentials } from "../src/services/google-auth.service";
async function main() {
  const creds = getGoogleServiceAccountCredentials();
  console.log("SA email:", creds?.client_email);
  const token = await getGoogleAccessToken(["https://www.googleapis.com/auth/spreadsheets.readonly"]);
  const r = await fetch("https://sheets.googleapis.com/v4/spreadsheets/1pjhdmJ-Bwx85tAAK-IP3eJz7ew1GZjqSD3HC2ZxlWBQ?fields=sheets.properties", { headers: { Authorization: `Bearer ${token}` } });
  console.log(r.status, (await r.text()).slice(0, 500));
}
main().catch(console.error);
