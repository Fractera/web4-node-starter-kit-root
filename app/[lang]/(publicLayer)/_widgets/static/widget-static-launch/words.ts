import de from "./words-de.json"
import en from "./words-en.json"
import es from "./words-es.json"
import fr from "./words-fr.json"
import it from "./words-it.json"
import pt from "./words-pt.json"
import ru from "./words-ru.json"
import tr from "./words-tr.json"
import zh from "./words-zh.json"

// The words of the page «Launch», /<lang>/launch (Roma to the core, Telegram 2179-2369, 2026-12-25). He read and accepted the Russian ones (2360); the other eight are written from them.
export type LaunchWords = typeof en
const WORDS: Record<string, LaunchWords> = { en, ru, de, es, fr, it, pt, tr, zh }
export const launchWords = (lang: string): LaunchWords => WORDS[lang] ?? en

/** The servers and their prices in euro: the year of a ready server and the month of «all inclusive», each without and with the automatic backup. `starters`: free starters a month with «all inclusive», 0 is no limit (Roma, 2226). `people`: an estimate, not a load test (Roma, 2243). Counted in data/main-agent/launch-page of the node. */
export const PLANS = [
  { ram: 8, people: "1–2", starters: 3, cores: 4, ssd: 100, nvme: 0, snap: 1, net: 200, year: [167, 203], month: [49, 52] },
  { ram: 12, people: "5", starters: 9, cores: 6, ssd: 200, nvme: 100, snap: 2, net: 300, year: [205, 278], month: [60, 66] },
  { ram: 24, people: "12", starters: 30, cores: 8, ssd: 300, nvme: 150, snap: 3, net: 600, year: [369, 478], month: [108, 117] },
  { ram: 48, people: "25", starters: 0, cores: 12, ssd: 400, nvme: 200, snap: 3, net: 800, year: [627, 773], month: [183, 195] },
  { ram: 64, people: "40", starters: 0, cores: 16, ssd: 500, nvme: 250, snap: 3, net: 1000, year: [929, 1111], month: [271, 286] },
  { ram: 96, people: "60", starters: 0, cores: 18, ssd: 600, nvme: 300, snap: 3, net: 1000, year: [1133, 1350], month: [330, 348] },
] as const
/** «167 €», in English «€167»; the thousands as the language writes them. */
export const euro = (n: number, lang: string) => (lang === "en" ? `€${n.toLocaleString("en")}` : `${n.toLocaleString(lang).replace(/\s/g, "\u00a0")}\u00a0€`)
/** The speed of the network, kept in megabits. */
const SPEED: Record<string, [string, string]> = { ru: ["Мбит/с", "Гбит/с"], zh: ["Mbps", "Gbps"] }
export const speed = (n: number, lang: string) => { const [m, g] = SPEED[lang] ?? ["Mbit/s", "Gbit/s"]; return n < 1000 ? `${n} ${m}` : `${n / 1000} ${g}` }
