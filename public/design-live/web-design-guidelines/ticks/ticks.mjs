// Draws the ticks of list.mjs. A tick is two flat strokes at a right angle: the short one owns the square corner, the long one starts at its side.
// It refuses: strokes that do not share one edge, a tick that waits with a full long stroke, a stroke that ends outside the picture without leave,
// a stroke across a word, a word nearer than 28 px to a thing that is not its own, hours of the night that are not in their true places.
import { existsSync, readFileSync } from 'node:fs'
import { LIST, DAY } from './list.mjs'

const HERE = new URL('.', import.meta.url), NEAR = 28, INK = 3
const widths = existsSync(new URL('widths.json', HERE)) ? JSON.parse(readFileSync(new URL('widths.json', HERE), 'utf8')) : {}
export const problems = []
const say = (t) => problems.push(t)
const f = (v) => { const s = (Math.round(v * 100) / 100).toString(); return s === '-0' ? '0' : s }
const pt = (p) => `${f(p[0])} ${f(p[1])}`
const poly = (ps) => `M${ps.map(pt).join('L')}Z`
const rect = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])
const area = (ps) => ps.reduce((s, p, i) => { const q = ps[(i + 1) % ps.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const same = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01

// ---- one tick
export function tick(k) {
  const a = (k.tilt * Math.PI) / 180, L = [Math.cos(a), -Math.sin(a)], S = [-Math.sin(a), -Math.cos(a)], h = k.t / 2
  const at = (l, s) => [k.x + L[0] * l + S[0] * s, k.y + L[1] * l + S[1] * s]
  const band = (l0, l1, s0, s1) => [at(l0, s0), at(l1, s0), at(l1, s1), at(l0, s1)]
  return { ...k, L, S, h, at, band, corner: band(-h, h, -h, h), shortP: band(-h, h, -h, k.short), longP: band(h, k.long, -h, h), foot: Math.max(...band(-h, h, -h, h).map((p) => p[1])) }
}

function judge(name, k) {
  if (Math.abs(k.L[0] * k.S[0] + k.L[1] * k.S[1]) > 1e-9) say(`${name}: the strokes are not at a right angle`)
  // the start of the long stroke lies whole on the side of the short one
  if (!same(k.longP[0], k.shortP[1]) || !same(k.longP[3], k.at(k.h, k.h)) || k.short < k.h) say(`${name}: the strokes do not meet`)
  if (k.long <= k.short) say(`${name}: the long stroke is not longer than the short one`)
  if (![0, 1, 2].includes(k.strokes)) say(`${name}: ${k.strokes} strokes`)
}

// a stroke that waits is its outline, drawn inside its own edge
const ring = (k, l0, l1, s0, s1, w) => poly(k.band(l0, l1, s0, s1)) + poly(k.band(l0 + w, l1 - w, s0 + w, s1 - w).reverse())
// a tick that is done is one shape of six corners; its area is the area of both strokes
function whole(name, k) {
  const h = k.h, six = [k.at(-h, -h), k.at(k.long, -h), k.at(k.long, h), k.at(h, h), k.at(h, k.short), k.at(-h, k.short)]
  if (Math.abs(Math.abs(area(six)) - Math.abs(area(k.shortP)) - Math.abs(area(k.longP))) > 0.01) say(`${name}: the two strokes do not make the whole`)
  return poly(six)
}
function strokes(name, k) {
  const w = k.t > 100 ? 5 : k.t > 34 ? 4 : INK, out = []
  if (k.strokes === 0) out.push(['full', poly(k.corner)], ['open', ring(k, -k.h, k.h, k.h, k.short, w)])
  else if (k.strokes === 2 && !k.hours) return [['full', whole(name, k)]]
  else out.push(['full', poly(k.shortP)])
  if (k.hours) out.push(...night(name, k))
  else if (k.scene) {
    out.push(['open', ring(k, k.h, k.long, -k.h, k.h, w)])
    out.push(['go', { x: k.longP[3][0], y: k.longP[3][1], turn: -k.tilt, w: k.long - k.h, h: k.t }])
    // the moving stroke lies exactly on its outline
    const g = out.at(-1)[1], a = (-g.turn * Math.PI) / 180, end = [g.x + Math.cos(a) * g.w + Math.sin(a) * g.h, g.y - Math.sin(a) * g.w + Math.cos(a) * g.h]
    if (!same(end, k.longP[1])) say(`${name}: the stroke that fills does not lie on its outline`)
  } else out.push(['open', ring(k, k.h, k.long, -k.h, k.h, w)])
  const full = out.filter(([c]) => c === 'full').length
  if (k.strokes < 2 && full > 1) say(`${name}: it waits and its long stroke is full`)
  return out
}

// ---- the night: minutes along the long stroke, a cut at every full hour
const minutes = (t) => { const [h, m] = t.split(':').map(Number); return (h * 60 + m + 720) % 1440 }
export const nights = {}
function night(name, k) {
  const [from, dawn, to] = k.hours.map(minutes), all = to - from, len = k.long - k.h, place = (m) => k.h + (len * (m - from)) / all
  const cut = k.t > 60 ? 6 : 4, marks = []
  for (let m = Math.ceil(from / 60) * 60; m < to; m += 60) marks.push(m)
  const edges = [from, ...marks, to], out = []
  edges.slice(1).forEach((m, i) => {
    const a = edges[i], l0 = place(a) + (i ? cut / 2 : 0), l1 = place(m) - (m === to ? 0 : cut / 2)
    out.push([m <= dawn ? 'night' : 'full', poly(k.band(l0, l1, -k.h, k.h))])
  })
  if (!marks.includes(dawn)) say(`${name}: the night does not end at a full hour`)
  const hour = place(marks[1]) - place(marks[0])
  for (let i = 1; i < marks.length; i++) if (Math.abs(place(marks[i]) - place(marks[i - 1]) - hour) > 0.01) say(`${name}: the hours are not equal`)
  if (Math.abs((place(marks[0]) - k.h) / hour - (marks[0] - from) / 60) > 0.001) say(`${name}: the first piece is not ${marks[0] - from} minutes`)
  nights[name] = { marks: marks.length, minutes: all }
  return out
}

// ---- what a job makes, flat, at the end of its long stroke: [half width, half height, parts]
const disc = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`
const hand = (x, y, deg, len, w) => { const a = (deg * Math.PI) / 180, d = [Math.sin(a), -Math.cos(a)], n = [d[1], -d[0]], q = (l, s) => [x + d[0] * l + n[0] * s, y + d[1] * l + n[1] * s]; return poly([q(-w / 2, -w / 2), q(len, -w / 2), q(len, w / 2), q(-w / 2, w / 2)]) }
const THINGS = {
  clock: (x, y) => [46, 46, [['thing', disc(x, y, 46)], ['cut', hand(x, y, 0, 33, 7)], ['cut', hand(x, y, 120, 23, 7)]]],
  shop: (x, y) => [60, 46, [['thing', rect(x - 60, y - 46, 120, 92)], ['cut', rect(x - 60, y - 26, 120, 5)], ['cut', rect(x - 46, y - 7, 42, 39)], ['cut', rect(x + 8, y - 7, 38, 8)], ['full', rect(x + 8, y + 14, 38, 18)]]],
  post: (x, y) => [42, 54, [['thing', rect(x - 42, y - 54, 84, 108)], ['cut', rect(x - 30, y - 42, 60, 46)], ['cut', rect(x - 30, y + 16, 60, 7)], ['cut', rect(x - 30, y + 31, 38, 7)]]],
  board: (x, y) => [54, 40, [['thing', rect(x - 54, y - 40, 30, 80)], ['thing', rect(x - 15, y - 40, 30, 52)], ['thing', rect(x + 24, y - 40, 30, 30)]]],
  book: (x, y) => [56, 36, [['thing', poly([[x - 56, y - 36], [x - 3, y - 20], [x - 3, y + 36], [x - 56, y + 20]])], ['thing', poly([[x + 56, y - 36], [x + 3, y - 20], [x + 3, y + 36], [x + 56, y + 20]])]]],
  bag: (x, y) => [48, 54, [['thing', poly([[x - 40, y - 22], [x + 40, y - 22], [x + 48, y + 54], [x - 48, y + 54]])], ['thing', `M${f(x - 24)} ${f(y - 22)}v-8a24 24 0 0 1 48 0v8h-9v-8a15 15 0 0 0 -30 0v8Z`]]],
}
function atEnd(k) {
  const [hw, hh] = THINGS[k.end](0, 0), away = k.end === 'clock' ? hw : Math.min(hw / Math.abs(k.L[0]), hh / Math.abs(k.L[1]))
  const [x, y] = k.at(k.long + away - k.t * 0.3, 0)
  return { parts: THINGS[k.end](x, y)[2], box: [x - hw, y - hh, 2 * hw, 2 * hh] }
}

// ---- what is yours, under the roof
const HOME = {
  files: (x, y, h, u) => [rect(x - 46 * u, y - h, 40 * u, 14 * u), rect(x - 46 * u, y - h + 14 * u, 92 * u, h - 14 * u)],
  calendar: (x, y, h, u) => [rect(x - 48 * u, y - h, 96 * u, 26 * u), ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => rect(x - 48 * u + c * 34 * u, y - (h - 34 * u) + r * ((h - 34 * u + 8 * u) / 3), 28 * u, (h - 34 * u + 8 * u) / 3 - 8 * u)))],
  memory: (x, y, h, u) => [0, 1, 2, 3].map((i) => rect(x - 50 * u + i * 26 * u, y - h * [0.82, 1, 0.68, 0.9][i], 20 * u, h * [0.82, 1, 0.68, 0.9][i])),
  keys: (x, y, h, u) => { const r = 30 * u, i = 12 * u, cy = y - h + r; return [`${disc(x, cy, r)}M${f(x - i)} ${f(cy)}a${f(i)} ${f(i)} 0 1 0 ${f(2 * i)} 0a${f(i)} ${f(i)} 0 1 0 ${f(-2 * i)} 0Z`, rect(x - 8 * u, cy + r - 2 * u, 16 * u, y - cy - r + 2 * u), rect(x + 8 * u, y - 18 * u, 22 * u, 18 * u), rect(x + 8 * u, y - 50 * u, 16 * u, 18 * u)] },
}

// ---- distances
const inside = (p, ps) => { const s = Math.sign(area(ps)); return ps.every((a, i) => { const b = ps[(i + 1) % ps.length]; return s * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) >= 0 }) }
const seg = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(p[0] - a[0] - d[0] * t, p[1] - a[1] - d[1] * t) }
const cross = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b) }
export function gap(p, q) {
  if (p.some((v) => inside(v, q)) || q.some((v) => inside(v, p))) return 0
  let m = Infinity
  p.forEach((a, i) => q.forEach((c, j) => { const b = p[(i + 1) % p.length], d = q[(j + 1) % q.length]; if (cross(a, b, c, d)) m = 0; m = Math.min(m, seg(a, c, d), seg(c, a, b)) }))
  return m
}
const quad = ([x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
const wide = ([text, size]) => { const w = widths[text]; if (!w) { say(`no width for «${text}» (widths.py)`); return size * text.length * 0.5 } return (w * size) / 100 }
// the ink of a word: its capitals and its tails, not its whole line
const inkOf = (w) => { const [, size, x, y, hold] = w, ww = wide(w); return quad([x - (hold === 'm' ? ww / 2 : hold === 'r' ? ww : 0), y - size * 0.4, ww, size * 0.72]) }

// ---- the pictures
export const pictures = {}, all = []
for (const [name, looks] of Object.entries(LIST)) for (const [look, c] of Object.entries(looks)) {
  const [W, H] = c.size, where = `${name} ${look}`, parts = [], solid = [], words = {}
  const list = [...(c.ticks ?? [])]
  if (c.days) {
    const { from, to, foot, first, last, tilt, big, t, short, long } = c.days, n = last - first + 1, pitch = (to - from - big.room) / (n - 1)
    let x = from + pitch / 2 - 2
    for (let d = first; d <= last; d++) {
      const large = d === DAY.day, z = large ? { t: big.t, short: big.short, long: big.long } : { t, short, long }
      if (large) x += big.room * big.at - pitch / 2
      const drop = (z.t / 2) * (Math.cos((tilt * Math.PI) / 180) + Math.sin((tilt * Math.PI) / 180))
      list.push({ x, y: foot - drop, tilt, strokes: 2, ...z, large })
      x += large ? big.room * (1 - big.at) + pitch / 2 : pitch
    }
  }
  for (const raw of list) {
    const a = (raw.tilt * Math.PI) / 180, k = tick({ ...raw, y: raw.y === 'floor' ? H - 4 - (raw.t / 2) * (Math.cos(a) + Math.sin(a)) : raw.y })
    judge(where, k); all.push({ where, ...k })
    parts.push(...strokes(where, k))
    solid.push({ who: 'short', p: k.shortP, k }, { who: 'long', p: k.longP, k })
    if (k.end) { const e = atEnd(k); parts.push(...e.parts); solid.push({ who: 'thing', p: quad(e.box) }) }
    if (k.large) {
      const [text, size, , , hold] = c.word, side = hold === 'l' ? 1 : -1, tip = k.at(k.long, -side * k.h)
      words.day = [text, size, tip[0] + side * (NEAR + 10), tip[1] - size * 0.1, hold]
    }
  }
  if (c.things) {
    const u = look === 'd' ? 1 : 0.46
    for (const [what, x, h] of c.things) { parts.push(...HOME[what](x, c.floor, h, u).map((d) => ['full', d])); solid.push({ who: what, p: quad([x - 50 * u, c.floor - h, 100 * u, h]) }) }
    const roof = solid.slice(0, 2)
    for (const s of solid.slice(2)) for (const r of roof) if (gap(s.p, r.p) < 10) say(`${where}: ${s.who} touches the roof (${gap(s.p, r.p).toFixed(0)})`)
    for (const [x0, y, x1] of c.lines) { const t = look === 'd' ? 8 : 5; parts.push(['full', rect(x0, y - t / 2, x1 - x0, t)]) ; solid.push({ who: 'line', p: quad([x0, y - t / 2, x1 - x0, t]) }) }
  }
  // a stroke leaves the picture only where it leaves the window
  for (const s of solid) {
    const b = [Math.min(...s.p.map((p) => p[0])), Math.max(...s.p.map((p) => p[0])), Math.min(...s.p.map((p) => p[1])), Math.max(...s.p.map((p) => p[1]))]
    const past = b[0] < -0.01 || b[1] > W + 0.01 || b[2] < -0.01 || b[3] > H + 0.01
    if (past && !(c.out ?? []).includes(s.who)) say(`${where}: ${s.who} is cut (${b.map((v) => v.toFixed(0)).join(' ')} in ${W}×${H})`)
    if (b[3] > H + 0.01) say(`${where}: ${s.who} is cut below`)
    if (past && (c.out ?? []).includes(s.who) && name !== 'hero' && name !== 'last' && (b[2] < -0.01 || b[3] > H + 0.01)) {
      // it may pass the upper or lower edge only outside the window
      const cutX = s.k.L[1] ? (s.who === 'long' ? s.k.x + (s.k.L[0] * (s.k.y + s.k.h * Math.abs(s.k.L[0]) * 1.2)) / -s.k.L[1] : null) : null
      if (cutX !== null && cutX > 0 && cutX < W - 1) say(`${where}: the long stroke is cut by the upper edge at ${cutX.toFixed(0)}`)
    }
  }
  for (const [key, raw] of Object.entries(c.words ?? {})) {
    const [text, size, , y, hold, on] = raw, k = list.length === 1 ? tick(list[0]) : null
    const x = on === 'short' ? k.x + (k.S[0] * (k.y - y)) / -k.S[1] : on === 'long' ? k.x + (k.L[0] * (k.y - y)) / -k.L[1] : raw[2]
    words[key] = [text, size, x, y, hold, on]
  }
  for (const [key, w] of Object.entries(words)) {
    const ink = inkOf(w), own = w[5] ?? key
    if (w[5]) { const k = tick(list[0]), p = w[5] === 'short' ? k.band(-k.h + 8, k.h - 8, -k.h + 8, k.short - 8) : k.band(k.h + 8, k.long, -k.h + 8, k.h - 8); if (!ink.every((q) => inside(q, p))) say(`${where}: «${w[0]}» does not fit on the stroke`) }
    if (ink[0][0] < 18 || ink[1][0] > W - 18) say(`${where}: «${w[0]}» leaves the page`)
    for (const s of solid) { if (s.who === own || (w[5] && (s.who === 'short' || s.who === 'long')) || (s.who === 'line' && ['telegram', 'claude'].includes(key) && Math.abs((s.p[0][1] + s.p[2][1]) / 2 - w[3]) < 1)) continue; const g = gap(ink, s.p); if (g < NEAR - 0.5) say(`${where}: «${w[0]}» is ${g.toFixed(0)} px from ${s.who}`) }
  }
  for (const [what, b] of Object.entries(c.boxes ?? {})) for (const s of solid) { const g = gap(quad(b), s.p); if (g < NEAR - 0.5) say(`${where}: the room of «${what}» is ${g.toFixed(0)} px from the ${s.who} stroke`) }
  if (c.button) {
    const k = tick(list[0]), [x, , w, h] = c.button, y = k.y + (k.L[1] * (x - k.x)) / k.L[0], b = quad([x - w / 2, y - h / 2, w, h])
    if (!b.every((q) => inside(q, k.band(k.h, k.long, -k.h + 6, k.h - 6)))) say(`${where}: the button hangs over the stroke`)
    words.button = ['', 0, x, y, 'm']; c.button[1] = y
  }
  pictures[name] ??= {}
  pictures[name][look] = { W, H, parts, words, ticks: list.length, button: c.button }
}

// a month has as many ticks as it has days, and the big one is the day of the example
const inMonth = new Date(Date.UTC(DAY.year, DAY.month, 0)).getUTCDate()
if (pictures.month.d.ticks !== inMonth) say(`the month has ${inMonth} days and ${pictures.month.d.ticks} ticks`)
export const waiting = Object.entries(LIST).filter(([n, l]) => l.d.ticks?.some((k) => k.strokes === 1) && n !== 'sign').map(([n]) => n)
export const count = all.length
export const measures = { thick: all.filter((k) => k.where === 'hero d')[0].t, tilts: new Set(all.map((k) => k.tilt)).size, thicks: new Set(all.map((k) => k.t)).size }

if (process.argv[1]?.endsWith('ticks.mjs')) {
  console.log(`${count} ticks in ${Object.keys(LIST).length} pictures; ${waiting.join(', ')} wait`)
  console.log(problems.length ? problems.map((q) => '  - ' + q).join('\n') + '\n===TICKS_FAILED===' : '===TICKS_OK===')
  process.exit(problems.length ? 1 : 0)
}
