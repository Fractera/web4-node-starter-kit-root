import { dollars, FIRST, launchWords, PLANS, TOGETHER } from "./words"

// The same page for machines: the words in reading order, the prices as a table.
export function markdown(lang: string): string {
  const w = launchWords(lang), L = w.labels, p = w.prices
  const steps = (s: string[][], links: string[][][]) => s.map(([name, text], i) => [`${i + 1}. **${name}.** ${text}`, ...links[i].map(([n, href]) => `[${n}](${href})`)].join(" "))
  const tail = (t: { need?: string; result: string; limit: string }) => ["", ...(t.need ? [`**${L.need}.** ${t.need}`, ""] : []), `**${L.result}.** ${t.result}`, "", `**${L.limit}.** ${t.limit}`, ""]
  const head = (t: { title: string; gold: string; text: string }) => [`## ${t.title}`, "", `*${t.gold}*`, "", t.text, ""]
  const terms = (s: string[][], price: number) => {
    const v: Record<string, string> = { first: dollars(FIRST, lang), rest: dollars(price - FIRST, lang), price: dollars(price, lang) }, fill = (t: string) => t.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "")
    return s.map(([name, text], i) => `${i + 1}. **${fill(name)}.** ${fill(text)}`)
  }
  const orders = ([[w.ready.kicker, w.order.year, PLANS[0].year[0]], [w.all.kicker, w.order.month, PLANS[0].month[0]], [w.together.kicker, w.order.together, TOGETHER], [w.team.kicker, w.order.team, FIRST]] as const).flatMap(([name, s, price]) => [`### ${name}, ${dollars(price, lang)}`, "", ...terms(s, price), ""])
  return [
    `# ${w.hero.h1}`, "", `**${w.hero.gold}**`, "", w.hero.lead, "", w.hero.element, "", ...w.hero.facts.map((f) => `- ${f}`), "",
    ...([["computer", w.computer], ["server", w.server], ["domain", w.domain]] as const).flatMap(([id, t]) => [...head(t), ...steps(t.steps, w.links[id]), ...tail(t)]),
    `**${w.telegram.title}.** ${w.telegram.text}`, "", ...[...w.telegram.stores, ...w.telegram.desks].map(([n, href]) => `- [${n}](${href})`), "", w.telegram.note, "",
    ...([["person", w.person], ["together", w.together]] as const).flatMap(([id, t]) => [...head(t), ...steps(t.steps, w.links[id]), ...tail(t)]),
    ...head(w.ready), ...tail(w.ready),
    ...head(w.all), `**${w.all.freeTitle}.** ${w.all.free}`, "", `**${w.all.startersTitle}.** ${w.all.starters}`, "", `**${w.all.paidTitle}.** ${w.all.paid}`, "", `**${w.all.modelTitle}.** ${w.all.model}`, ...tail(w.all),
    `### ${p.title}`, "", p.team, "", `| ${p.memory} | ${p.people} | ${p.cores} | ${p.ssd} | ${w.ready.kicker}, ${p.year} | ${w.all.kicker}, ${p.month} |`, "|---|---|---|---|---|---|",
    ...PLANS.map((x) => `| ${x.ram} ${p.gb} | ${x.people} | ${x.cores} | ${x.ssd} ${p.gb} | ${dollars(x.year[0], lang)} (${dollars(x.year[1], lang)}) | ${dollars(x.month[0], lang)} (${dollars(x.month[1], lang)}) |`), "", `(${p.switch}). ${p.note}`, "",
    ...orders, w.order.open, "",
    ...head(w.team), ...steps(w.team.steps, w.links.team), ...tail(w.team),
    `## ${w.compare.title}`, "", `| ${w.compare.head.join(" | ")} |`, `|${w.compare.head.map(() => "---").join("|")}|`, ...w.compare.rows.map((r) => `| ${r.join(" | ")} |`), "",
    `## ${w.faq.title}`, "", ...w.faq.items.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
  ].join("\n")
}
