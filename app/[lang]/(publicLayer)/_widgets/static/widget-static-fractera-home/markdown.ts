import { markdown as faqMarkdown } from "@/components/sections/section-faq/markdown"
import { googleHref } from "./ask/google"
import { dayWords } from "./day/words"
import { buildingHref, ownPageHref, OWN_PAGES } from "@/lib/menu/own-pages"
import { getAppConfig } from "@/config/app-config"
import { buildingLine, linkWords } from "../widget-static-next-pages/words"
import { priced } from "../widget-static-launch/plans"
import { wayHref } from "../widget-static-launch/ways"
import { launchWords } from "../widget-static-launch/words"
import { homeWords, installWords, type StepWords } from "./words"

// The home for machines (the page's Markdown copy `/<lang>/index.md`, `llms-full.txt`): the same sections in the same order, in the
// same words; the install steps of «Get Fractera free» as a numbered list, the questions in the words of root's FAQ section.
const REPO = "https://github.com/Fractera/web4-node-starter-kit"

export function markdown(lang: string): string {
  const w = homeWords(lang)
  const install = installWords(lang)
  const day = dayWords(lang)
  const pairs = (items: [string, string][]) => items.flatMap(([t, x]) => [`- **${t}** ${x}`])
  const under = (sub?: string) => (sub ? [sub, ""] : [])
  const screen = (st: StepWords) => [`## ${st.title}`, "", ...under(st.sub), `### ${w.screens.how}`, "", st.how, "", `### ${w.screens.gain}`, "", st.gain, "", `${w.screens.example} ${st.recipe}`, ""]
  const out: string[] = [
    `# ${w.hero.title}`, "",
    w.hero.lead, "",
    // the green key of the first screen (Roma to the core, 2972, 2984)
    `**[${w.hero.fast}](${(getAppConfig().url ?? "").replace(/\/+$/, "")}${wayHref(lang, "hq")})** · ${priced(launchWords(lang).hub.ways.hq.price, lang)}`, "",
    w.hero.facts.join(" · "), "",
    // the first question of the FAQ leads the machine copy too (Roma to the core, 3117: «чтобы этот ответ не затерялся»)
    ...w.faq.items.slice(0, 1).flatMap(([q, a]) => [`## ${q}`, "", a, ""]),
    `## ${w.hero.get}`, "",
    install.pcText, "",
    ...install.steps.map((step, i) => `${i + 1}. ${step}`), "",
    `[${install.github}](${REPO})`, "",
    ...[w.matter, w.site, w.content, w.posts, w.rivals, w.proactive, w.browser, w.mail, ...(day ? [day] : []), w.market].flatMap(screen),
    w.market.caption ?? "", "",
    ...screen(w.network), w.network.caption ?? "", "",
    ...screen({ ...w.architecture.hero, kicker: "", title: w.architecture.hero.h1, sub: w.architecture.hero.gold }),
    ...pairs(Object.values(w.architecture.board.notes).map(({ name, text }): [string, string] => [name, text])), "",
    w.architecture.board.caption, w.architecture.hero.caption, "",
    ...screen(w.team), w.team.caption ?? "", "",
    ...screen(w.talk),
    `## ${w.benefits.label}`, "", ...under(w.benefits.sub),
    ...w.benefits.items.flatMap(([t, x]) => [`### ${t}`, "", x, ""]),
    `## ${w.yours.title}`, "", ...under(w.yours.sub),
    w.yours.lead, "",
    `| | ${w.yours.places.join(" | ")} |`, "|---|---|---|",
    ...w.yours.rows.map(([what, winner, home, server]) => `| ${what} | ${winner === "home" ? "+" : "−"} ${home} | ${winner === "server" ? "+" : "−"} ${server} |`), "",
    w.yours.end, "",
    ...screen(w.apps), w.apps.caption ?? "", "",
    `## ${w.rhythm.title}`, "", ...under(w.rhythm.sub),
    ...w.rhythm.lead.flatMap((p) => [p, ""]),
    ...pairs(w.rhythm.items), "",
    `## ${w.does.label}`, "", ...under(w.does.sub),
    ...w.does.items.map((x) => `- ${x}`), "",
    `## ${w.steps.title}`, "", ...under(w.steps.sub),
    ...w.steps.items.map(([t, x], i) => `${i + 1}. **${t}** ${x}`), "",
    `## ${w.compare.title}`, "",
    ...w.compare.text.flatMap((p) => [p, ""]),
    ...[w.compare.duet, w.compare.both, w.compare.ours].flatMap((c) => [
      `### ${c.name} · ${c.tag}`, "",
      ...c.items.map(([sign, point, line]) => `- ${sign === "-" ? "−" : sign} **${point}.** ${line}`), "",
    ]),
    w.compare.source, "",
    w.compare.note, "",
    ...faqMarkdown({ title: w.faq.label, items: w.faq.items.slice(1).map(([q, a]) => ({ q, a })) }), "",
    `## ${w.ask.title}`, "", ...under(w.ask.sub),
    ...w.ask.items.map((item) => `- [${item}](${googleHref(w.ask.prefix, item)})`), "",
    w.ask.foot, "",
    `## ${w.final.title}`, "", ...under(w.final.sub),
    `[${w.final.get}](${REPO})`, "",
    ...OWN_PAGES.map((p) => `- [${linkWords(lang)[p]}](${(getAppConfig().url ?? "").replace(/\/+$/, "")}${ownPageHref(p, lang)}/index.md)`),
    `- [${buildingLine(lang)}](${(getAppConfig().url ?? "").replace(/\/+$/, "")}${buildingHref(lang)}/index.md)`, "",
  ]
  return out.join("\n")
}
