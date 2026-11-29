// © Shivam Coder
import { LANGUAGES } from "./config.js";
import { extract } from "./extract.js";

export async function fetchShayari(lang) {
  const url = LANGUAGES[lang]?.url;
  if (!url) throw new Error(`API_${lang.toUpperCase()} env me set nahi hai`);

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`API status ${res.status}`);

  const raw = await res.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    data = raw; // plain text API
  }

  const s = extract(data);
  if (!s?.text) throw new Error("API se shayari nahi mili");
  return s;
}

export function formatShayari({ text, author }) {
  const msg = author ? `${text}\n\n— ${author}` : text;
  return msg.length > 4000 ? msg.slice(0, 3990) + "…" : msg; // Telegram limit 4096
}
