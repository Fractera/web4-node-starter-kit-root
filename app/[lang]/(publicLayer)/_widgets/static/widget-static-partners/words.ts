import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The partner programme (Roma to the core, Telegram 2607, 2627, 2026-12-27): 10 dollars for every client of the Personal HQ and nothing else (2871, 2892). Nine languages since 2718, translated from the Russian by Claude Sonnet (the core's data/main-agent/partners/i18n).
export type PartnerWords = typeof ru
const WORDS: Record<string, PartnerWords> = { de, en, es, fr, it, pt, ru, tr, zh }
export const partnerWords = (lang: string): PartnerWords => WORDS[lang] ?? en

/** His own order (2607): the request goes to the chat, the Russian one on the Russian page. */
export const partnerChat = (lang: string) => `https://t.me/claude_ai_agents_in_telegram${lang === "ru" ? "_ru" : ""}`
