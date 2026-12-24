import { OWN_PAGES, ownPageLang, type OwnPage } from "@/lib/menu/own-pages"
import { mdUrlFor } from "@/lib/seo/alternates"
import { nextWords } from "./words"

/** The same cards for machines: each leads to the Markdown copy of its page. */
export const markdown = (current: OwnPage | "architecture") => (lang: string) => {
  const l = ownPageLang(lang), w = nextWords(l)
  return ["", `## ${w.title}`, "", ...(["start", ...OWN_PAGES] as const).filter((x) => x !== current).map((x) => `- [${w.cards[x].title}](${mdUrlFor(l, x === "start" ? "" : `/${x}`)}): ${w.cards[x].text}`), ""].join("\n")
}
