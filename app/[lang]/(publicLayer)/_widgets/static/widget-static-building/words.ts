import { ownPageLang } from "@/lib/menu/own-pages"
import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The words of the page «Building» (Roma to the core, Telegram 2079; all nine languages since 2131, 2026-12-25). The seven later ones are written in data/main-agent/build-page/langs of the node; the documents of the page stay in English and Russian.
export type BuildWords = typeof en
export type PartId = keyof BuildWords["sections"]

const WORDS: Record<string, BuildWords> = { en, ru, de, es, fr, it, pt, tr, zh }
export const buildWords = (lang: string): BuildWords => WORDS[lang] ?? en
export const buildLang = ownPageLang
