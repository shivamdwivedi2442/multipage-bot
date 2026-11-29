// © Shivam Coder
import { LANGUAGES, STOP_LABEL } from "./config.js";
import { KEYBOARD, langFromLabel } from "./keyboard.js";
import { fetchShayari, formatShayari } from "./shayariService.js";
import { startStream, stopStream, isRunning, currentLang } from "./streamManager.js";

export function registerHandlers(bot) {
  async function sendShayari(chatId, lang) {
    try {
      const s = await fetchShayari(lang);
      // Stop ya language change ke baad purani in-flight shayari na bhejo
      if (currentLang(chatId) !== lang) return;
      await bot.sendMessage(chatId, formatShayari(s), KEYBOARD);
    } catch (err) {
      const code = err?.response?.statusCode;
      if (code === 403 || code === 400) {
        stopStream(chatId); // user ne bot block kiya / chat band
        return;
      }
      console.error(`[${lang}] shayari error:`, err.message);
    }
  }

  async function handleLanguage(chatId, lang) {
    if (!LANGUAGES[lang].url) {
      await bot.sendMessage(
        chatId,
        `${LANGUAGES[lang].label} ki API abhi set nahi hai (admin ko env me API_${lang.toUpperCase()} daalna hai).`,
        KEYBOARD
      );
      return;
    }

    const wasRunning = isRunning(chatId);
    startStream(chatId, lang, () => sendShayari(chatId, lang));

    await bot.sendMessage(
      chatId,
      wasRunning ? `${LANGUAGES[lang].label} shayari shuru ❤️` : "I love you ❤️",
      KEYBOARD
    );
    await sendShayari(chatId, lang); // pehli shayari turant
  }

  async function handleStop(chatId) {
    const was = stopStream(chatId);
    await bot.sendMessage(
      chatId,
      was ? "Band kar diya. Phir se shuru karne ke liye koi language dabao 👇" : "Abhi kuch chal nahi raha. Language dabao 👇",
      KEYBOARD
    );
  }

  bot.onText(/^\/start(?:@\w+)?$/, (msg) =>
    bot.sendMessage(msg.chat.id, "Kaunsi shayari chahiye? Neeche se chuno 👇", KEYBOARD)
  );
  bot.onText(/^\/stop(?:@\w+)?$/, (msg) => handleStop(msg.chat.id));

  // Buttons dabane par Telegram wahi text bhejta hai
  bot.on("message", (msg) => {
    const chatId = msg.chat.id;
    if (msg.text === STOP_LABEL) return handleStop(chatId);
    const lang = langFromLabel(msg.text);
    if (lang) handleLanguage(chatId, lang);
  });

  bot.on("polling_error", (err) => console.error("polling_error:", err.message));
}
