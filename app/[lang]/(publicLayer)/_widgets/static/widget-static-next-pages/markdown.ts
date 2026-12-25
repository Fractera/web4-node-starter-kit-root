import { ARCHITECTURE, BUILDING, ownPageLang, SKILL_PAGE_LANGS, type OwnPage } from "@/lib/menu/own-pages"
import { mdUrlFor } from "@/lib/seo/alternates"
import { NEXT_CARDS, nextWords, type NextCard } from "./words"

/** The language a card's page is written in, and its path. */
const place = (x: NextCard, l: string): [string, string] => [x === "architecture" || x === "building" ? (SKILL_PAGE_LANGS.includes(l) ? l : "en") : l, x === "start" ? "" : `/${x === "architecture" ? ARCHITECTURE : x === "building" ? BUILDING : x}`]

/** The same cards for machines: each leads to the Markdown copy of its page. */
export const markdown = (current: OwnPage | "building" | "architecture" | "starters") => (lang: string) => {
  const l = ownPageLang(lang), w = nextWords(l)
  return ["", `## ${w.title}`, "", ...NEXT_CARDS.filter((x) => x !== current).map((x) => `- [${w.cards[x].title}](${mdUrlFor(...place(x, l))}): ${w.cards[x].text}`), ""].join("\n")
}
