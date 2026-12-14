import { getGoogleAccessToken } from "../src/services/google-auth.service";
const SHEET_ID = "1pjhdmJ-Bwx85tAAK-IP3eJz7ew1GZjqSD3HC2ZxlWBQ";
const GID = "1535523702";
async function main() {
  const token = await getGoogleAccessToken(["https://www.googleapis.com/auth/spreadsheets.readonly"]);
  const meta = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}?fields=sheets.properties`, { headers: { Authorization: `Bearer ${token}` } });
  if (!meta.ok) { console.log("META", meta.status, (await meta.text()).slice(0,300)); return; }
  const metaJson = (await meta.json()) as { sheets?: { properties?: { sheetId?: number; title?: string } }[] };
  const sheet = (metaJson.sheets || []).find((s) => String(s.properties?.sheetId) === GID) || metaJson.sheets?.[0];
  const tab = sheet?.properties?.title;
  console.log("TAB:", tab, "ALL:", JSON.stringify(metaJson.sheets?.map(s=>s.properties?.title)));
  if (!tab) return;
  const read = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(`'${tab}'!A1:ZZ`)}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!read.ok) { console.log("READ", read.status, (await read.text()).slice(0,300)); return; }
  const data = (await read.json()) as { values?: string[][] };
  const values = data.values || [];
  console.log("ROWS:", values.length);
  values.slice(0, 25).forEach((r) => console.log(JSON.stringify(r)));
}
main().catch(console.error);
