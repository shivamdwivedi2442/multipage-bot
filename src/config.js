// © Shivam Coder
// Saari settings env se aati hain. Code me koi link ya key nahi hai.
import "dotenv/config";

export const TOKEN = process.env.BOT_TOKEN;

// Har language ki apni API (env me daalo)
export const LANGUAGES = {
  english: { label: "🇬🇧 English", url: process.env.API_ENGLISH },
  hindi: { label: "🇮🇳 Hindi", url: process.env.API_HINDI },
  hinglish: { label: "💬 Hinglish", url: process.env.API_HINGLISH },
};

export const STOP_LABEL = "⏹ Stop";

// Kitne second baad nayi shayari (env me INTERVAL_SECONDS se badal sakte ho)
const secs = Number(process.env.INTERVAL_SECONDS);
export const INTERVAL_MS = (Number.isFinite(secs) && secs >= 3 ? secs : 10) * 1000;

export function assertConfig() {
  if (!TOKEN) {
    console.error("BOT_TOKEN env me nahi mila.");
    process.exit(1);
  }
  const missing = Object.entries(LANGUAGES)
    .filter(([, l]) => !l.url)
    .map(([k]) => `API_${k.toUpperCase()}`);
  if (missing.length) {
    console.warn(`Warning: ye env set nahi hain, un languages ke button kaam nahi karenge: ${missing.join(", ")}`);
  }
}
