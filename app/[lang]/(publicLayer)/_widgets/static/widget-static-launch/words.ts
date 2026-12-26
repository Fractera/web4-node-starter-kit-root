import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The words of the page «Launch», /<lang>/launch (Roma to the core, Telegram 2179-2369, 2026-12-25). He read and accepted the Russian ones (2360); the other eight are written from them.
export type LaunchWords = typeof en
const WORDS: Record<string, LaunchWords> = { en, ru, de, es, fr, it, pt, tr, zh }
export const launchWords = (lang: string): LaunchWords => WORDS[lang] ?? en
export { dollars, FIRST, PLANS, speed, TOGETHER } from "./plans"
