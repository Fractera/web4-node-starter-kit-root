import { PARTS, placeLabel, type Place } from "./parts"
import { archLang, archWords } from "./words"

// The same page for machines (the Markdown copy and llms-full.txt): the words in reading order, every link whole.
export function markdown(lang: string): string {
  const l = archLang(lang), w = archWords(l), L = w.labels
  const links = (list: Place[]) => list.map(([label, to]) => `[${placeLabel(label, l)}](${to.startsWith("http") ? to : `https://fractera.ai${to.replace("{lang}", l)}`})`).join(", ")
  return [
    `# ${w.hero.h1}`, "", `**${w.hero.gold}**`, "", w.hero.lead, "", ...w.hero.facts.map((f) => `- ${f}`), "", w.hero.note, "",
    ...PARTS.flatMap((p) => {
      const t = w.sections[p.id]
      return [`## ${t.title}`, "", `*${t.gold}*`, "", `**${L.how}.** ${t.how}`, "", `**${L.check}.** ${t.check} ${links(p.check)}`, "", `**${L.take}.** ${t.take} ${links(p.take)}`, "", `**${L.limit}.** ${t.limit}`, ""]
    }),
    ...[w.limits, w.faq].flatMap((x) => [`## ${x.title}`, "", ...x.items.flatMap(([a, b]) => [`### ${a}`, "", b, ""])]),
    `## ${w.final.title}`, "", w.final.text, "",
  ].join("\n")
}
