import { BUILDING, docLang } from "@/lib/menu/own-pages"
import { PARTS } from "./parts"
import { buildLang, buildWords } from "./words"

// The same page for machines (the Markdown copy and llms-full.txt): the words in reading order, every link whole.
export function markdown(lang: string): string {
  const l = buildLang(lang), w = buildWords(l), L = w.labels
  return [
    `# ${w.hero.h1}`, "", `**${w.hero.gold}**`, "", w.hero.lead, "", ...w.hero.facts.map((f) => `- ${f}`), "", w.hero.note, "",
    ...PARTS.flatMap((p) => {
      const t = w.sections[p.id]
      return [`## ${t.title}`, "", `*${t.gold}*`, "", `**${L.how}.** ${t.how}`, "", `**${L.gives}.** ${t.gives}`, "", `**${L.limit}.** ${t.limit}`, "", `[${L.more}: ${t.title}](https://fractera.ai/${docLang(l)}/${BUILDING}/${p.slug})${p.soon ? ` (${L.soon})` : ""}`, ""]
    }),
    `## ${w.faq.title}`, "", ...w.faq.items.flatMap(([a, b]) => [`### ${a}`, "", b, ""]),
    `## ${w.final.title}`, "", w.final.text, "",
  ].join("\n")
}
