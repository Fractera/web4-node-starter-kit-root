// Draws every paper of list.mjs and refuses what breaks the rule of the page. What a word does inside its paper is measured in the browser (measure.mjs).
import { NOTES, SCENES } from './list.mjs'
import { ASK, ASKS, HERE, WAYS, WORDS } from './words.mjs'
import { hand, inked, written } from './hand.mjs'

export const problems = [], count = { papers: 0, waiting: 0, signed: 0, printed: 0, blank: 0 }
const say = (t) => problems.push(t), V = ['d', 't', 'm'], KEY = { d: '', t: 't', m: 'm' }, r1 = (v) => +v.toFixed(1)
const minutes = (t) => { const [h, m] = t.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m }

// the pile: a sheet stands under the one before it by the time that passed between them
{ const s = SCENES.pile; for (const v of V) for (const p of s.list) p[v][1] = r1(s.first + (minutes(p.clock) - minutes(s.list[0].clock)) * s.step[v]) }

// what the list itself must keep
for (const [id, s] of Object.entries(SCENES)) {
  const waits = s.list.filter((p) => p.state === 'waits'), lines = waits.reduce((n, p) => n + (p.id === 'n7' ? WAYS.length : 1), 0)
  if (lines !== s.waits) say(`${id}: ${lines} lines wait instead of ${s.waits}`)
  for (const p of s.list) { count.papers++; count[{ waits: 'waiting', signed: 'signed', printed: 'printed', blank: 'blank' }[p.state]]++; if (p.state === 'signed' && !p.hand) say(`${id} ${p.id}: a signed line without its writing`); if (p.state !== 'signed' && p.hand) say(`${id} ${p.id}: handwriting where nobody has said yes`); if (!['plain', 'torn', 'zig', 'fold'].includes(p.edge)) say(`${id} ${p.id}: edge ${p.edge}`) }
  if (!s.alone && id !== 'pile') for (const v of V) for (let i = 1; i < s.list.length; i++) { const [a, b] = [s.list[i - 1][v], s.list[i][v]], near = (x, y) => Math.abs(x - y) / Math.max(x, y) < 0.08; if (near(a[2], b[2]) && near(a[3], b[3])) say(`${id} ${v}: ${s.list[i - 1].id} and ${s.list[i].id} are as good as equal`) }
}

// one shape, straight edges, and one edge of its kind
function skin(p) {
  const [w, h] = [p.d[2], p.d[3]], n = Math.round(w / 15)
  const torn = (y, up) => Array.from({ length: n + 1 }, (_, i) => `${r1((w * i) / n)} ${r1(y + up * [0, 5, 2, 7, 3, 1, 6, 2, 4][(i * 5) % 9])}`).join('L')
  const zig = () => { const k = Math.round(w / 16) * 2; return Array.from({ length: k + 1 }, (_, i) => `${r1(w - (w * i) / k)} ${i % 2 ? h : h - 8}`).join('L') }
  const f = Math.min(w, h) * 0.15
  const d = p.edge === 'torn' ? `M${torn(0, 1)}V${h}H0Z` : p.edge === 'zig' ? `M0 0H${w}V${h - 8}L${zig()}Z` : p.edge === 'fold' ? `M0 0H${r1(w - f)}L${w} ${r1(f)}V${h}H0Z` : `M0 0H${w}V${h}H0Z`
  return `<svg class="skin" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/>${p.edge === 'fold' ? `<path class="flap" d="M${r1(w - f)} 0V${r1(f)}H${w}Z"/>` : ''}</svg>`
}
const cross = '<svg class="cross" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3L17 17M17 3L3 17"/></svg>'
export const line = (waits, inner = '') => `<div class="sign${waits ? ' waits' : ''}">${inner}${cross}<i class="rule"></i></div>`
const vars = (p) => V.map((v) => ['x', 'y', 'w', 'h', 'r', 'f', 's'].map((k, i) => `--${KEY[v]}${k}:${p[v][i]}${k === 'r' ? 'deg' : ''}`).join(';')).join(';')
const words = (id) => (WORDS[id] ?? '').replace(/\{\{(\w+)\}\}/g, (m, t) => hand(t, 'mend'))

function inside(p) {
  if (p.id === 'sheet') { const w = written('Yes'); return `<div class="in">${ASK}${line(true, w.svg)}<div class="at"><span class="hold"><button type="button" id="yes" aria-describedby="ask">Yes</button><button type="button" id="undo" hidden>Undo</button></span><p id="then" role="status">${HERE}</p></div></div>` }
  if (p.id === 'n7') return `<div class="in"><p class="top"><time>${p.clock}</time> <b>Three ways to seat eleven</b></p><ul class="ways" role="list">${WAYS.map((t) => `<li><p>${t}</p>${line(true)}</li>`).join('')}</ul></div>`
  if (p.clock) return `<div class="in"><p class="top"><time>${p.clock}</time> <span>${WORDS[p.id]}</span></p></div>`
  if (p.state === 'blank') return ''
  const foot = p.state === 'signed' ? line(false, p.hand ? hand(p.hand, '', p.from) : '') : p.state === 'waits' ? `${ASKS[p.id] ? `<p class="q"><b>${ASKS[p.id]}</b></p>` : ''}${line(true)}` : p.id.startsWith('s') ? '<div class="sign"><i class="rule"></i></div>' : ''
  return `<div class="in">${words(p.id)}${foot}</div>`
}
export function draw(id) {
  const s = SCENES[id]
  return s.list.map((p) => `<div class="paper on-${p.tone} is-${p.state}${p.edge === 'fold' ? ' fold' : ''}" id="p-${p.id}" style="${vars(p)}">${skin(p)}${inside(p)}</div>`).join('')
}
export const size = (id) => V.map((v) => `--${KEY[v]}W:${SCENES[id].frame[v][0]};--${KEY[v]}H:${SCENES[id].frame[v][1]}`).join(';')

// the house: its outline is open where a rule leads through it, and no line lies across an opening
export function house() {
  const s = SCENES.house
  return V.map((v) => {
    const [l, r, floor, eaves, top] = s.walls[v], mid = (l + r) / 2, [W, H] = s.frame[v], cut = (side) => s.doors[v].filter((q) => q[0] === side)
    const wall = (x, side) => { let y = eaves, d = ''; for (const [, a, n] of cut(side)) { d += `M${x} ${y}V${a}`; y = a + n } return `${d}M${x} ${y}V${floor}` }
    let x = l, ground = ''; for (const [, a, n] of cut('floor')) { ground += `M${x} ${floor}H${a}`; x = a + n } ground += `M${x} ${floor}H${r}`
    const over = (r - l) * 0.05, slope = (eaves - top) / (mid - l)
    const rules = s.rules[v].map(([a, b, n]) => (cut('floor').length ? `M${a} ${b}V${b + n}` : `M${a} ${b}H${a + n}`)).join('')
    return `<svg class="house on-${v}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M${r1(l - over)} ${r1(eaves + over * slope)}L${mid} ${top}L${r1(r + over)} ${r1(eaves + over * slope)}"/><path d="${wall(l, 'left')}${wall(r, 'right')}${ground}"/><path class="lead-in" d="${rules}"/></svg>`
  }).join('')
}
// the notebook: the date and the source in print, what was said by hand
export function notebook() {
  return `<ol role="list" class="notes">${NOTES.map(([day, from, said, near]) => `<li${near ? ' class="near"' : ''}><p><time>${day}</time><span>${from}</span></p>${hand(said)}</li>`).join('')}</ol>`
}
export const notesWide = () => Math.max(...NOTES.map(([, , t]) => inked(t).w))
