// @local — the home's text as headings and descriptions (Roma, Telegram 188, 2026-12-10), read from the page data's own strings
import type { HelloAbout } from "./words"

// Roma 188: «Сделай пожалуйста красиво» — one h1, then heads of an h2 and its description; «read more» as themes (h2) of items (h3).
// The shape lives inside the strings the data already has, so every language keeps the shape check-data-langs holds (the same keys
// and list lengths as en.json): a string that starts with «# » is the page's h1 (its *words* take the accent), «## » an h2 whose
// description follows a blank line, «### » an item of «read more»; a plain string after an item is one more paragraph of it. A
// language whose strings carry no marks keeps the former look (en and the seven others until Roma has seen /ru).

export type AboutHead =
  | { kind: "h1"; text: string; lead: string }
  | { kind: "h2"; text: string; body: string; list: string[] }
  | { kind: "p"; text: string }

/** The first screen's heads, or null for a language whose text has no «# » line (it keeps the plain paragraphs). */
export function aboutHeads(about: HelloAbout): AboutHead[] | null {
  if (!about.some((part) => typeof part === "string" && part.startsWith("# "))) return null
  const out: AboutHead[] = []
  for (const part of about) {
    const last = out[out.length - 1]
    if (typeof part !== "string") {
      if (last?.kind === "h2") last.list.push(...part.list)
      continue
    }
    if (part.startsWith("# ")) out.push({ kind: "h1", text: part.slice(2).trim(), lead: "" })
    else if (part.startsWith("## ")) {
      const [title, ...rest] = part.slice(3).split(/\n\s*\n/)
      out.push({ kind: "h2", text: title.trim(), body: rest.join("\n\n").trim(), list: [] })
    } else if (last?.kind === "h1" && !last.lead) last.lead = part
    else out.push({ kind: "p", text: part })
  }
  return out
}

export type MoreTheme = { title: string; items: { title: string; paras: string[] }[] }

/** «Read more» as themes of items, or null for a language whose descriptions carry no «## » (it keeps one h2 per phrase). */
export function moreThemes(texts: string[]): MoreTheme[] | null {
  if (!texts[0]?.startsWith("## ")) return null
  const themes: MoreTheme[] = []
  for (const text of texts) {
    for (const chunk of text.split(/\n\s*\n/).map((c) => c.trim()).filter(Boolean)) {
      if (chunk.startsWith("## ")) themes.push({ title: chunk.slice(3).trim(), items: [] })
      else if (chunk.startsWith("### ")) themes[themes.length - 1]?.items.push({ title: chunk.slice(4).trim(), paras: [] })
      else themes[themes.length - 1]?.items.at(-1)?.paras.push(chunk)
    }
  }
  return themes
}

/** A line's *accented* words as parts: odd parts take the accent. */
export function accentParts(text: string): string[] {
  return text.split("*")
}

/** The same line for machines: the accent marks removed. */
export function plain(text: string): string {
  return text.replaceAll("*", "")
}
