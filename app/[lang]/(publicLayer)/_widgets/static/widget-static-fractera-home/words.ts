import { branchRoot } from "@/lib/page-tree"

// The words of the home (Roma, Telegram 1078, 2026-12-20): `(publicLayer)/_data/<lang>.json` → `home`. English is his text word for
// word, Russian its translation; a language without its own `home` gets the English words (its translation is a recorded debt,
// `development-docs/translation-debt.md`). No words live in the code.

type Pair = [string, string]
export type HomeWords = {
  hero: { brand: string; badge: string; title: string; lead: string; get: string; how: string; facts: string[] }
  duo: { plan: Pair; deeds: Pair; altPlan: string; altDeeds: string; planSrc: string; deedsSrc: string }
  /** the callouts of the first screen's two living phones (Roma, Telegram 1086): the bot's chat on the left, the Mini App on the right */
  film: { bot: Pair; deeds: Pair }
  benefits: { label: string; items: Pair[] }
  rhythm: { label: string; title: string; lead: string[]; items: Pair[] }
  does: { label: string; items: string[] }
  steps: { label: string; title: string; items: Pair[] }
  yours: { label: string; title: string; lead: string; items: Pair[] }
  compare: { label: string; title: string; cols: string[]; rows: string[][] }
  faq: { label: string; items: Pair[] }
  final: { title: string; get: string }
}

/** The install window's words: the first screen's `hello.cta` of the same page data, kept in all nine languages. */
export type InstallWords = { pcTitle: string; pcText: string; steps: string[]; github: string }

const EMPTY: HomeWords = {
  hero: { brand: "", badge: "", title: "", lead: "", get: "", how: "", facts: [] },
  duo: { plan: ["", ""], deeds: ["", ""], altPlan: "", altDeeds: "", planSrc: "", deedsSrc: "" },
  film: { bot: ["", ""], deeds: ["", ""] },
  benefits: { label: "", items: [] },
  rhythm: { label: "", title: "", lead: [], items: [] },
  does: { label: "", items: [] },
  steps: { label: "", title: "", items: [] },
  yours: { label: "", title: "", lead: "", items: [] },
  compare: { label: "", title: "", cols: [], rows: [] },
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
