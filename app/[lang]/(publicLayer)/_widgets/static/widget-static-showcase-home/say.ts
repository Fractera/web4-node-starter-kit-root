// @local — the Design page in the languages other than English and Russian: the English drawing (parts.ts) with the page's words changed. What is drawn
// inside a scene (the phone, its screens, the film) stays English by Roma's word (Telegram 1737, 2026-12-24).
import { over } from '@/lib/i18n/over'
import { TR } from './i18n'
import { PARTS } from './parts'
import words from './words.json'

type En = typeof words.en
type Copy = { ask: string; shown: string; found: { one: string; many: string; none: string }; faq: { title: string; items: { q: string; a: string }[] }; lines: Record<string, string> }

export const copyOf = (lang: string) => TR[lang] as Copy | undefined
export const linesOf = (lang: string): Record<string, string> | undefined => copyOf(lang)?.lines
export const langOf = (lang: string) => (lang === 'ru' || TR[lang] ? lang : 'en')

const ready = new Map<string, En>()
export function wordsOf(lang: string): En {
  if (lang === 'ru') return words.ru as unknown as En
  if (!TR[lang]) return words.en
  let w = ready.get(lang)
  if (!w) ready.set(lang, (w = over(words.en, { home: (TR[lang] as { home: unknown }).home, story: (TR[lang] as { story: unknown }).story })))
  return w
}

const raw = (t: string) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Every English phrase of the page beside its translation; `site` and `ui` are the words of the drawn screens. */
function pairs(lang: string): Map<string, string> {
  const out = new Map<string, string>(), put = (a: string, b: string) => { if (a !== b || !out.has(a)) out.set(a.replace('%N%', '108'), b.replace('%N%', '108')) } // an untranslated twin never wipes a translation
  const walk = (a: unknown, b: unknown) => {
    if (typeof a === 'string') { if (typeof b === 'string') put(a, b) } else if (a && typeof a === 'object') for (const k of Object.keys(a)) walk((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k])
  }
  const t = wordsOf(lang), { site: _s, ui: _u, ...story } = words.en.story
  walk(words.en.home, t.home)
  walk(story, t.story)
  return out
}

const ATTR = /\b(aria-label|title|placeholder|alt|data-play|data-pause|data-done|data-one|data-few|data-many|data-none)="([^"]+)"/g

/** The drawing with the page's words changed; a scene (`div.v`) keeps its own, but for its caption and the film's button. `left` hears what stayed English. */
export function translated(html: string, lang: string, left?: (text: string) => void): string {
  const map = pairs(lang), t = wordsOf(lang), f = copyOf(lang)!.found
  const inScene = new Set([words.en.story.steps.skills.sky, words.en.home.film, words.en.home.pause, words.en.home.play])
  const found: Record<string, string> = { 'data-one': f.one, 'data-few': f.many, 'data-many': f.many, 'data-none': f.none }
  let depth = 0
  const say = (x: string) => {
    const s = raw(x), key = s.trim()
    if (!key || (depth && !inScene.has(key))) return x
    const to = map.get(key)
    if (to === undefined) { left?.(key); return x }
    return x.replace(x.trim(), () => esc(to))
  }
  return html.split(/(<[^>]+>)/).map((x) => {
    if (!x.startsWith('<')) return say(x)
    if (depth) { if (/^<div\b/.test(x)) depth++; else if (x === '</div>') depth-- } else if (/^<div class="v"/.test(x)) depth = 1
    return x.replace(ATTR, (m, name: string, v: string) => (found[name] ? `${name}="${esc(found[name])}"` : `${name}="${say(v)}"`)).replace(/^(<a [^>]*?href=")\/en"/, `$1/${lang}"`)
  }).join('') || t.home.title
}

const parts = new Map<string, (typeof PARTS)['en']>()
export function partOf(lang: string): (typeof PARTS)['en'] {
  if (lang === 'ru') return PARTS.ru
  if (!TR[lang]) return PARTS.en
  let p = parts.get(lang)
  if (!p) {
    const e = PARTS.en, h = wordsOf(lang).home
    parts.set(lang, (p = { hero: translated(e.hero, lang), story: translated(e.story, lang), library: translated(e.library, lang), pager: { ...e.pager, label: h.pager, prev: h.prev, next: h.next, shown: copyOf(lang)!.shown } }))
  }
  return p
}
