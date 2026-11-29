// © Shivam Coder
// Har chat ka apna timer. Ek chat ka Stop dusri chat ko affect nahi karta.
import { INTERVAL_MS } from "./config.js";

const streams = new Map(); // chatId -> { timer, lang }

export const isRunning = (chatId) => streams.has(chatId);
export const currentLang = (chatId) => streams.get(chatId)?.lang ?? null;

export function startStream(chatId, lang, tick) {
  stopStream(chatId); // language badalne par purana timer band
  streams.set(chatId, { lang, timer: setInterval(tick, INTERVAL_MS) });
}

export function stopStream(chatId) {
  const s = streams.get(chatId);
  if (!s) return false;
  clearInterval(s.timer);
  streams.delete(chatId);
  return true;
}
