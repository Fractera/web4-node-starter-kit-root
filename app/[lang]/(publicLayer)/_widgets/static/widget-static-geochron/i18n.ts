// @local — the page's words in the languages other than English and Russian (written by data/main-agent/pages-port); a word that is not here stays English.
import de from "./i18n/de.json"
import es from "./i18n/es.json"
import fr from "./i18n/fr.json"
import it from "./i18n/it.json"
import pt from "./i18n/pt.json"
import tr from "./i18n/tr.json"
import zh from "./i18n/zh.json"

export const TR: Record<string, unknown> = { de, es, fr, it, pt, tr, zh }
