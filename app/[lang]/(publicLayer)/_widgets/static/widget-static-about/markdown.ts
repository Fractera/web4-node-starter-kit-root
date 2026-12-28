import { partnerChat } from "../widget-static-partners/words"
import { aboutWords } from "./words"

/** The page «About» for machines: the same words in reading order. */
export function markdown(lang: string): string {
  const w = aboutWords(lang), c = w.company
  return [
    `# ${w.h1}`, "",
    ...w.people.flatMap((p) => [`## ${p.name}`, "", `${p.role}. ${p.place}`, "", ...p.facts.map((f) => `- ${f}`), ""]),
    `## ${c.title}`, "", `- **${c.name[0]}:** ${c.name[1]}`, `- **${c.address[0]}:** ${c.address[1]}`, `- **${c.mail[0]}:** [${c.mail[1]}](mailto:${c.mail[1]})`, `- **${c.chat[0]}:** [${c.chat[1]}](${partnerChat(lang)})`, "",
  ].join("\n")
}
