import ru from "./words-ru.json"

// The words of the page «Launch», /ru/launch (Roma to the core, Telegram 2179-2223, 2026-12-25): a draft he reads first. Russian only until he approves the text; next.config.ts leads the other languages to it.
export type LaunchWords = typeof ru
export const launchWords = (): LaunchWords => ru

/** The servers and their prices in euro: the year of a ready server and the month of «all inclusive», each without and with the automatic backup. `starters`: free starters a month with «all inclusive», 0 is no limit (Roma, 2226). `people`: an estimate, not a load test (Roma, 2243). Counted in data/main-agent/launch-page of the node. */
export const PLANS = [
  { ram: 8, people: "1–2", starters: 3, cores: 4, ssd: 100, nvme: 0, snap: 1, net: "200 Мбит/с", year: [167, 203], month: [49, 52] },
  { ram: 12, people: "5", starters: 9, cores: 6, ssd: 200, nvme: 100, snap: 2, net: "300 Мбит/с", year: [205, 278], month: [60, 66] },
  { ram: 24, people: "12", starters: 30, cores: 8, ssd: 300, nvme: 150, snap: 3, net: "600 Мбит/с", year: [369, 478], month: [108, 117] },
  { ram: 48, people: "25", starters: 0, cores: 12, ssd: 400, nvme: 200, snap: 3, net: "800 Мбит/с", year: [627, 773], month: [183, 195] },
  { ram: 64, people: "40", starters: 0, cores: 16, ssd: 500, nvme: 250, snap: 3, net: "1 Гбит/с", year: [929, 1111], month: [271, 286] },
  { ram: 96, people: "60", starters: 0, cores: 18, ssd: 600, nvme: 300, snap: 3, net: "1 Гбит/с", year: [1133, 1350], month: [330, 348] },
] as const
export const euro = (n: number) => `${String(n).replace(/(\d)(\d{3})$/, "$1\u00a0$2")}\u00a0€`
