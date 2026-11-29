// © Shivam Coder
import TelegramBot from "node-telegram-bot-api";
import { TOKEN, assertConfig } from "./src/config.js";
import { registerHandlers } from "./src/handlers.js";

assertConfig();

const bot = new TelegramBot(TOKEN, { polling: true });
registerHandlers(bot);

console.log("Shayari bot chal raha hai (English / Hindi / Hinglish)...");
