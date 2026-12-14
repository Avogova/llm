import { getGoogleAccessToken } from "./src/services/google-auth.service";

const SHEET_ID = "1pjhdmJ-Bwx85tAAK-IP3eJz7ew1GZjqSD3HC2ZxlWBQ";
const GID = "1535523702";

async function main() {
  const token = await getGoogleAccessToken(["https://www.googleapis.com/auth/spreadsheets"]);
  const meta = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}?fields=sheets.properties`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (!meta.ok) { console.log("META FAIL", meta.status, await meta.text()); return; }
  const mj = await meta.json();
  const sheets = mj.sheets || [];
  console.log("TABS:", sheets.map((s: any) => `${s.properties.title} (gid=${s.properties.sheetId})`).join(" | "));
  const target = sheets.find((s: any) => String(s.properties.sheetId) === GID) || sheets[0];
  const tab = target.properties.title;
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(`'${tab}'!A1:ZZ`)}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (!res.ok) { console.log("READ FAIL", res.status, await res.text()); return; }
  const j = await res.json();
  const rows = j.values || [];
  console.log("ROWS:", rows.length);
  console.log("HEADERS:", JSON.stringify(rows[0]));
  rows.slice(1, 20).forEach((r: string[], i: number) => console.log(i + 2, JSON.stringify(r)));
}
main().catch((e) => { console.error(e); process.exit(1); });
