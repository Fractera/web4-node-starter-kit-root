import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The page «About» (Roma to the core, Telegram 2953, 2960, 2026-12-28): the two co-founders in his own words and the details of the company. Nine languages; the source is the core's data/main-agent/about-page/langs.py.
export type AboutWords = typeof ru
const WORDS: Record<string, AboutWords> = { de, en, es, fr, it, pt, ru, tr, zh }
export const aboutWords = (lang: string): AboutWords => WORDS[lang] ?? en
