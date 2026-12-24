import { SKILL_PAGE_LANGS } from "@/lib/menu/own-pages"
import en from "./words-en.json"
import ru from "./words-ru.json"

// The words of the page «Architecture» (Roma to the core, Telegram 1751, 1771, 1780, 2026-12-24): English and Russian, the other languages are led to the English page.
export type ArchWords = typeof en
export type PartId = keyof ArchWords["sections"]

export const archWords = (lang: string): ArchWords => (lang === "ru" ? ru : en)
export const archLang = (lang: string) => (SKILL_PAGE_LANGS.includes(lang) ? lang : "en")
