// Draws the seats of list.mjs. It refuses: a leg that does not end exactly on the floor line, a seat that waits and has the red of yes, a seat across a
// word, a word nearer than 28 px to a thing that is not its own, a word that does not fit the place it is written on, a wrong hour or a wrong day.
import { existsSync, readFileSync } from 'node:fs'
import { BUILDS, THINGS, poly, rect } from './builds.mjs'
import { DAY, HEROES, LIST } from './list.mjs'

const HERE = new URL('.', import.meta.url), NEAR = 28
const widths = existsSync(new URL('widths.json', HERE)) ? JSON.parse(readFileSync(new URL('widths.json', HERE), 'utf8')) : {}
export const problems = []
const say = (t) => problems.push(t)
const n1 = (v) => +(+v).toFixed(1)
const move = (q, x, y, k = 1) => q.map(([a, b]) => [x + a * k, y + b * k])
export const wide = (text, size) => { const w = widths[text]; if (!w) { say(`no width for «${text}» (widths.py)`); return size * text.length * 0.5 } return (w * size) / 100 }

// ---- distances
const area = (ps) => ps.reduce((s, p, i) => { const q = ps[(i + 1) % ps.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const cross = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b) }
const inside = (p, ps) => { let on = false; for (let i = 0, j = ps.length - 1; i < ps.length; j = i++) { const [a, b] = [ps[i], ps[j]]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) on = !on } return on }
const seg = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], l = d[0] ** 2 + d[1] ** 2, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / l)) : 0; return Math.hypot(p[0] - a[0] - d[0] * t, p[1] - a[1] - d[1] * t) }
export function gap(p, q) {
  if (p.some((v) => inside(v, q)) || q.some((v) => inside(v, p))) return 0
  let m = Infinity
  p.forEach((a, i) => q.forEach((c, j) => { const b = p[(i + 1) % p.length], d = q[(j + 1) % q.length]; if (cross(a, b, c, d)) m = 0; m = Math.min(m, seg(a, c, d), seg(c, a, b)) }))
  return m
}
export const quad = ([x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]

// ---- one seat
export function seat(where, kind, w, h, opt = {}) {
  const b = BUILDS[kind]?.(w, h, opt)
  if (!b) { say(`${where}: no build «${kind}»`); return { seat: 0, parts: [], feet: [] } }
  const low = Math.max(...b.parts.flatMap(([, , q]) => q.map((p) => p[1])))
  if (low > 0.01) say(`${where}: the ${kind} goes ${low.toFixed(1)} under the floor`)
  for (const x of b.feet) if (!b.parts.some(([, , q]) => q.some((p) => Math.abs(p[1]) < 0.01 && Math.abs(p[0] - x) < w * 0.09 + 2))) say(`${where}: a leg of the ${kind} does not end on the floor line`)
  if (!b.plan && !b.feet.length) say(`${where}: the ${kind} stands on nothing`)
  return b
}
const path = ([c, d]) => `<path class="${c}" d="${d}"/>`
const group = (cls, x, y, parts) => `<g class="${cls}" transform="translate(${n1(x)} ${n1(y)})">${parts.map(path).join('')}</g>`

// ---- the pictures
export const pictures = {}, nights = {}
export let count = 0
const WAITS = new Set(['post', 'bag'])
for (const [name, looks] of Object.entries(LIST)) for (const [look, c] of Object.entries(looks)) {
  const [W, H] = c.size, F = c.floor, where = `${name} ${look}`, solid = [], words = {}
  let inner = ''
  const put = (cls, x, y, parts, who) => { inner += group(cls, x, y, parts); for (const p of parts) solid.push({ who, q: move(p[2], x, y), c: p[0] }) }
  if (c.lamp) {
    const [x, top, r] = c.lamp, u = r / 190, light = F - c.table[1] * 166
    put('milk', 0, 0, [poly('s', [[x - r * 0.5, top + 96 * u], [x + r * 0.5, top + 96 * u], [x + r * 0.95, light], [x - r * 0.95, light]]), rect('t', x - 2, 0, 4, top + 4), poly('p', [[x - r * 0.18, top], [x + r * 0.18, top], [x + r * 0.5, top + 96 * u], [x - r * 0.5, top + 96 * u]])], 'lamp')
    put('milk', x, F, THINGS.table(0, 0, c.table[1]), 'table')
    put('milk', x, light, THINGS.computer(0, 0, c.table[1]), 'computer')
    if (Math.abs(x - c.table[0]) > 0.1) say(`${where}: the lamp does not hang over the table`)
    for (const [x0, y0, x1, y1] of c.lines) { const t = look === 'd' ? 3 : 2, d = Math.hypot(x1 - x0, y1 - y0), a = [(-(y1 - y0) / d) * t, ((x1 - x0) / d) * t]; put('milk', 0, 0, [poly('t', [[x0 + a[0], y0 + a[1]], [x1 + a[0], y1 + a[1]], [x1 - a[0], y1 - a[1]], [x0 - a[0], y0 - a[1]]])], 'line') }
  }
  for (const [kind, x, w, h, state, o] of c.seats) {
    count++
    const b = seat(where, kind, w, h, o)
    const xs = b.parts.flatMap((p) => p[2].map((q) => q[0] + x))
    if (!o.out && (Math.min(...xs) < -0.5 || Math.max(...xs) > W + 0.5)) say(`${where}: the ${kind} is cut`)
    if (h > F + 0.5) say(`${where}: the ${kind} is cut above`)
    if (state === 'red' && (WAITS.has(o.on) || (kind === 'kit' && o.done < 3))) say(`${where}: the ${kind} waits and is red`)
    if (WAITS.has(o.on) && state !== 'milk') say(`${where}: the ${kind} waits and is not milk`)
    put(state, x, F, b.parts, 'seat')
    if (o.on) put(state, x + (o.dx ?? 0), F - b.seat, THINGS[o.on](0, 0, o.u ?? (look === 'd' ? 1 : 0.6)), 'thing')
    if (kind === 'sofa') for (const [key, [text, size, place, y, hold]] of Object.entries(c.words)) {
      words[key] = [text, size, x + b.places[place], y - 0, hold]
      const room = (b.places[1] - b.places[0]) - 14
      if (wide(text, size) > room) say(`${where}: «${text}» is ${wide(text, size).toFixed(0)} wide, its place ${room.toFixed(0)}`)
      const free = b.places.length - o.free <= place
      if (free !== (key === 'yes')) say(`${where}: «${text}» sits on the wrong place`)
    }
  }
  if (c.days) {
    const { from, to, first, last, u, big, room } = c.days, n = last - first + 1, pitch = (to - from - room) / (n - 1), y = F - c.seats[0][3]
    let x = from, seen = 0
    for (let d = first; d <= last; d++) {
      if (d === DAY.day) { x += room / 2 - pitch / 2; put('milk', x, y, THINGS.bulb(0, 0, big * (look === 'd' ? 1 : 0.9)), 'bulb'); const s = c.word[1]; words.day = [c.word[0], s, x + 62 * big + NEAR + 2, y - 122 * big, 'l']; x += room / 2 + pitch / 2 } else { put('milk', x, y, THINGS[`day${(d * 7 + (d >> 2)) % 5}`](0, 0, u), `day ${d}`); x += pitch }
      seen++
    }
    pictures.days = { ...pictures.days, [look]: seen }
  }
  if (c.hours) {
    const min = (t) => { const [h, m] = t.split(':').map(Number); return (h * 60 + m + 720) % 1440 }, { from, to, start, end, w, drop } = c.hours, a = min(start), z = min(end), at = (m) => from + ((to - from) * (m - a)) / (z - a), marks = []
    for (let m = Math.ceil(a / 60) * 60; m <= z; m += 60) marks.push(m)
    // the light of the window: it leans one way before the middle of the night and the other way after it
    const mid = (a + z) / 2
    put('milk', 0, F, marks.map((m) => { const lean = ((m - mid) / (z - mid)) * drop * 0.62, x = at(m); return poly(m - 720 >= 360 ? 'm' : 's', [[x - w / 2, 9], [x + w / 2, 9], [x + w / 2 - lean, 9 + drop], [x - w / 2 - lean, 9 + drop]]) }), 'light')
    for (const [i, s] of c.seats.entries()) if (Math.abs(s[1] - (i ? to : from)) > 0.1) say(`${where}: a chair does not stand at its hour`)
    nights[look] = { marks: marks.length, minutes: z - a, start, end }
  }
  if (c.line) inner += path(rect('f', 0, F, W, look === 'd' && W > 60 ? 6 : 4))
  for (const [key, w] of Object.entries(c.words ?? {})) if (!words[key]) words[key] = w
  for (const [key, w] of Object.entries(words)) {
    const [text, size, x, y, hold, own] = w, ww = wide(text, size), ink = quad([x - (hold === 'm' ? ww / 2 : 0), y - size * 0.36, ww, size * 0.66])
    if (ink[0][0] < 14 || ink[1][0] > W - 12) say(`${where}: «${text}» leaves the page (${ink[0][0].toFixed(0)} ${ink[1][0].toFixed(0)})`)
    if (name === 'sofa') continue
    for (const s of solid) { if (s.who === own && own !== 'line') continue; const g = gap(ink, s.q), need = s.who === 'line' ? 12 : NEAR; if (g < need - 0.5 && !(s.who === 'bulb' && key === 'day')) say(`${where}: «${text}» is ${g.toFixed(0)} px from ${s.who}`) }
  }
  if (c.button) { const [k, x, w, h] = c.seats[0], b = seat(where, k, w, h); c.button[1] = n1(F - b.seat - c.button[3] / 2 + 2); if (c.button[2] > w * 0.6 || Math.abs(c.button[0] - x) > 0.1) say(`${where}: the button does not stand on the seat`) }
  pictures[name] = { ...pictures[name], [look]: { W, H, inner, words, button: c.button } }
}

// ---- the three first screens
export const heroes = {}
for (const [id, hero] of Object.entries(HEROES)) for (const look of ['d', 'm']) {
  const c = hero[look], base = c.seats.map(([kind, x, w, h, y]) => ({ kind, x, w, h, y: y ?? c.floor, b: seat(`draft ${id} ${look}`, kind, w, h) }))
  const place = (row, i) => { const s = base[i], [x, k, y] = row ? row[i] : [s.x, 1]; return { x, k, y: y ?? s.y } }
  const states = { 0: base.map((_, i) => place(c.row, i)), ...Object.fromEntries([1, 2, 3].map((n) => [n, base.map((_, i) => place(c.pick[n], i))])) }
  const W = look === 'd' ? 1440 : 390
  // the words beside the chairs: on a computer the headline and the column at the left, on both the request with its buttons
  const boxes = {}
  if (look === 'd') {
    const L = c.lines === 2 ? [['Your personal AI assistant', 0], ['in Telegram', 1]] : [['Your personal', 0], ['AI assistant', 1], ['in Telegram', 2]]
    for (const [t, i] of L) boxes[t] = [48, 84 + i * c.h1 * 0.9 + c.h1 * 0.12, wide(t, c.h1) * 0.955, c.h1 * 0.7]
    const top = c.lines === 2 ? 540 : 84 + c.h1 * 2.7 + 24
    boxes.column = [48, top, 560, c.lines === 2 ? 262 : 240]
  }
  const [ax, ay, aw] = c.ask
  for (const n of [0, 1, 2, 3]) {
    const mine = { ...boxes, request: look === 'd' ? [ax, ay, aw, n ? (aw > 400 ? 128 : 160) : aw > 400 ? 64 : 98] : [ax, ay, aw, n ? 104 : 48] }
    for (const [i, s] of states[n].entries()) {
      count += n ? 0 : 1
      const q = base[i].b.parts.map((p) => move(p[2], s.x, s.y, s.k))
      for (const [what, b] of Object.entries(mine)) { const g = Math.min(...q.map((p) => gap(quad(b), p))); if (g < (look === 'd' ? NEAR - 0.5 : 9.5)) say(`draft ${id} ${look}, ${n ? `${n} taken` : 'the row'}: «${what}» is ${g.toFixed(0)} px from the ${base[i].kind}`) }
      if (n === i + 1 && s.k < Math.max(...states[n].map((t) => t.k)) - 0.001) say(`draft ${id} ${look}: the chair that was taken does not come forward`)
    }
  }
  heroes[id] = { ...heroes[id], [look]: { ...c, base, states, boxes, W } }
}

const inMonth = new Date(Date.UTC(DAY.year, DAY.month, 0)).getUTCDate()
if (pictures.days.d !== inMonth) say(`the month has ${inMonth} days and ${pictures.days.d} things`)
delete pictures.days

if (process.argv[1]?.endsWith('seats.mjs')) {
  console.log(`${count} seats, ${Object.keys(pictures).length} pictures, 3 drafts`)
  console.log(problems.length ? problems.map((q) => '  - ' + q).join('\n') + '\n===SEATS_FAILED===' : '===SEATS_OK===')
  process.exit(problems.length ? 1 : 0)
}
