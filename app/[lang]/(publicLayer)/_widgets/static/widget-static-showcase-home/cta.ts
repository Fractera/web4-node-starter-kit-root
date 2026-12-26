// The three buttons of the showcase's home on every page (step 3-15; Roma 736 and 743, 2026-12-13: «эту вкладку из трёх кнопок можно было
// бы элегантно расположить на всех страницах … давай обнови все страницы»; spec from-core/cta/SPEC.md). One source of their words and
// links for the skill pages (components/content-page/showcase-cta.server.tsx) and for the previews' band (scripts/preview-cta.mjs reads
// the same words.json): the words are the home's own, brought by `home:import`, never written here.
import { copyOf, langOf, wordsOf } from './say'
import type { Lang } from './cards'

export const CTA_REPO = 'https://github.com/Fractera/web4-node-starter-kit'
const COUNT = /(?<=^|[\s>])108(?=[\s<,.]|$)/g

/** The heading of the end card: the spec's own words (SPEC.md, «Where», 1). */
const ASK: Record<string, string> = { ru: 'Хотите так же для своего сайта?', en: 'Want the same for your own site?' }

export type CtaWords = {
  kicker: string
  choose: string
  how: string
  code: string
  ask: string
  lead: string
  chooseHref: string
  howHref: string
  repoHref: string
}

export function ctaWords(lang: string): CtaWords {
  const l: Lang = langOf(lang)
  const w = wordsOf(l) as unknown as { home: { choose: string; how: string; code: string; lead: string }; story: { open: { tag: string } } }
  // «108» in the lead is the number of cards, as on the home (RECIPE.md, «Numbers that must stay true»).
  const n = '108' // the number is Roma's (2405), not the count of the cards
  return {
    kicker: w.story.open.tag,
    choose: w.home.choose,
    how: w.home.how,
    code: w.home.code,
    ask: ASK[l] ?? copyOf(l)?.ask ?? ASK.en,
    lead: w.home.lead.replace(COUNT, n),
    chooseHref: `/${lang}/design#skills`,
    howHref: `/${lang}`,
    repoHref: CTA_REPO,
  }
}

/** «Add your skill to the collection» (step 3-16; Roma 745, 752): the home's section, its words the home's own (`home.add`). */
export const ADD_SKILL_HREF = 'https://t.me/claude_ai_agents_in_telegram?direct'

export type AddSkillWords = { kicker: string; title: string; lead: string; cta: string; note: string; code: string; copy: string; copied: string; steps: [string, string][]; href: string }

export function addSkillWords(lang: string): AddSkillWords {
  const l: Lang = langOf(lang)
  const a = (wordsOf(l) as unknown as { home: { add: { k: string; t: string; lead: string; cta: string; note: string; code: string; steps: [string, string][] } } }).home.add
  return { kicker: a.k, title: a.t, lead: a.lead.replace('%N%', '108'), cta: a.cta, note: a.note, code: a.code, copy: wordsOf(l).home.copy, copied: wordsOf(l).home.copied, steps: a.steps, href: ADD_SKILL_HREF }
}

/**
 * The one line on how an author adds a skill, for the home's markdown twin and llms.txt (step 3-16, SPEC-2 §3): the README line and the
 * Telegram link, in the section's own words — nothing new is written.
 */
export function addSkillLine(lang: string): string {
  const w = addSkillWords(lang)
  const [readme, send] = w.steps
  return `${w.title}: ${readme[1]} \`${w.code}\`; ${send[0].charAt(0).toLowerCase()}${send[0].slice(1)}: ${w.href}`
}
