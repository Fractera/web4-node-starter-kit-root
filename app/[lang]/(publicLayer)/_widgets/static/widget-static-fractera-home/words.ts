import { branchRoot } from "@/lib/page-tree"
import type { BoardWords } from "./architecture/board/board"

// The words of the home (Roma, Telegram 1078, 2026-12-20): `(publicLayer)/_data/<lang>.json` → `home`. English is his text word for
// word, Russian its translation; a language without its own `home` gets the English words (its translation is a recorded debt,
// `development-docs/translation-debt.md`). No words live in the code.

type Pair = [string, string]
/** A column of the comparison: its name, its tag and its points — the sign («+», «=», «-»), the point, its line. */
export type Column = { name: string; tag: string; items: [string, string, string][] }
/** A screen of Projects' kind (Roma, Telegram 1106–1110): its kicker, its promise, how it works, what you gain, the recipe card, and a
 *  caption under its scene. */
/** `sub` — the human line under a heading that carries the search phrase (Roma, Telegram 1322). */
export type StepWords = { kicker: string; title: string; sub?: string; how: string; gain: string; recipe: string; caption?: string }
export type HomeWords = {
  /** `compare` — the second button, «Compare with Claude Duet», down to the comparison (Roma, Telegram 1176) */
  hero: { brand: string; badge: string; title: string; lead: string; get: string; compare: string; github: string; facts: string[] }
  duo: { plan: Pair; deeds: Pair; altPlan: string; altDeeds: string; planSrc: string; deedsSrc: string }
  /** the callouts of the first screen's two living phones (Roma, Telegram 1086): the bot's chat on the left, the Mini App on the right */
  film: { bot: Pair; deeds: Pair }
  /** the labels of every step screen: «How it works», «What you gain», «For example,» */
  screens: { how: string; gain: string; example: string }
  matter: StepWords
  site: StepWords
  content: StepWords
  /** the picture of `content` (Roma, Telegram 1261): the words of the clip on the top layer and the tags of the four layers */
  studio: { title: string; sub: string; text: string; subscribe: string; tags: [string, string, string, string] }
  proactive: StepWords
  talk: StepWords
  /** «Two apps» (Roma, Telegram 1228): Projects' second screen — the callouts over the phones and the alt words of the two screens */
  apps: StepWords & { pult: string; hq: string; altCore: string; altHq: string }
  benefits: { label: string; sub?: string; items: Pair[] }
  rhythm: { label: string; title: string; sub?: string; lead: string[]; items: Pair[] }
  /** «Architecture» (Roma, Telegram 195, 205): the screen of the motherboard. `board.notes[…].name` are its gold names, their `text` and
   *  `board.caption` — for the machine copy only */
  architecture: {
    ui: { brand: string; grows: string; get: string }
    hero: { h1: string; gold: string; lead: string; caption: string }
    board: BoardWords & { caption: string }
  }
  does: { label: string; sub?: string; items: string[] }
  steps: { label: string; title: string; sub?: string; items: Pair[] }
  yours: { label: string; title: string; sub?: string; lead: string; items: Pair[] }
  /** Projects' honest comparison with Claude Duet (Roma, Telegram 1175): two paragraphs, three columns of «+», «=» and «−», the source
   *  of the facts about Duet and the line on who owns what */
  compare: { kicker: string; title: string; text: string[]; source: string; note: string; duet: Column; both: Column; ours: Column }
  faq: { label: string; sub?: string; items: Pair[] }
  final: { title: string; sub?: string; get: string }
}

/** The install window's words: the first screen's `hello.cta` of the same page data, kept in all nine languages. */
export type InstallWords = { pcTitle: string; pcText: string; steps: string[]; github: string }

const STEP: StepWords = { kicker: "", title: "", how: "", gain: "", recipe: "" }
const COLUMN: Column = { name: "", tag: "", items: [] }
const EMPTY: HomeWords = {
  hero: { brand: "", badge: "", title: "", lead: "", get: "", compare: "", github: "", facts: [] },
  duo: { plan: ["", ""], deeds: ["", ""], altPlan: "", altDeeds: "", planSrc: "", deedsSrc: "" },
  film: { bot: ["", ""], deeds: ["", ""] },
  screens: { how: "", gain: "", example: "" },
  matter: STEP,
  site: STEP,
  content: STEP,
  studio: { title: "", sub: "", text: "", subscribe: "", tags: ["", "", "", ""] },
  proactive: STEP,
  talk: STEP,
  apps: { ...STEP, pult: "", hq: "", altCore: "", altHq: "" },
  benefits: { label: "", items: [] },
  rhythm: { label: "", title: "", lead: [], items: [] },
  architecture: {
    ui: { brand: "", grows: "", get: "" }, hero: { h1: "", gold: "", lead: "", caption: "" },
    board: { signin: "", telegram: "", core: "", chips: {}, notes: {}, era: "", desktop: { agent: "", me: "", reply: "", card: "", cardText: "", hello: ["", ""] }, control: { pause: "", play: "", again: "", label: "", steps: {} }, caption: "" },
  },
  does: { label: "", items: [] },
  steps: { label: "", title: "", items: [] },
  yours: { label: "", title: "", lead: "", items: [] },
  compare: { kicker: "", title: "", text: [], source: "", note: "", duet: COLUMN, both: COLUMN, ours: COLUMN },
  faq: { label: "", items: [] },
  final: { title: "", get: "" },
}

type Cell = { home?: Partial<HomeWords>; hello?: { cta?: Partial<InstallWords> } }

export function homeWords(lang: string): HomeWords {
  const root = branchRoot("(publicLayer)")
  const en = (root?.en as Cell | undefined)?.home ?? {}
  const own = (root?.overrides[lang] as Cell | undefined)?.home ?? {}
  const out = { ...EMPTY }
  for (const k of Object.keys(EMPTY) as (keyof HomeWords)[]) Object.assign(out, { [k]: { ...EMPTY[k], ...(en[k] ?? {}), ...(own[k] ?? {}) } })
  return out
}

/** «Get Fractera free» opens the install window the first screen had (Roma, Telegram 86): Claude for desktop, the fork, the bot. */
export function installWords(lang: string): InstallWords {
  const root = branchRoot("(publicLayer)")
  const en = (root?.en as Cell | undefined)?.hello?.cta ?? {}
  const own = (root?.overrides[lang] as Cell | undefined)?.hello?.cta ?? {}
  return { pcTitle: "", pcText: "", steps: [], github: "", ...pick(en), ...pick(own) }
}

const pick = (c: Partial<InstallWords>): Partial<InstallWords> =>
  Object.fromEntries(Object.entries({ pcTitle: c.pcTitle, pcText: c.pcText, steps: c.steps, github: c.github }).filter(([, v]) => v !== undefined))
