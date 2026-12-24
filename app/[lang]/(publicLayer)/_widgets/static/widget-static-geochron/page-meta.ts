// @local — the page's title and description in every language.
import en from "@/app/[lang]/(publicLayer)/_pages/geochron/en.json"
import ru from "@/app/[lang]/(publicLayer)/_pages/geochron/ru.json"
import de from "@/app/[lang]/(publicLayer)/_pages/geochron/de.json"
import es from "@/app/[lang]/(publicLayer)/_pages/geochron/es.json"
import fr from "@/app/[lang]/(publicLayer)/_pages/geochron/fr.json"
import it from "@/app/[lang]/(publicLayer)/_pages/geochron/it.json"
import pt from "@/app/[lang]/(publicLayer)/_pages/geochron/pt.json"
import tr from "@/app/[lang]/(publicLayer)/_pages/geochron/tr.json"
import zh from "@/app/[lang]/(publicLayer)/_pages/geochron/zh.json"

const ALL: Record<string, { title: string; description: string }> = { en, ru, de, es, fr, it, pt, tr, zh }

export const pageMeta = (lang: string) => ALL[lang] ?? en
