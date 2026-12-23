import type { StepWords } from "../words"
import ru from "./day.ru.json"

/** The words of «planning the day» (Roma to the core, Telegram 1599). Its screens are Russian, so the section stands in the Russian home only: another language needs its own photographs of the Personal HQ
 *  and its own `tour.<lang>.json` first. */
export type DayWords = StepWords & { example: string; ground: string }

export const dayWords = (lang: string): DayWords | null => (lang === "ru" ? ru : null)
