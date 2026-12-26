// Handwriting as drawn paths: the letters of one open face (letters.json), only those the page uses. It is a picture of a word, so it carries the word.
import { readFileSync } from 'node:fs'
import { PEN } from './list.mjs'
const { letters } = JSON.parse(readFileSync(new URL('letters.json', import.meta.url), 'utf8')), used = new Set()
const id = (c) => `l${c.codePointAt(0).toString(36)}`
const lay = (text) => { let x = 0; const at = [...text].map((c) => { const g = letters[c]; if (!g) throw new Error(`no letter ${c}`); const q = [c, x]; x += g.w; if (g.d) used.add(c); return q }); const last = letters[text.at(-1)]; return { at, w: x - last.w + last.box[2] + 10, top: Math.min(...at.map(([c]) => letters[c].box?.[1] ?? 0)) - 10, foot: Math.max(...at.map(([c]) => letters[c].box?.[3] ?? 0)) + 10 } }
// the box of the picture is the box of its ink; --e is the size of an em in the units of the scene, set by the paper
export function hand(text, cls = '', from = 0) { const { at, w, top, foot } = lay(text); return `<svg class="hand${cls ? ' ' + cls : ''}" role="img" aria-label="${text}, written by hand" viewBox="0 ${top} ${w} ${foot - top}" style="--l:${(w / 1000).toFixed(3)}${from ? `;left:${from * 100}%` : ''}">${at.filter(([c]) => c !== ' ').map(([c, x]) => `<use href="#${id(c)}" x="${x}"/>`).join('')}</svg>` }
export const inked = (text) => { const { w, top, foot } = lay(text); return { w: w / 1000, up: -top / 1000, down: foot / 1000 } }
// the word that is written while you look: every stroke of the pen uncovers its own piece of its own letter, so no later letter can show early
export function written(text) {
  const { at, w, top, foot } = lay(text), xOf = Object.fromEntries(at)
  let t = 0; const parts = PEN.map((s, i) => { const from = t; t += s.ms + s.rest; return { ...s, i, from } }), total = t
  const defs = parts.map((s) => `<mask id="m${s.i}" maskUnits="userSpaceOnUse" x="-80" y="-780" width="620" height="900"><path class="pen" pathLength="100" d="${s.way}" stroke-width="${s.wide}" style="--ms:${s.ms}ms;--at:${s.from}ms;--back:${total - s.from - s.ms}ms"/></mask>${s.part ? `<clipPath id="c${s.i}"><path d="${s.part}"/></clipPath>` : ''}`).join('')
  const ink = parts.map((s) => `<g transform="translate(${xOf[s.on]} 0)"${s.part ? ` clip-path="url(#c${s.i})"` : ''}><g mask="url(#m${s.i})"><use href="#${id(s.on)}"/></g></g>`).join('')
  return { svg: `<svg class="hand" id="written" role="img" aria-hidden="true" aria-label="${text}, written by hand" viewBox="0 ${top} ${w} ${foot - top}" style="--l:${(w / 1000).toFixed(3)}"><defs>${defs}</defs>${ink}</svg>`, total }
}
export const symbols = () => `<svg class="none" width="0" height="0" aria-hidden="true"><defs>${[...used].sort().map((c) => `<path id="${id(c)}" d="${letters[c].d}"/>`).join('')}</defs></svg>`
export const letterCount = () => used.size
