import { getGoogleAccessToken } from "../src/services/google-auth.service";
import { env } from "../src/config/env";

async function main() {
  const token = await getGoogleAccessToken([
    "https://www.googleapis.com/auth/spreadsheets.readonly",
  ]);
  const id = env.googleSpreadsheetId;
  const meta = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${id}?fields=sheets.properties`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const metaJson = (await meta.json()) as {
    sheets?: { properties?: { sheetId?: number; title?: string } }[];
  };
  console.log("TABS:", JSON.stringify(metaJson.sheets?.map((s) => s.properties)));
  const gid = String(env.googleSpreadsheetGid);
  const sheet = (metaJson.sheets || []).find(
    (s) => String(s.properties?.sheetId) === gid,
  ) || metaJson.sheets?.[0];
  const tab = sheet?.properties?.title;
  console.log("USING TAB:", tab);
  if (!tab) return;

  const read = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent(`'${tab}'!A1:ZZ`)}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const data = (await read.json()) as { values?: string[][] };
  const values = data.values || [];
  console.log("ROWS:", values.length);
  for (const row of values.slice(0, 30)) {
    console.log(JSON.stringify(row));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
