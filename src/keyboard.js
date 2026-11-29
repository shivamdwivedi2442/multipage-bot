// © Shivam Coder
// Message box ke neeche wale buttons
import { LANGUAGES, STOP_LABEL } from "./config.js";

export const KEYBOARD = {
  reply_markup: {
    keyboard: [
      [{ text: LANGUAGES.english.label }, { text: LANGUAGES.hindi.label }],
      [{ text: LANGUAGES.hinglish.label }, { text: STOP_LABEL }],
    ],
    resize_keyboard: true,
    is_persistent: true,
  },
};

// Button ka text -> language key (english / hindi / hinglish)
export function langFromLabel(text) {
  return Object.keys(LANGUAGES).find((k) => LANGUAGES[k].label === text) || null;
}
