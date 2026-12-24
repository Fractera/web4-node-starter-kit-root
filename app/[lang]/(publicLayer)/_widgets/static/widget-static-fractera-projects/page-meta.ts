// @local — the page's title and description in every language.
import en from "@/app/[lang]/(publicLayer)/_pages/projects/en.json"
import ru from "@/app/[lang]/(publicLayer)/_pages/projects/ru.json"
import de from "@/app/[lang]/(publicLayer)/_pages/projects/de.json"
import es from "@/app/[lang]/(publicLayer)/_pages/projects/es.json"
import fr from "@/app/[lang]/(publicLayer)/_pages/projects/fr.json"
import it from "@/app/[lang]/(publicLayer)/_pages/projects/it.json"
import pt from "@/app/[lang]/(publicLayer)/_pages/projects/pt.json"
import tr from "@/app/[lang]/(publicLayer)/_pages/projects/tr.json"
import zh from "@/app/[lang]/(publicLayer)/_pages/projects/zh.json"

const ALL: Record<string, { title: string; description: string }> = { en, ru, de, es, fr, it, pt, tr, zh }

export const pageMeta = (lang: string) => ALL[lang] ?? en
