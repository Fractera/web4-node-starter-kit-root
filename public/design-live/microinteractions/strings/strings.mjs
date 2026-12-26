// Draws every string of list.mjs and refuses what breaks the rule of the page. What a string does near a word is measured in the browser (look.mjs).
import { SCENES, TIME } from './list.mjs'
import { bend, swing } from './shape.mjs'
import { LABELS } from './words.mjs'

export const problems = [], count = { strings: 0, held: 0, still: 0, thin: 0, loose: 0, swing: 0, cut: 0 }
const say = (t) => problems.push(t), V = ['d', 't', 'm'], KEY = { d: '', t: 't', m: 'm' }, r1 = (v) => Math.round(v * 10) / 10
const minutes = (t) => { const [h, m] = t.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m }
const dot = (x, y, size, name) => `<path class="${name}" d="M${r1(x)} ${r1(y)}h0" style="--w:${r1(size)}"/>`
export const pegSize = (w) => Math.max(18, w * 1.8)

// what the list itself must keep
for (const [id, s] of Object.entries(SCENES)) {
  if (id !== 'press') { const held = s.list.filter((q) => q.state === 'held').length; if (held !== s.waits) say(`${id}: ${held} strings wait instead of ${s.waits}`) }
  if (!s.alone && !s.list.some((q) => q.state !== 'held')) say(`${id}: no string is quiet`)
  if (s.list.filter((q) => q.state === 'held').length * 2 > s.list.length && !s.alone) say(`${id}: most strings are not straight`)
  for (const q of s.list) {
    count.strings++; count[q.state]++
    V.forEach((v, i) => {
      const p = q[v], long = Math.hypot(p[2] - p[0], p[3] - p[1]), off = p.length > 4 ? Math.abs((p[2] - p[0]) * (p[1] - p[5]) - (p[0] - p[4]) * (p[3] - p[1])) / long : 0
      if (q.state === 'held' && off < Math.max(30, q.w[i])) say(`${id} ${v} ${q.id}: it waits and is not pulled (${off.toFixed(0)})`)
      if (q.state !== 'held' && p.length > 4) say(`${id} ${v} ${q.id}: a quiet string with a peg`)
    })
  }
  if (s.row) V.forEach((v, i) => {
    const row = s.list.filter((q) => !q.apart), gaps = row.slice(1).map((q, k) => q[v][1] - row[k][v][1]), near = (a, b, by) => Math.abs(a - b) / Math.max(a, b) < by
    row.slice(1).forEach((q, k) => { if (near(q.w[i], row[k].w[i], 0.12)) say(`${id} ${v}: ${row[k].id} and ${q.id} are as good as equally thick`); if (gaps[k] <= 0) say(`${id} ${v}: ${q.id} is out of its order`) })
    gaps.slice(1).forEach((g, k) => { if (near(g, gaps[k], 0.06)) say(`${id} ${v}: equal distances ${gaps[k]} and ${g}`) })
  })
}

// one string: its shape, and its peg if it is held
function shape(q, v) {
  const p = q[v], [x1, y1, x2, y2] = p
  if (q.state === 'held') return `M${x1} ${y1}L${p[4]} ${p[5]}L${x2} ${y2}`
  if (q.state === 'loose') { const h = q.sag[v], w = x2 - x1, at = (a, b) => `${r1(x1 + w * a)} ${r1(y1 + h * b)}`; return `M${x1} ${y1}C${at(-0.06, 0.72)} ${at(0.1, 1.06)} ${at(0.4, 1.02)}S${at(0.68, 0.66)} ${x2} ${y2}` } // it hangs down at one end and lies on the ground
  if (q.state === 'swing') { const [at, share, round, all] = q.shape; return bend(x1, y1, x2, x1 + (x2 - x1) * at, all[v] * share, round) }
  if (q.state === 'cut') { const [a, b] = q.cut[v]; return `M${x1} ${y1}H${a}M${b} ${y1}H${x2}` }
  return `M${x1} ${y1}L${x2} ${y2}`
}
const path = (q, v, d = shape(q, v)) => { const i = V.indexOf(v), w = q.w[i]; return `<path class="s is-${q.state}" data-s="${q.id}" d="${d}" style="--w:${w}"/>${q.state === 'held' ? dot(q[v][4], q[v][5], pegSize(w), 'peg') + dot(q[v][4], q[v][5], pegSize(w) * 0.42, 'hole') : ''}` }

// the night: places by the clock, heights by the number of things
export const hourAt = (v, clock) => { const s = SCENES.night, p = s.list[0][v], from = minutes(s.hours[0][0]), k = (minutes(clock) - from) / (minutes('07:00') - from), a = v === 'd' ? 0 : 1; return p[a] + (p[a + 2] - p[a]) * k }
function night(v) {
  const s = SCENES.night, [x1, y1, x2, y2] = s.list[0][v], flat = v === 'd', pt = (a, b) => (flat ? `${r1(a)} ${r1(y1 - b)}` : `${r1(x1 + b)} ${r1(a)}`)
  let d = `M${x1} ${y1}`
  for (const [clock, n, side] of s.hours) { if (!n) continue; const a = hourAt(v, clock), h = n * s.unit[v] * (flat ? side : 1), b = 20 + Math.abs(h) * 0.22; d += `L${pt(a - b, 0)}C${pt(a - b * 0.45, 0)} ${pt(a - b * 0.55, h)} ${pt(a, h)}S${pt(a + b * 0.45, 0)} ${pt(a + b, 0)}` }
  return `${d}L${x2} ${y2}`
}
// one press, drawn at its moments: a place is the time, a height is how far the string is from its rest
const NAMES = ['You press. The peg answers in <b class="ms" data-ms="answers">{{answers}}</b> ms.', 'On its way up.', 'Highest.', 'Back down, less.', 'Up again, less.', 'Straight and still.']
function press() {
  const s = SCENES.press, out = { d: '', t: '', m: '' }, labels = []
  s.moments.forEach((ms, i) => {
    const [share, round] = i === 0 ? [1, 0] : ms < TIME.fade ? [1, 0] : swing(ms - TIME.fade, TIME.half, TIME.share, TIME.halves), next = s.moments[i + 1], state = i === 0 ? 'held' : share ? 'swing' : 'still', place = {}
    count.strings++; count[state]++
    for (const v of V) {
      const k = s.scale[v], [w0] = [{ d: 11, t: 8, m: 7 }[v]], start = { d: 48, t: 28, m: 34 }[v], a = start + ms * k, pull = share * s.high[v]
      const [x1, y, x2] = v === 'm' ? [158, a, next ? 366 : 430] : [a, { d: 90, t: 66 }[v], next ? start + next * k - { d: 26, t: 20 }[v] : s.frame[v][0] + 40], px = x1 + (Math.min(x2, s.frame[v][0]) - x1) * 0.58
      out[v] += path({ id: `at${ms}`, state, w: [w0, w0, w0], [v]: [x1, y, x2, y, r1(px), y + pull] }, v, bend(r1(x1), r1(y), r1(x2), r1(px), pull, round))
      place[v] = v === 'm' ? [20, a - 14, 122, 16] : [a - (v === 'd' ? 4 : 3), { d: 306, t: 212 }[v], (next ? (next - ms) * k : s.frame[v][0] - a) - 14, { d: 19, t: 15 }[v]]
    }
    labels.push({ own: `at${ms}`, html: `<p><time><b class="ms" data-ms="at${i}">{{at${i}}}</b> ms</time> <br>${NAMES[i]}</p>`, ...place })
  })
  LABELS.press = labels
  return out
}
const pressed = press()

function house(v) {
  const s = SCENES.house, [l, r, floor, eaves, top] = s.walls[v], mid = (l + r) / 2, cut = (side) => s.doors[v].filter((q) => q[0] === side)
  const wall = (x, side) => { let y = eaves, d = ''; for (const [, a, n] of cut(side)) { d += `M${x} ${y}V${a}`; y = a + n } return `${d}M${x} ${y}V${floor}` }
  let x = l, ground = ''; for (const [, a, n] of cut('floor')) { ground += `M${x} ${floor}H${a}`; x = a + n } ground += `M${x} ${floor}H${r}`
  const over = (r - l) * 0.05, slope = (eaves - top) / (mid - l)
  return `<path class="wall" d="M${r1(l - over)} ${r1(eaves + over * slope)}L${mid} ${top}L${r1(r + over)} ${r1(eaves + over * slope)}"/><path class="wall" d="${wall(l, 'left')}${wall(r, 'right')}${ground}"/>`
}
const knots = (v) => SCENES.memory.knots[v].map(([y, r], i, all) => dot(SCENES.memory.list[0][v][0], y, r * 2, r === Math.max(...all.map((q) => q[1])) ? 'knot large' : 'knot')).join('')

const vars = (l) => V.map((v) => ['x', 'y', 'p', 'f'].map((k, i) => `--${KEY[v]}${k}:${r1(l[v][i])}`).join(';')).join(';')
function placed(l) {
  if (l.hour === undefined) return l
  const [clock, n, side] = SCENES.night.hours[l.hour], out = { ...l }
  for (const v of V) { const h = n * SCENES.night.unit[v], a = hourAt(v, clock), [x, y] = SCENES.night.list[0][v]; out[v] = v === 'd' ? [n ? a - 34 : a - 8, side > 0 ? y - h - (n ? 16 : 31) : y + h + 16, n ? 236 : 200, 20] : [x + h + (n ? 26 : 34), a - (v === 't' ? 14 : 12), (v === 't' ? 356 : 338) - x - h, v === 't' ? 20 : 17] }
  if (side > 0) out.up = 'wide'
  return out
}
const label = (q) => { const l = placed(q); return `<div class="lab${l.up ? (l.up === 'wide' ? ' up-d' : ' up') : ''}${l.mid ? ' mid' : ''}${l.disc ? ' in-disc' : ''}" data-own="${l.own}" style="${vars(l)}">${l.html}</div>` }

export function draw(id) {
  const s = SCENES[id]
  return V.map((v) => {
    const inset = (q) => (id === 'house' && q.state === 'still' ? { ...q, [v]: [q[v][0] + q.w[V.indexOf(v)] / 2, q[v][1], q[v][2] - q.w[V.indexOf(v)] / 2, q[v][3]] } : q) // a round end stops at the wall
    const body = id === 'press' ? pressed[v] : s.list.map(inset).map((q) => path(q, v, id === 'night' && q.id === 'long' ? night(v) : undefined)).join('')
    const extra = id === 'house' ? house(v) : '', more = id === 'memory' ? knots(v) : id === 'night' ? dot(...s.list[0][v].slice(0, 2), { d: 24, t: 22, m: 20 }[v], 'knot') : ''
    return `<svg class="on-${v}" viewBox="0 0 ${s.frame[v].join(' ')}"${id === 'hero' ? ' preserveAspectRatio="none"' : ''} aria-hidden="true">${extra}${body}${more}</svg>`
  }).join('') + (LABELS[id] ?? []).map(label).join('')
}
export const size = (id) => V.map((v) => `--${KEY[v]}W:${SCENES[id].frame[v][0]};--${KEY[v]}H:${SCENES[id].frame[v][1]}`).join(';')
