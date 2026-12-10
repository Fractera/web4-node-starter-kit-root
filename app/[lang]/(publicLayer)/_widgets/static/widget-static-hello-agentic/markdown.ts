import { branchRoot, wordsIn } from "@/lib/page-tree"
import { helloWords } from "./words"
import { HOME_THEMES, HOME_ITEM_76, HOME_ITEM_76_TITLE } from "./home-copy"
import { aboutHeads, moreThemes, plain } from "./heads"

// The first screen for machines (Markdown copy of the page, llms-full.txt).
// English (root step 1-13): the H1 and the first paragraph are the page's meta title and description verbatim, then the 75
// first-screen phrases by theme (each phrase is the typewriter's own line), then item 76. Other languages keep the short copy.

/** The home's themes with their phrases, taken from the page's own words. */
export function homeThemes(lang: string): { title: string; items: { phrase: string; text: string }[] }[] {
  // Roma, Telegram 188: a language with its own themes of «read more» (`heads.ts`) gives those, item titles as the phrases
  const own = lang === "en" ? null : moreThemes(helloWords(lang).more.texts)
  if (own) return own.map((t) => ({ title: t.title, items: t.items.map((i) => ({ phrase: i.title, text: i.paras.join(" ") })) }))
  const phrases = helloWords(lang).typewriter.phrases
  return HOME_THEMES.map((t) => ({
    title: t.title,
    items: t.items.map(([n, text]) => ({ phrase: phrases[n - 1] ?? "", text })).filter((i) => i.phrase),
  }))
}

/** The first screen's static text (`hello.about`) as Markdown: paragraphs, the list as bullets. */
function aboutLines(about: ReturnType<typeof helloWords>["about"]): string[] {
  return about.flatMap((part) => (typeof part === "string" ? [part, ""] : [...part.list.map((x) => `- ${x}`), ""]))
}

export function markdown(lang: string): string {
  const w = helloWords(lang)
  // Roma, Telegram 188: a language whose text carries heading marks — its h1 and heads, the install link, then «read more» by theme
  const heads = aboutHeads(w.about)
  const themes = moreThemes(w.more.texts)
  if (lang !== "en" && heads) {
    const out: string[] = []
    for (const b of heads) {
      if (b.kind === "h1") out.push(`# ${b.text ? plain(b.text) : w.wordmark}`, "", ...(b.lead ? [b.lead, ""] : []))
      else if (b.kind === "h2") out.push(`## ${b.text}`, "", ...(b.body ? [b.body, ""] : []), ...(b.list.length ? [...b.list.map((x) => `- ${x}`), ""] : []))
      else out.push(b.text, "")
    }
    out.push(`[${w.cta.label}](${w.cta.href})`, "")
    for (const t of themes ?? []) {
      out.push(`## ${t.title}`, "")
      for (const i of t.items) out.push(`### ${i.title}`, "", ...i.paras.flatMap((p) => [p, ""]))
    }
    return out.join("\n")
  }
  if (lang !== "en") {
    const t = w.typewriter
    const titles = [...t.simple, ...t.phrases]
    const more = titles.flatMap((title, i) => [`## ${title}`, "", ...(w.more.texts[i] ? [w.more.texts[i], ""] : [])])
    return [`# ${w.wordmark}`, "", ...aboutLines(w.about), `[${w.cta.label}](${w.cta.href})`, "", ...more].join("\n")
  }
  const root = branchRoot("(publicLayer)")
  const page = root ? wordsIn(root, lang) : null
  const out: string[] = []
  if (page?.title) out.push(`# ${page.title}`, "")
  if (page?.description) out.push(page.description, "")
  out.push(...aboutLines(w.about), `[${w.cta.label}](${w.cta.href})`, "")
  for (const t of homeThemes(lang)) {
    out.push(`## ${t.title}`, "")
    for (const i of t.items) out.push(`### ${i.phrase}`, "", i.text, "")
  }
  out.push(`## ${HOME_ITEM_76_TITLE}`, "", ...HOME_ITEM_76.flatMap((p) => [p, ""]))
  return out.join("\n")
}
