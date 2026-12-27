import ru from "./words-ru.json"

// The partner programme (Roma to the core, Telegram 2607, 2627, 2026-12-27): half of 150 dollars for whoever brings a client. Russian first, the nine languages after his word.
export type PartnerWords = typeof ru
const WORDS: Record<string, PartnerWords> = { ru }
export const partnerWords = (lang: string): PartnerWords => WORDS[lang] ?? ru

/** His own order (2607): the request goes to the chat, the Russian one on the Russian page. */
export const partnerChat = (lang: string) => `https://t.me/claude_ai_agents_in_telegram${lang === "ru" ? "_ru" : ""}`
