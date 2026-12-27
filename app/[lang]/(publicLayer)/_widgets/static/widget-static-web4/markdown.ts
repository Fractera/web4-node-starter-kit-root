import { lagrixHref, sponsorChat, web4Words } from "./words"

/** «Web4-A2A» for machines: the same words in reading order. */
export function markdown(lang: string): string {
  const w = web4Words(lang)
  return [
    `# ${w.h1}`, "", `**${w.gold}**`, "", w.lead, "", ...w.facts.map((f) => `- ${f}`), "",
    ...w.screens.flatMap((x) => [`## ${x.title}`, "", `*${x.gold}*`, "", x.text, "", ...x.facts.map(([name, text]) => `- **${name}.** ${text}`), ""]),
    `## ${w.sponsors.title}`, "", `*${w.sponsors.gold}*`, "", w.sponsors.text, "", `[${w.sponsors.button}](${sponsorChat(lang)})`, "",
    `## ${w.final.title}`, "", w.final.text, "", `[${w.final.button}](${lagrixHref(lang)})`, "",
  ].join("\n")
}
