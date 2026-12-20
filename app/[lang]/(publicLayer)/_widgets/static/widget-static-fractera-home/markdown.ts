import { markdown as faqMarkdown } from "@/components/sections/section-faq/markdown"
import { homeWords, installWords } from "./words"

// The home for machines (the page's Markdown copy `/<lang>/index.md`, `llms-full.txt`): the same nine sections in the same order, in
// the same words; the install steps of «Get Fractera free» as a numbered list, the questions in the words of root's FAQ section.
const REPO = "https://github.com/Fractera/web4-node-starter-kit"

export function markdown(lang: string): string {
  const w = homeWords(lang)
  const install = installWords(lang)
  const pairs = (items: [string, string][]) => items.flatMap(([t, x]) => [`- **${t}** ${x}`])
  const out: string[] = [
    `# ${w.hero.title}`, "",
    w.hero.lead, "",
    w.hero.facts.join(" · "), "",
    `## ${w.hero.get}`, "",
    install.pcText, "",
    ...install.steps.map((step, i) => `${i + 1}. ${step}`), "",
    `[${install.github}](${REPO})`, "",
    `## ${w.benefits.label}`, "",
    ...w.benefits.items.flatMap(([t, x]) => [`### ${t}`, "", x, ""]),
    `## ${w.rhythm.title}`, "",
    ...w.rhythm.lead.flatMap((p) => [p, ""]),
    ...pairs(w.rhythm.items), "",
    `## ${w.does.label}`, "",
    ...w.does.items.map((x) => `- ${x}`), "",
    `## ${w.steps.title}`, "",
    ...w.steps.items.map(([t, x], i) => `${i + 1}. **${t}** ${x}`), "",
    `## ${w.yours.title}`, "",
    w.yours.lead, "",
    ...pairs(w.yours.items), "",
    `## ${w.compare.title}`, "",
    `| ${w.compare.cols.join(" | ")} |`,
    `| ${w.compare.cols.map(() => "---").join(" | ")} |`,
    ...w.compare.rows.map((r) => `| ${r.join(" | ")} |`), "",
    ...faqMarkdown({ title: w.faq.label, items: w.faq.items.map(([q, a]) => ({ q, a })) }), "",
    `## ${w.final.title}`, "",
    `[${w.final.get}](${REPO})`, "",
  ]
  return out.join("\n")
}
