import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The words of the page «Starters» in nine languages (Roma to the core, Telegram 1977, 1979; nine since 2004, 2005, 2026-12-24). The seven later ones are written in data/main-agent/starters-pages/hub of the node.
export type StartersHubWords = typeof en
export type PartId = keyof StartersHubWords["parts"]
export type GroupId = keyof StartersHubWords["groups"]

const WORDS: Record<string, StartersHubWords> = { en, ru, de, es, fr, it, pt, tr, zh }
export const hubWords = (lang: string): StartersHubWords => WORDS[lang] ?? en

/** A sentence in the quotation marks of its language. */
const MARKS: Record<string, [string, string]> = { ru: ["«", "»"], de: ["„", "“"], es: ["«", "»"], fr: ["«\u00a0", "\u00a0»"], it: ["«", "»"] }
export const quoted = (lang: string, text: string) => (MARKS[lang] ?? ["“", "”"]).join(text)
