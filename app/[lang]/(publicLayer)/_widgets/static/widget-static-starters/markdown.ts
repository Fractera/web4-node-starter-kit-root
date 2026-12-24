import { GIT, PARTS, partHref } from "./parts"
import { hubWords } from "./words"

// The same page for machines: the words in reading order, every link whole.
export function hubMarkdown(lang: string): string {
  const l = lang === "ru" ? "ru" : "en", w = hubWords(l)
  return [
    `# ${w.hero.h1}`, "", `> ${w.description}`, "", `**${w.hero.gold}**`, "", w.hero.lead, "", ...w.hero.facts.map((f) => `- ${f}`), "", w.hero.note, "",
    `## ${w.why.title}`, "", `*${w.why.gold}*`, "", ...w.why.text.flatMap((t) => [t, ""]),
    ...PARTS.flatMap((p) => {
      const t = w.parts[p.id]
      return [`## ${t.title}`, "", `*${t.gold}*`, "", t.text, "", `**${w.labels.inside}** «${t.ask}»`, "", `[${w.labels.more}](https://fractera.ai${partHref(p, l)}) · [${p.repo}](${GIT}${p.repo})`, ""]
    }),
    `## ${w.final.title}`, "", w.final.text, "",
  ].join("\n")
}
