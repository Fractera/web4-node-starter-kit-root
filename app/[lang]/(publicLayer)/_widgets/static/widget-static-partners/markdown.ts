import { mdUrlFor } from "@/lib/seo/alternates"
import { slugOf, type WayId } from "../widget-static-launch/ways"
import { partnerChat, partnerWords } from "./words"

/** The partner programme for machines: the same words in reading order. */
export function markdown(lang: string): string {
  const w = partnerWords(lang)
  return [
    `# ${w.h1}`, "", `**${w.gold}**`, "", w.lead, "", `**${w.rates.title}:**`, "", ...w.rates.rows.map(([sum, name, text, more, way]) => `- **${sum}. ${name}.** ${text} [${more}](${mdUrlFor(lang, `/launch/${slugOf(way as WayId)}`)})`), "",
    `## ${w.steps.title}`, "", ...w.steps.items.map(([name, text], i) => `${i + 1}. **${name}.** ${text}`), "",
    `## ${w.sum.title}`, "", `*${w.sum.gold}*`, "", `| ${w.sum.head.join(" | ")} |`, "|---|---|---|", ...w.sum.rows.map((r) => `| ${r.join(" | ")} |`), "",
    `## ${w.who.title}`, "", ...w.who.items.map(([name, text]) => `- **${name}.** ${text}`), "",
    `## ${w.faq.title}`, "", ...w.faq.items.flatMap(([q, text]) => [`### ${q}`, "", text, ""]),
    `## ${w.ask}`, "", w.window.text, "", `[${w.window.go}](${partnerChat(lang)})`, "",
  ].join("\n")
}
