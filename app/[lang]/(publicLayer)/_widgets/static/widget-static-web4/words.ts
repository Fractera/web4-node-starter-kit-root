import ru from "./words-ru.json"

// The words of the page «Web4-A2A», /<lang>/web4-a2a (Roma to the core, Telegram 2618, 2622, 2026-12-27: Russian first, he reads the whole page live, the nine languages after that).
// Every fact is taken from lagrix.dev (home, discovery, reputation, network, technology, web2-payments), read on 2026-12-27.
export type Web4Words = typeof ru
const WORDS: Record<string, Web4Words> = { ru }
export const web4Words = (lang: string): Web4Words => WORDS[lang] ?? ru

/** The chat where sponsors write, Roma's own order (2618, 2607): the Russian one on the Russian page. */
export const sponsorChat = (lang: string) => `https://t.me/claude_ai_agents_in_telegram${lang === "ru" ? "_ru" : ""}`
/** Roma's second project. A plain link: it passes weight, so never `nofollow` here (2618). */
export const lagrixHref = (lang: string) => `https://lagrix.dev/${lang === "ru" ? "ru" : "en"}`
