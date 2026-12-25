import { SKILL_PAGE_LANGS } from "@/lib/menu/own-pages"
import en from "./words-en.json"
import ru from "./words-ru.json"

// The words of the page «Building» (Roma to the core, Telegram 2079, 2026-12-25): English and Russian, the other languages are led to the English page.
export type BuildWords = typeof en
export type PartId = keyof BuildWords["sections"]

export const buildWords = (lang: string): BuildWords => (lang === "ru" ? ru : en)
export const buildLang = (lang: string) => (SKILL_PAGE_LANGS.includes(lang) ? lang : "en")
