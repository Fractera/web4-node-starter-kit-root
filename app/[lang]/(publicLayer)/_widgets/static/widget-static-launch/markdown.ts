import { mdUrlFor } from "@/lib/seo/alternates"
import { slugOf, WAYS, type PageId } from "./ways"
import { dollars, FIRST, HOUR, HQ, launchWords, PLANS, priced, speed, TOGETHER, type LaunchWords } from "./words"

const md = (lang: string, id: PageId) => mdUrlFor(lang, `/launch/${slugOf(id)}`)

/** «Launch» for machines: the eight ways in short, the comparison, the questions; each way leads to the copy of its page. */
export function markdown(lang: string): string {
  const w = launchWords(lang)
  return [
    `# ${w.hero.h1}`, "", `**${w.hero.gold}**`, "", w.hero.lead, "", ...w.hero.facts.map((f) => `- ${f}`), "",
    ...WAYS.flatMap((x, i) => { const t = w.hub.ways[x.id], r = w.compare.rows[i]; return [`## ${t.h}`, "", `*${t.gold}*`, "", t.text, "", `**${priced(t.price, lang)}**. ${w.compare.head[4]}: ${r[4]}.`, "", `[${w.hub.more}: ${r[0]}](${md(lang, x.id)})`, ""] }),
    `## ${w.compare.title}`, "", `| ${w.compare.head.join(" | ")} |`, `|${w.compare.head.map(() => "---").join("|")}|`, ...w.compare.rows.map((r) => `| ${r.join(" | ")} |`), "",
    `[${w.hub.addPerson}](${md(lang, "person")})`, "", w.order.open, "",
    `## ${w.faq.title}`, "", ...w.faq.items.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
    `## ${w.hub.choose.title}`, "", ...WAYS.map((x, i) => `- ${w.compare.rows[i][1]}: ${w.compare.rows[i][0]}. ${w.hub.choose.why[x.id]}`), "",
  ].join("\n")
}

/** The grid of one way: the year of a ready server or the month of «all inclusive». */
function grid(w: LaunchWords, lang: string, way: "year" | "month") {
  const p = w.prices, month = way === "month"
  return [
    `## ${p.title}`, "", p.team, "", `| ${p.memory} | ${p.people} | ${p.cores} | ${p.ssd} | ${p.net} | ${p[way]} | ${p.switch} |${month ? ` ${p.starters} |` : ""}`, `|---|---|---|---|---|---|---|${month ? "---|" : ""}`,
    ...PLANS.map((x) => `| ${x.ram} ${p.gb} | ${x.people} | ${x.cores} | ${x.ssd} ${p.gb} | ${speed(x.net, lang)} | ${dollars(x[way][0], lang)} | ${dollars(x[way][1], lang)} |${month ? ` ${x.starters || p.every} |` : ""}`), "",
    month ? p.note : `${p.note} ${p.noteAi}`, "",
  ]
}

/** The page of one way for machines: the words in reading order, the terms of its order, its grid, then the other ways. */
export const wayMarkdown = (id: PageId) => (lang: string): string => {
  const w = launchWords(lang), L = w.labels, t = w[id], links = (w.links as Record<string, string[][][]>)[id] ?? []
  const first = { ready: [w.order.year, PLANS[0].year[0]], all: [w.order.month, PLANS[0].month[0]], together: [w.order.together, TOGETHER], team: [w.order.team, FIRST], hq: [w.order.hq, HQ] } as Partial<Record<PageId, [string[][], number]>>
  const terms = ([list, price]: [string[][], number]) => {
    const v: Record<string, string> = { first: dollars(FIRST, lang), rest: dollars(price - FIRST, lang), price: dollars(price, lang), hour: dollars(HOUR, lang) }, fill = (x: string) => x.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "")
    return [...list.map(([name, text], i) => `${i + 1}. **${fill(name)}.** ${fill(text)}`), "", w.order.open, ""]
  }
  const boxes = id === "hq" ? w.hq.boxes : id === "all" ? [[w.all.freeTitle, w.all.free], [w.all.startersTitle, w.all.starters], [w.all.paidTitle, w.all.paid], [w.all.modelTitle, w.all.model]] : []
  return [
    `# ${t.title}`, "", `**${priced(t.gold, lang)}**`, "", t.text, "",
    ...("steps" in t ? [...t.steps.map(([name, text], i) => [`${i + 1}. **${name}.** ${text}`, ...(links[i] ?? []).map(([n, href]) => `[${n}](${href})`)].join(" ")), ""] : []),
    ...(id === "computer" ? [`**${w.telegram.title}.** ${w.telegram.text}`, "", ...[...w.telegram.stores, ...w.telegram.desks].map(([n, href]) => `- [${n}](${href})`), "", w.telegram.note, ""] : []),
    ...boxes.flatMap(([name, text]) => [`**${name}.** ${text}`, ""]),
    ...("need" in t && t.need ? [`**${L.need}.** ${t.need}`, ""] : []), `**${L.result}.** ${t.result}`, "", `**${L.limit}.** ${t.limit}`, "",
    ...(id === "ready" ? grid(w, lang, "year") : id === "all" ? grid(w, lang, "month") : []), ...(first[id] ? terms(first[id]) : []),
    `## ${w.hub.others.title}`, "", ...WAYS.filter((x) => x.id !== id).map((x) => `- [${w.compare.rows[WAYS.indexOf(x)][0]}](${md(lang, x.id)}): ${priced(w.hub.ways[x.id].price, lang)}. ${w.compare.rows[WAYS.indexOf(x)][1]}`), "",
  ].join("\n")
}
