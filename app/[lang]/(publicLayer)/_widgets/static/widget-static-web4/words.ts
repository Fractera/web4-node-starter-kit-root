import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The words of the page «Web4-A2A», /<lang>/web4-a2a (Roma to the core, Telegram 2618, 2622, 2026-12-27: Russian first; in nine languages since 2701, translated from the Russian by Claude Sonnet — the core's data/main-agent/web4-a2a/i18n).
// Every fact is taken from lagrix.dev (home, discovery, reputation, network, technology, web2-payments), read on 2026-12-27.
export type Web4Words = typeof ru
const WORDS: Record<string, Web4Words> = { de, en, es, fr, it, pt, ru, tr, zh }
export const web4Words = (lang: string): Web4Words => WORDS[lang] ?? en

/** The chat where sponsors write, Roma's own order (2618, 2607): the Russian one on the Russian page. */
export const sponsorChat = (lang: string) => `https://t.me/claude_ai_agents_in_telegram${lang === "ru" ? "_ru" : ""}`
/** Roma's second project. A plain link: it passes weight, so never `nofollow` here (2618). */
export const lagrixHref = (lang: string) => `https://lagrix.dev/${lang === "ru" ? "ru" : "en"}`
