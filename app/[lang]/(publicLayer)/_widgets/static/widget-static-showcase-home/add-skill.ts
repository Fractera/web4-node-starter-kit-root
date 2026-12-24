// @local — how an author adds a skill, for the page's copy for machines (from the catalogue's lib/showcase/cta.ts).
import words from './words.json'
import { cards, type Lang } from './cards'

/** «Add your skill to the collection» (step 3-16; Roma 745, 752): the home's section, its words the home's own (`home.add`). */
const ADD_SKILL_HREF = 'https://t.me/claude_ai_agents_in_telegram?direct'

type AddSkillWords = { kicker: string; title: string; lead: string; cta: string; note: string; code: string; copy: string; copied: string; steps: [string, string][]; href: string }

function addSkillWords(lang: string): AddSkillWords {
  const l: Lang = lang === 'ru' ? 'ru' : 'en'
  const a = (words as unknown as Record<Lang, { home: { add: { k: string; t: string; lead: string; cta: string; note: string; code: string; steps: [string, string][] } } }>)[l].home.add
  return { kicker: a.k, title: a.t, lead: a.lead.replace('%N%', String(cards(l).length)), cta: a.cta, note: a.note, code: a.code, copy: l === 'ru' ? 'Скопировать строку' : 'Copy the line', copied: l === 'ru' ? 'Скопировано' : 'Copied', steps: a.steps, href: ADD_SKILL_HREF }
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
