// © Shivam Coder
// Kisi bhi API ke response se shayari ka text + author nikalta hai.

const TEXT_KEYS = ["content", "shayari", "shayri", "quote", "text", "message", "body", "sher", "poem"];
const AUTHOR_KEYS = ["author", "writer", "poet", "by"];

const pick = (obj, keys) => {
  for (const k of keys) {
    if (typeof obj[k] === "string" && obj[k].trim()) return obj[k].trim();
  }
  return null;
};

export function extract(data) {
  if (typeof data === "string") {
    const t = data.trim();
    return t ? { text: t, author: null } : null;
  }

  if (Array.isArray(data)) {
    return data.length ? extract(data[Math.floor(Math.random() * data.length)]) : null;
  }

  if (data && typeof data === "object") {
    // PoetryDB style: { title, author, lines: [...] } -> poem me se 2-4 lines
    if (Array.isArray(data.lines)) {
      const lines = data.lines.map((l) => String(l).trim()).filter(Boolean);
      if (!lines.length) return null;
      const n = Math.min(lines.length, 2 + Math.floor(Math.random() * 3));
      const start = Math.floor(Math.random() * (lines.length - n + 1));
      return { text: lines.slice(start, start + n).join("\n"), author: pick(data, AUTHOR_KEYS) };
    }

    const text = pick(data, TEXT_KEYS);
    if (text) return { text, author: pick(data, AUTHOR_KEYS) };

    // nested: { data: ... } / { result: [...] }
    for (const k of ["data", "result", "results", "quote", "shayari"]) {
      if (data[k] !== undefined && typeof data[k] !== "string") {
        const inner = extract(data[k]);
        if (inner) return inner;
      }
    }

    // aakhri koshish: pehli lambi string value
    for (const v of Object.values(data)) {
      if (typeof v === "string" && v.trim().length > 10) return { text: v.trim(), author: null };
    }
  }
  return null;
}
