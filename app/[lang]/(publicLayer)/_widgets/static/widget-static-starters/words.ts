import en from "./words-en.json"
import ru from "./words-ru.json"

// The words of the page «Starters» (Roma to the core, Telegram 1977, 1979, 2026-12-24): English and Russian, the other languages are led to the English page (next.config.ts).
export type StartersHubWords = typeof en
export type PartId = keyof StartersHubWords["parts"]
export type GroupId = keyof StartersHubWords["groups"]

export const hubWords = (lang: string): StartersHubWords => (lang === "ru" ? ru : en)
