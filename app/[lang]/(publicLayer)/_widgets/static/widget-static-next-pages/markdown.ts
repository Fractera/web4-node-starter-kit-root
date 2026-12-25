import { ARCHITECTURE, BUILDING, ownPageLang } from "@/lib/menu/own-pages"
import { mdUrlFor } from "@/lib/seo/alternates"
import { nextCards, nextWords, type NextCard } from "./words"

/** The language a card's page is written in, and its path. */
const place = (x: NextCard, l: string): [string, string] => [l, x === "start" ? "" : `/${x === "architecture" ? ARCHITECTURE : x === "building" ? BUILDING : x}`]

/** The same cards for machines: each leads to the Markdown copy of its page. */
export const markdown = (current: Exclude<NextCard, "start">) => (lang: string) => {
  const l = ownPageLang(lang), w = nextWords(l)
  return ["", `## ${w.title}`, "", ...nextCards(l, current).map((x) => `- [${w.cards[x].title}](${mdUrlFor(...place(x, l))}): ${w.cards[x].text}`), ""].join("\n")
}
