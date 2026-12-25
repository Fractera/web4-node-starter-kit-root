// draw.mjs: the list → rows of HTML, and the measure of every row at eleven windows. A row fails when the thumb covers a word, a word is
// wider than its track or leaves the window, a thumb is not whole, or a thumb further down the page stands further to the left than the
// one before it and the list gives no reason.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { HOLD, HOUSE, LIST, VARIANTS } from './list.mjs'

const W = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'widths.json'), 'utf8'))
export const problems = []
export const count = { tracks: LIST.length, thumbs: LIST.filter((t) => t.state).length, waits: LIST.filter((t) => t.state === 'waits').length, gaps: 0, narrowest: Infinity, smallest: Infinity }
export const wide = (s, size) => [...s].reduce((n, c) => { if (!(c in W)) problems.push(`no width for «${c}»`); return n + (W[c] ?? 1) }, 0) * size

// The same three rules as in page.css
export const windowOf = (vw) => vw > 1088 ? { k: 'd', u: vw / 1440, pad: Math.min(84, Math.max(40, vw * 0.044)) } : vw > 699 ? { k: 'p', u: vw / 600, pad: 40 } : { k: 'p', u: vw / 390, pad: Math.min(20, Math.max(18, vw * 0.05128)) }
const WINDOWS = [320, 360, 390, 430, 699, 700, 820, 1088, 1089, 1440, 1920]
const GAP = 14 // units between the thumb and a word

export function place(t, vw) {
  const { k, u, pad } = windowOf(vw), g = t[k], x = g.x === 'pad' ? pad : g.x * vw / 100, end = g.to * vw / 100
  const D = (g.h - 2 * g.i) * u, I = g.i * u, goal = Math.min(end, vw) - I - D, from = x + I
  const spot = (p) => from + p * (goal - from)
  return { k, u, g, x, end, D, I, spot, left: t.state ? spot(g.at) : null }
}
// How far a round end eats into a line that stands t from the middle of a track of height h
const cap = (h, t) => h / 2 - Math.sqrt(Math.max(0, (h / 2) ** 2 - Math.min(h / 2, t) ** 2))
const LH = 1.08
const need = (id, vw, what, room) => { count.gaps++; count.narrowest = Math.min(count.narrowest, room); if (room < 0) problems.push(`${id} at ${vw}: ${what} by ${(-room).toFixed(1)} px`) }

for (const vw of WINDOWS) {
  let before = null
  for (const t of LIST) {
    const r = place(t, vw), { g, u, k } = r, h = g.h * u, rad = r.D / 2
    const tall = g.say.reduce((s, l) => s + l[1] * LH, 0) * u
    need(t.id, vw, 'the words are higher than the track', h - tall - 8 * u)
    let y = -tall / 2
    for (const [s, size] of g.say) {
      const w = wide(s, size) * u, top = y, bottom = y + size * LH * u; y = bottom
      const eaten = cap(h, Math.max(Math.abs(top), Math.abs(bottom)) * 0.86)
      const start = g.side === 'after' ? r.left + r.D + GAP * u : r.x + g.in * u
      count.smallest = Math.min(count.smallest, size * u)
      if (g.side !== 'after') need(t.id, vw, `«${s}» is cut by the round end`, g.in * u - eaten - 2)
      need(t.id, vw, `«${s}» is wider than its track`, Math.min(r.end - eaten - 4 * u, vw - 9 * u) - start - w)
      if (t.state && g.side !== 'after') need(t.id, vw, `the thumb covers «${s}»`, r.left - GAP * u * 0.6 - start - w)
      need(t.id, vw, `«${s}» begins outside the window`, start - (vw > 1088 ? 30 : 17))
    }
    if (t.label) {
      const tl = t.label.length * g.label * LH / 2, wl = Math.max(...t.label.map((s) => wide(s, g.label))) / 2
      need(t.id, vw, 'the words in the thumb are too large', (rad / u - Math.hypot(tl * 0.8, wl) - 3) * u)
      count.smallest = Math.min(count.smallest, g.label * u)
    }
    if (g.marks) {
      const at = g.marks.map(([s, p]) => [r.spot(p) + rad - wide(s, vw > 1088 ? 20 : 17) * u / 2, r.spot(p) + rad + wide(s, vw > 1088 ? 20 : 17) * u / 2, s])
      at.forEach((m, n) => { need(t.id, vw, `«${m[2]}» leaves the window`, Math.min(m[0], vw - m[1]) - 10); if (n) need(t.id, vw, `«${m[2]}» touches the mark before it`, m[0] - at[n - 1][1] - 6) })
      count.smallest = Math.min(count.smallest, (vw > 1088 ? 20 : 17) * u)
    }
    if (t.stops) t.stops.concat([[t.label[0], g.at]]).forEach(([s, p], n, a) => { if (n) need(t.id, vw, `stop ${s} touches the one before it`, r.spot(p) - r.spot(a[n - 1][1]) - r.D - 8 * u) })
    if (!t.state) continue
    need(t.id, vw, 'the thumb is not whole in the window', Math.min(r.left, vw - r.left - r.D) - 3)
    // How far a thumb has got is how far its right edge has got
    const edge = r.left + r.D, why = typeof t.why === 'string' ? t.why : t.why?.[k]
    if (before && edge < before.edge - 0.5 && !why) problems.push(`${t.id} at ${vw}: the thumb stands at ${edge.toFixed(0)}, further left than ${before.id} (${before.edge.toFixed(0)}), and the list gives no reason`)
    if (why && before && edge >= before.edge && vw === (k === 'd' ? 1440 : 390)) problems.push(`${t.id}: a reason is written for nothing (${k})`)
    if (t.id === 'hero') need(t.id, vw, 'the thumb has no room for the last bit', (r.spot(1) - r.left) - 34 * u)
    before = { id: t.id, edge }
  }
  // The house holds its own track and lets the other two out
  const { k, u } = windowOf(vw), H = HOUSE[k], [tg, own, cl] = ['telegram', 'inside', 'claude'].map((id) => place(LIST.find((t) => t.id === id), vw)), wall = [H.x * vw / 100, H.to * vw / 100]
  need('house', vw, 'its own track goes through a wall', Math.min(own.x - wall[0], wall[1] - own.end) - 6 * u)
  for (const o of [tg, cl]) need('house', vw, 'a track that leads out does not begin inside and end outside', Math.min(wall[1] - o.x, o.end - wall[1]) - 20 * u)
  for (const [a, b] of [[tg, own], [own, cl]]) need('house', vw, 'two tracks touch', (b.g.y - a.g.y - a.g.h) * u - 8 * u)
  need('house', vw, 'the last track goes through the floor', (H.h - cl.g.y - cl.g.h) * u - 10 * u)
  need('house', vw, 'the first track goes through the roof', (tg.g.y - H.right) * u - 14 * u)
}
for (const t of LIST) if (t.state === null && (t.d.at ?? t.p.at) !== undefined) problems.push(`${t.id}: a place without a thumb`)
// The jobs keep free the column in which their words stand (page.css: 68 %)
for (const id of ['place', 'todo', 'site', 'course', 'posts', 'basket']) if (LIST.find((t) => t.id === id).d.to > 66) problems.push(`${id}: the track runs into the text beside it`)
const jobs = ['place', 'todo', 'site', 'course', 'posts', 'basket'].map((id) => LIST.find((t) => t.id === id).d)
if (new Set(jobs.map((j) => j.to)).size !== 6) problems.push('two of the six jobs have one length')

// ---- HTML
const n = (v) => String(+(+v).toFixed(4))
const X = (v) => v === 'pad' ? 'var(--pad)' : `${n(v)}cqw`
const vars = (g, k) => `--x${k}:${X(g.x)};--w${k}:${X(g.to)};--e${k}:${X(Math.min(100, g.to))};--h${k}:${g.h};--i${k}:${g.i}` + (g.at === undefined ? '' : `;--p${k}:${n(g.at)}`) + (g.y === undefined ? '' : `;--y${k}:${g.y}`)
const lines = (g, k) => g.say.length ? `<span class="wd ${k}${g.side === 'after' ? ' after' : ''}"${g.side === 'after' ? '' : ` style="--in:${g.in}"`}>${g.say.map(([s, z, c]) => `<span${c ? ' class="s"' : ''} style="--z:${z}">${s}</span>`).join(' ')}</span>` : ''
const marks = (g, k) => (g.marks ?? []).map(([s, p]) => `<span class="mk ${k}" style="--p:${n(p)}">${s}</span>`).join('')
const inner = (t, thumb) => `<span class="tk"></span>${t.dark ? `<span class="dk" style="--p:${n(t.dark)}"></span>` : ''}${(t.stops ?? []).map(([s, p]) => `<span class="sp" style="--q:${p};--zd:${t.d.label};--zp:${t.p.label}">${s}</span>`).join('')}${lines(t.d, 'd')}${lines(t.p, 'p')}${thumb}`
const label = (t) => t.label ? `<span class="lb" style="--zd:${t.d.label};--zp:${t.p.label}">${t.label.map((s) => `<span>${s}</span>`).join('')}</span>` : ''
// The stops of a track with three of them stand at a share of the way to its thumb
export function draw(id, name) {
  const t = LIST.find((q) => q.id === id)
  if (!t) { problems.push(`no track ${id}`); return '' }
  const th = !t.state ? '' : t.button ? `<a class="th ${t.state}" href="https://fractera.ai"><span>Get</span> <span>Fractera</span> <span>free</span></a>` : `<span class="th ${t.state}">${label(t)}</span>`
  const mk = marks(t.d, 'd') + marks(t.p, 'p')
  return `<div class="row${mk ? ' marked' : ''}" id="r-${t.id}"${t.button ? '' : ` role="img" aria-label="Fractera | ${name}"`} style="${vars(t.d, 'd')};${vars(t.p, 'p')}">${inner(t, th)}${mk}</div>`
}
export function house(name) {
  const { d, p } = HOUSE, poly = (H, k) => `--hx${k}:${H.x}%;--hw${k}:${n(H.to - H.x)}%;--hh${k}:${H.h};--hl${k}:${H.left};--hr${k}:${H.right};--ht${k}:${H.top}%`
  return `<div class="abode" role="img" aria-label="Fractera | ${name}" style="${poly(d, 'd')};${poly(p, 'p')}"><span class="house"></span>${['telegram', 'inside', 'claude'].map((id) => draw(id, name).replace(/ role="img" aria-label="[^"]*"/, '')).join('')}</div>`
}
// The scene: one control in three versions
export function scene(v) {
  const t = LIST.find((q) => q.id === 'hero'), { name, ask } = VARIANTS[v]
  const th = [
    '<span class="th waits slide"><input type="range" min="0" max="100" step="25" value="0" aria-label="Slide to the end to post the plum cake recipe" aria-valuetext="asked"><span class="grip"><i></i><i></i><i></i></span></span>',
    '<button class="th waits tap" type="button" aria-label="Yes, post the plum cake recipe"><span class="lb" style="--zd:88;--zp:34"><span>Yes</span></span></button>',
    '<button class="th waits hold" type="button" aria-label="Press and keep to post the plum cake recipe"><span class="ring"><span><i></i></span><span><i></i></span></span><span class="lb" style="--zd:72;--zp:26"><span>Hold</span></span></button>',
  ][v]
  return `<div class="row" data-way="${name.toLowerCase()}" style="${vars(t.d, 'd')};${vars(t.p, 'p')}">${inner(t, th)}</div><div class="tell"><p class="ask">${ask}</p><p class="then" role="status"></p><button class="btn quiet undo" type="button" hidden>Undo</button></div>`
}
export { HOLD }
