/** The servers and their prices in dollars (Roma to the core, Telegram 2468: he had counted in dollars all along; the figures stay): the year of a ready server and the month of «all inclusive», each without and with the automatic backup. `starters`: free starters a month with «all inclusive», 0 is no limit (Roma, 2226). `people`: an estimate, not a load test (Roma, 2243). Counted in data/main-agent/launch-page of the node. No words here: the window of an order reads this file in the browser, and nine languages must not come along. */
export const PLANS = [
  { ram: 8, people: "1–2", starters: 3, cores: 4, ssd: 100, nvme: 0, snap: 1, net: 200, year: [167, 203], month: [49, 52] },
  { ram: 12, people: "5", starters: 9, cores: 6, ssd: 200, nvme: 100, snap: 2, net: 300, year: [205, 278], month: [60, 66] },
  { ram: 24, people: "12", starters: 30, cores: 8, ssd: 300, nvme: 150, snap: 3, net: 600, year: [369, 478], month: [108, 117] },
  { ram: 48, people: "25", starters: 0, cores: 12, ssd: 400, nvme: 200, snap: 3, net: 800, year: [627, 773], month: [183, 195] },
  { ram: 64, people: "40", starters: 0, cores: 16, ssd: 500, nvme: 250, snap: 3, net: 1000, year: [929, 1111], month: [271, 286] },
  { ram: 96, people: "60", starters: 0, cores: 18, ssd: 600, nvme: 300, snap: 3, net: 1000, year: [1133, 1350], month: [330, 348] },
] as const
/** «167 $», in English «$167»; the thousands as the language writes them. */
export const dollars = (n: number, lang: string) => (lang === "en" ? `$${n.toLocaleString("en")}` : `${n.toLocaleString(lang).replace(/\s/g, "\u00a0")}\u00a0$`)
/** The speed of the network, kept in megabits. */
const SPEED: Record<string, [string, string]> = { ru: ["Мбит/с", "Гбит/с"], zh: ["Mbps", "Gbps"] }
export const speed = (n: number, lang: string) => { const [m, g] = SPEED[lang] ?? ["Mbit/s", "Gbit/s"]; return n < 1000 ? `${n} ${m}` : `${n / 1000} ${g}` }
/** The first payment of every order, and the hour with a helper (Roma, 2466): the first payment is a part of the price. */
export const FIRST = 10
export const TOGETHER = 150
/** An hour of designing with the manager (Roma, 2602): paid whole before every meeting; the FIRST of Enterprise is apart from it, for the calendar, the brief and the preparation. */
export const HOUR = 150
/** A Personal HQ on Fractera's own server, a month (Roma, 2596): paid whole, there is no first part. */
export const HQ = 19
/** The figures inside the words: {hq} {year} {month} {together} {first} {hour}; the words never carry a price of their own where it can be filled. */
export const priced = (text: string, lang: string) => {
  const v: Record<string, number> = { hq: HQ, year: PLANS[0].year[0], month: PLANS[0].month[0], together: TOGETHER, first: FIRST, hour: HOUR }
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? dollars(v[k], lang) : m))
}
