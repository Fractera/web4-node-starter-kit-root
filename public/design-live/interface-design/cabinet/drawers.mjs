// Draws the cabinets of list.mjs and refuses what a real one could not do, or what would break the one rule of the page:
// what stands out waits for you, what waits stands out, and nothing else is orange.
import { APART, CABINETS, GIVE, HOLD, LIFTED, NIGHT, NOTES } from './list.mjs'
export const problems = []
const no = (t) => problems.push(t), n1 = (z) => +z.toFixed(1)
export const cabinets = {}
export const count = { cabinets: 0, drawers: 0, shut: 0, waiting: 0 }

for (const [id, both] of Object.entries(CABINETS)) {
  const { outs = 1, empty = false } = both
  cabinets[id] = { outs, empty }
  for (const v of ['d', 'm']) {
    const c = both[v], W = v === 'd' ? 1440 : 390, right = c.side === 'r'
    let y = c.y0 ?? 0
    const list = c.drawers.map((q, i) => {
      const say = (t) => no(`${id} ${v}, drawer ${i + 1}: ${t}`), next = c.drawers[i + 1]
      if (q.reach > c.L * (1 - 1 / HOLD)) say(`would fall out: ${q.reach} of ${c.L}`)
      if (q.reach > 0 && q.state !== 'waits') say('stands out and does not wait')
      if (q.state === 'waits' && !(q.reach > 0)) say('waits and is shut')
      if (q.state === 'waits' && q.tone) say('an orange thing with a brown tone')
      if (q.reach < 0) say('goes in behind the front line')
      if (next && Math.abs(q.h - next.h) < APART * Math.max(q.h, next.h)) say(`as high as the next: ${q.h} and ${next.h}`)
      if (next && q.tone && q.tone === next.tone) say('the same brown as the next')
      const x = right ? c.F - c.L + q.reach : c.F - q.reach, out = { ...q, x, y, w: c.L }
      if (q.state === 'waits' && (right ? x + c.L > W - 8 : x < 0)) say('its front leaves the window')
      if (q.in && (x + q.tx < 8 || q.tx + q.tw > c.L || (x + q.tx + q.tw > W && W > 0 && !/^step|^first/.test(id)))) say('the words leave the drawer or the window')
      y += q.h
      count.drawers++
      if (q.state === 'waits') count.waiting++; else count.shut++
      return out
    })
    const reach = list.filter((q) => q.reach).map((q) => q.reach)
    if (reach.length !== outs) no(`${id} ${v}: ${reach.length} drawers stand out where ${outs} are promised`)
    if (new Set(reach).size !== reach.length) no(`${id} ${v}: two drawers stand out by the same length`)
    count.cabinets++
    cabinets[id][v] = { ...c, right, top: c.y0 ?? 0, H: Math.max(y, c.wall?.floor ?? 0), end: y, x: right ? c.F - c.L : c.F, list }
  }
  const [d, m] = [cabinets[id].d, cabinets[id].m]
  if (outs && d.list.filter((q) => q.state === 'waits').length !== m.list.filter((q) => q.state === 'waits').length) no(`${id}: a phone and a computer promise different things`)
}
if (NIGHT.reduce((s, [, m]) => s + m, 0) !== 440) no('from 23:40 to 07:00 are 440 minutes')
{ let t = 23 * 60 + 40; for (const [clock, m] of NIGHT) { t += m; const at = `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; if (at !== clock) no(`the night: ${clock} is ${at}`) } }
{ const a = (v) => cabinets.step1[v].list.map((q) => q.h).join(); for (const v of ['d', 'm']) for (const s of ['step2', 'step3']) if (cabinets[s][v].list.map((q) => q.h).join() !== a(v)) no(`${s} ${v} is another cabinet than step1`) }

const box = (x, y, w, h, p = '') => `--${p}x:${n1(x)};--${p}y:${n1(y)};--${p}w:${n1(w)};--${p}h:${n1(h)}`
// the drawer of the scene is drawn shut, on the same spot as its neighbours, and is moved out from there: at home nothing of it is moved or rounded
const athome = (id, i, v, p = v === 'm' ? 'm' : '') => { const c = cabinets[id][v], q = c.list[i]; return box(c.F, q.y, q.w, q.h, p) }
export const drawer = (id, i, v, p = v === 'm' ? 'm' : '') => { const q = cabinets[id][v].list[i]; return box(q.x, q.y, q.w, q.h, p) + (q.in ? `;--${p}tx:${q.tx};--${p}tw:${q.tw}` : '') }
const pair = (d, m) => [d && box(...d), m && box(...m, 'm')].filter(Boolean).join(';')
export const size = (id) => { const { d, m } = cabinets[id]; return `--H:${n1(d.H)};--mH:${n1(m.H)}` }
// a cabinet: its dark inside, then its drawers. Computer and phone share the drawers when they have the same number, else each has its own.
export function draw(id, slots, first = '') {
  const { d, m, empty } = cabinets[id]
  let out = `<i class="body${empty ? ' empty' : ''}" style="${pair([d.x, d.top, d.L, d.end - d.top], [m.x, m.top, m.L, m.end - m.top])}"></i>`
  if (empty) return out
  const one = (q, style, only = '') => { const inside = q.in ? slots[q.in] ?? (no(`${id}: nothing for ${q.in}`), '') : ''; return `<div class="dr ${q.state === 'waits' ? 'waits' : 'tone-' + q.tone}${d.right ? ' right' : ''}${only}" style="${style}">${inside ? `<div class="in">${inside}</div>` : ''}</div>` }
  if (id === 'hero') {
    // the drawer of the scene is one element for both windows; the shut ones are drawn for each
    for (const [c, v, only] of [[d, 'd', ' only-d'], [m, 'm', ' only-m']]) out += c.list.map((q, i) => (q.state === 'waits' ? '' : one(q, drawer(id, i, v), only))).join('')
    const at = (c) => c.list.findIndex((q) => q.state === 'waits')
    return out + (first ? `<div class="dr waits" id="drawer" style="${athome(id, at(d), 'd')};${athome(id, at(m), 'm')}">${first}</div>` : `<div class="dr waits" style="${drawer(id, at(d), 'd')};${drawer(id, at(m), 'm')}"></div>`)
  }
  if (d.list.length !== m.list.length) { no(`${id}: a phone has another number of drawers`); return out }
  return out + d.list.map((q, i) => one(q, `${drawer(id, i, 'd')};${drawer(id, i, 'm')}`)).join('')
}
// how far the drawer of the scene goes, and where it stands
export const scene = () => { const o = {}; for (const v of ['d', 'm']) { const c = cabinets.hero[v], q = c.list.find((k) => k.state === 'waits'), p = v === 'm' ? 'm' : ''; o[`${p}reach`] = q.reach; o[`${p}top`] = q.y; o[`${p}tall`] = q.h; o[`${p}front`] = c.F } o.give = GIVE; return o }

// the outline of the house: two walls, a roof, a floor, and two narrow openings
const line = (v) => {
  const { x, w, eaves, floor, gaps } = cabinets.house[v].wall, r = x + w, mid = x + w / 2, g = Object.fromEntries(gaps.map((k) => [k[0], k])), flat = gaps.filter((k) => k[0] === 'floor')
  const [l0, l1] = g.left ? [g.left[1], g.left[1] + g.left[2]] : [null, null], [r0, r1] = g.right ? [g.right[1], g.right[1] + g.right[2]] : [null, null]
  let d = `M${x} ${l0 ?? floor}V${eaves}L${mid} 2L${r} ${eaves}V${r0 ?? floor}`
  if (l0) d += `M${x} ${l1}V${floor}H${r}V${r1}`
  if (flat.length) d += `M${x} ${floor}` + flat.map(([, a, b]) => `H${a}M${a + b} ${floor}`).join('') + `H${r}`
  return d
}
export const LINKS = { d: [[330, 329, 110], [1000, 483, 110]], m: [[68, 346, 44], [308, 346, 44]] } // the thin rules: x, y, length
export function house() {
  const svg = (v, W, H) => `<svg class="wall only-${v}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${line(v)}${LINKS[v].map(([x, y, l]) => `M${x} ${y}${v === 'd' ? 'h' : 'v'}${l}`).join('')}"/></svg>`
  const { d, m } = cabinets.house
  for (const [v, c] of [['d', d], ['m', m]]) { const { x, w, eaves, floor } = c.wall; if (c.F < x + 20 || c.F + c.L > x + w - 20 || c.top < eaves + 8 || c.end > floor - 8) no(`house ${v}: the cabinet does not fit the house`) }
  return svg('d', 1440, n1(d.H)) + svg('m', 390, n1(m.H + 44))
}
// the cards seen from the side: edges of uneven height and thickness, always the same ones; one is lifted out and leaves its gap
export function cards() {
  const wave = (i) => (Math.sin(i * 2.3) + Math.sin(i * 0.71 + 1)) / 2
  let drawn = 0
  const svg = (v, W) => {
    const c = cabinets.memory[v], { from, to, h } = c.cards, step = (to - from) / NOTES, p = ['', '']
    for (let i = 0; i < NOTES; i++) { if (i === LIFTED) continue; const k = n1(h * (0.72 + 0.26 * Math.abs(wave(i)))), t = n1(step * (0.5 + 0.12 * wave(i + 5))); p[i % 3 === 1 ? 1 : 0] += `M${n1(c.F + from + i * step)} ${n1(h - k)}h${t}V${h}h-${t}z`; drawn++ }
    return `<svg class="cards only-${v}" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${p[0]}"/><path class="worn" d="${p[1]}"/></svg>`
  }
  const out = svg('d', 1440) + svg('m', 390)
  if (drawn !== 2 * (NOTES - 1)) no('another number of cards')
  return out
}
