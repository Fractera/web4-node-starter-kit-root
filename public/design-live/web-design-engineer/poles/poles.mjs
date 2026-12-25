// Draws list.mjs: every pole as flat paths, no words. It refuses a pole that misses its pivot, a waiting barrier that is raised, a raised one
// that lies, a pole over a word, a word nearer than 28 px to a thing that is not its own, a pole that leaves nothing behind it covered.
import { readFileSync, existsSync } from 'node:fs'
import { DAY, LIST, NIGHT } from './list.mjs'

export const problems = [], pictures = {}
export let count = 0
const say = (t) => problems.push(t), rad = (a) => (a * Math.PI) / 180, r1 = (v) => +v.toFixed(1)
const at = new URL('widths.json', import.meta.url), widths = existsSync(at) ? JSON.parse(readFileSync(at, 'utf8')) : {}
const path = (cls, pts) => `<path class="${cls}" d="M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z"/>`
const many = (cls, list) => `<path class="${cls}" d="${list.map((pts) => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`).join('')}"/>`
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
const rect = (cls, x, y, w, h) => path(cls, box(x, y, w, h))
// the edge of a pole or a fence post, so a white stripe does not melt into a white thing behind it
const edge = (list, k) => (k < 0.5 ? '' : `<path class="e" stroke-width="${r1(k)}" d="${list.map((pts) => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`).join('')}"/>`)
const disc = (cls, x, y, r) => `<circle class="${cls}" cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`

// ---- distances, for the words
const inside = (p, q) => { let s = 0; for (let i = 0; i < q.length; i++) { const [a, b] = [q[i], q[(i + 1) % q.length]], c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (c && s && Math.sign(c) !== s) return false; if (c) s = Math.sign(c) } return true }
const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy) }
const cross = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b) }
export const apart = (p, q) => {
  if (p.some((v) => inside(v, q)) || q.some((v) => inside(v, p))) return 0
  let m = Infinity
  p.forEach((a, i) => q.forEach((c, j) => { const b = p[(i + 1) % p.length], d = q[(j + 1) % q.length]; if (cross(a, b, c, d)) m = 0; m = Math.min(m, seg(a, c, d), seg(c, a, b)) }))
  return m
}

// ---- one barrier
const frame = (b, a = b.a) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return (l, h) => [b.at[0] + b.dir * (l * c - h * s), b.at[1] - l * s - h * c] }
export const polePoly = (b, a) => { const f = frame(b, a), h = b.t / 2; return [f(-b.tail, h), f(b.len, h), f(b.len, -h), f(-b.tail, -h)] }
const weightPoly = (b, a) => { const f = frame(b, a), [w, h, o] = b.weight; if (b.hang) { const [x, y] = f(-o, 0); return box(x - w / 2, y - h / 2, w, h) } return [f(-o - w / 2, h / 2), f(-o + w / 2, h / 2), f(-o + w / 2, -h / 2), f(-o - w / 2, -h / 2)] }
const cut = (pts, k, lim, sign) => { const out = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = sign * (p[k] - lim) <= 0, b = sign * (q[k] - lim) <= 0; if (a) out.push(p); if (a !== b) { const t = (lim - p[k]) / (q[k] - p[k]); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]) } }); return out }
const stripes = (b) => {
  const f = frame(b), L = b.len + b.tail, step = L / b.n, lean = b.t * 0.62, h = b.t / 2, out = []
  for (let i = -1; i <= b.n; i++) { const x = -b.tail + (i + 0.25) * step; let q = [[x + lean / 2, h], [x + step / 2 + lean / 2, h], [x + step / 2 - lean / 2, -h], [x - lean / 2, -h]]; q = cut(cut(q, 0, -b.tail, -1), 0, b.len, 1); if (q.length > 2) out.push(q.map(([l, s]) => f(l, s))) }
  return out
}
function barrier(b, where) {
  count++
  const [x, y] = b.at, w = Math.max(b.t * 0.72, 6), post = box(x - w / 2, y, w, b.ground - y), foot = box(x - w, b.ground - w * 0.32, w * 2, w * 0.32)
  const out = { solid: [post, foot], post: many('i', [post, foot]), arm: '', w }
  if (b.only === 'post') { out.arm = disc('i', x, y, w * 0.72); return out }
  const p = polePoly(b), mid = [(p[0][0] + p[3][0]) / 2, (p[0][1] + p[3][1]) / 2], end = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2]
  if (seg(b.at, mid, end) > 0.5 || b.tail <= 0) say(`${where}: the pole does not go through its pivot`)
  if (b.up === false && Math.abs(b.a) > 12) say(`${where}: a waiting barrier is raised`)
  if (b.up === true && b.a < 13) say(`${where}: a raised barrier lies`)
  if (b.rests && Math.abs(Math.max(...p.map((q) => q[1])) - b.rests) > 1.5) say(`${where}: the end of the pole is not on the road (${r1(Math.max(...p.map((q) => q[1])))})`)
  out.arm = path('w', p) + many('r', stripes(b)) + edge([p], b.t * 0.045) + (b.weight ? path('i', weightPoly(b)) : '') + disc('i', x, y, b.t * 0.3) + disc('g', x, y, b.t * 0.11)
  out.pole = p
  out.solid.push(p)
  if (b.weight) out.solid.push(weightPoly(b))
  return out
}

// ---- what stands on the road: x the middle, y the foot
const lines = (x, y, w, h, n, last = 0.6) => many('s', Array.from({ length: n }, (_, i) => box(x, y + (i * h) / n, w * (i === n - 1 ? last : 1), (h / n) * 0.42)))
const picto = (x, y, w, h) => rect('n', x - w / 2, y, w, h) + path('g', [[x - h * 0.42, y + h * 0.26], [x + h * 0.42, y + h * 0.26], [x + h * 0.2, y + h * 0.82], [x - h * 0.2, y + h * 0.82]])
const THING = {
  sheet: (x, y, w, h, from = 0, bowl) => rect('w', x - w / 2, y - h, w, h) + (bowl ? picto(x, y - h * bowl[0], w * 0.76, h * bowl[1]) : '') + (from === 0 && bowl ? lines(x - w * 0.38, y - h * 0.1, w * 0.76, h * 0.08, 2) : from < 1 ? lines(x - w * 0.38, y - h * (1 - from) , w * 0.76, h * (1 - from) * 0.72, 3) : rect('n', x - w * 0.38, y - h * 0.9, w * 0.76, h * 0.3) + lines(x - w * 0.38, y - h * 0.24, w * 0.76, h * 0.2, 2)),
  bars: (x, y, w, h) => rect('w', x - w / 2, y - h, w, h) + many('n', [0.26, 0.5, 0.4, 0.74].map((k, i) => box(x - w * 0.36 + i * w * 0.19, y - h * 0.12 - h * k, w * 0.14, h * k))),
  clock: (x, y, w) => { const r = w / 2, c = y - r; return disc('n', x, c, r) + disc('w', x, c, r * 0.8) + rect('n', x - r * 0.055, c - r * 0.62, r * 0.11, r * 0.68) + path('n', [[x - 3, c - 4], [x + r * 0.4, c + r * 0.2], [x + r * 0.36, c + r * 0.3], [x - 5, c + 4]]) },
  site: (x, y, w, h) => rect('n', x - w / 2, y - h, w, h) + rect('w', x - w / 2 + 7, y - h + 26, w - 14, h - 33) + many('g', [0, 1, 2].map((i) => box(x - w / 2 + 10 + i * 15, y - h + 9, 9, 9))) + rect('s', x - w * 0.4, y - h * 0.74, w * 0.8, h * 0.24) + many('n', [0, 1, 2].map((i) => box(x - w * 0.4 + i * w * 0.285, y - h * 0.42, w * 0.23, h * 0.3))),
  board: (x, y, w, h) => rect('w', x - w / 2, y - h, w, h) + [0, 1, 2].map((i) => { const q = y - h * (0.82 - i * 0.28), a = x - w * 0.36, s = w * 0.17; return (i < 2 ? path('n', [[a, q + s * 0.55], [a + s * 0.22, q + s * 0.33], [a + s * 0.42, q + s * 0.55], [a + s * 0.95, q], [a + s * 1.15, q + s * 0.22], [a + s * 0.42, q + s]]) : rect('n', a, q, s, s) + rect('w', a + 4, q + 4, s - 8, s - 8)) + rect('s', a + w * 0.28, q + s * 0.28, w * 0.44, s * 0.5) }).join(''),
  book: (x, y, w, h) => path('n', [[x, y - h * 0.82], [x + w / 2, y - h], [x + w / 2, y - h * 0.12], [x, y]]) + path('w', [[x, y - h * 0.82], [x - w / 2, y - h], [x - w / 2, y - h * 0.12], [x, y]]) + many('s', [0, 1, 2].map((i) => { const q = y - h * (0.72 - i * 0.2); return [[x - w * 0.42, q - h * 0.13], [x - w * 0.08, q], [x - w * 0.08, q + h * 0.07], [x - w * 0.42, q - h * 0.06]] })),
  bag: (x, y, w, h) => path('n', [[x - w * 0.26, y - h * 0.72], [x - w * 0.26, y - h], [x + w * 0.26, y - h], [x + w * 0.26, y - h * 0.72], [x + w * 0.17, y - h * 0.72], [x + w * 0.17, y - h * 0.92], [x - w * 0.17, y - h * 0.92], [x - w * 0.17, y - h * 0.72]]) + path('w', [[x - w * 0.42, y - h * 0.74], [x + w * 0.42, y - h * 0.74], [x + w / 2, y], [x - w / 2, y]]),
  bill: (x, y, w, h) => path('w', [[x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y], [x + w * 0.25, y - w * 0.12], [x, y], [x - w * 0.25, y - w * 0.12], [x - w / 2, y]]) + [0, 1, 2].map((i) => rect('s', x - w * 0.36, y - h * (0.74 - i * 0.12), w * (0.4 - i * 0.05), h * 0.04) + rect('n', x + w * 0.18, y - h * (0.74 - i * 0.12), w * 0.18, h * 0.04)).join(''),
  letter: (x, y, w, h) => rect('w', x - w * 0.42, y - h, w * 0.84, h * 0.7) + rect('n', x - w / 2, y - h * 0.66, w, h * 0.66) + path('s', [[x - w / 2, y - h * 0.66], [x + w / 2, y - h * 0.66], [x, y - h * 0.4]]),
  house: (x, y, w, h) => path('w', [[x - w * 0.58, y - h * 0.62], [x, y - h], [x + w * 0.58, y - h * 0.62]]) + rect('w', x - w / 2, y - h * 0.62, w, h * 0.62) + rect('n', x - w * 0.34, y - h * 0.55, w * 0.68, h * 0.26) + rect('g', x - w * 0.15, y - h * 0.52, w * 0.3, h * 0.145) + rect('w', x - w * 0.03, y - h * 0.375, w * 0.06, h * 0.045) + rect('w', x - w * 0.12, y - h * 0.335, w * 0.24, h * 0.02),
}
const HIGH = (t) => box(t[1] - t[3] / 2, t[2] - (t[4] ?? t[3]), t[3], t[4] ?? t[3])

// ---- one picture
const words = (name, l, c, solids) => Object.fromEntries(Object.entries(c.words ?? {}).map(([key, [text, size, x, y, hold]]) => {
  const w = ((widths[text] ?? say(`${name}: no width for «${text}»`) ?? 0) * size) / 100, left = x - { l: 0, m: w / 2, r: w }[hold], q = box(left, y - size * 0.4, w, size * 0.74)
  for (const [what, s, own] of solids) { const d = apart(q, s); if (what === 'pole' && d < 1) say(`${name} ${l}: a pole crosses «${text}»`); if (!own?.includes(key) && d < 28 * (l === 'm' ? 0.5 : 1)) say(`${name} ${l}: «${text}» stands ${d.toFixed(0)} px from the ${what}`) }
  if (left < 0 || left + w > c.size[0]) say(`${name} ${l}: «${text}» leaves the picture`)
  return [key, [text, size, x, y, hold]]
}))
const road = (c, W, a = c.from ?? 0) => (c.band ? rect('road', a, c.band[0], W - a, c.band[1] - c.band[0]) + many('w', Array.from({ length: Math.ceil((W - a) / (W > 500 ? 120 : 58)) }, (_, i) => box(a + i * (W > 500 ? 120 : 58) + 12, (c.band[0] + c.band[1]) / 2 + (c.band[1] - c.band[0]) * 0.1, W > 500 ? 56 : 26, W > 500 ? 5 : 3))) : '')
function picture(name, l, c) {
  const [W, H] = c.size, solids = [], under = [], over = []
  under.push(road(c, W))
  for (const r of c.roads ?? []) under.push(path('road', r))
  if (c.lane) { const [vx, vy, bx, by, marks] = c.lane, mid = (y) => vx + ((bx - vx) * (y - vy)) / (by - vy), half = (y) => (y - vy) * 0.028; under.push(many('w', marks.map(([a, b]) => [[mid(a) - half(a), a], [mid(a) + half(a), a], [mid(b) + half(b), b], [mid(b) - half(b), b]]))) }
  if (c.house) { under.push(THING.house(...c.house)); solids.push(['house', box(c.house[0] - c.house[2] * 0.58, c.house[1] - c.house[3], c.house[2] * 1.16, c.house[3])]) }
  for (const t of c.things ?? []) { under.push(THING[t[0]](...t.slice(1))); solids.push([t[0], HIGH(t), { bill: ['paid'], sheet: ['posted'], letter: ['sent'] }[t[0]]]) }
  if (c.fence) { const { y, h, w, step, spans } = c.fence, posts = []; for (const [a, b] of spans) { const n = Math.max(1, Math.round((b - a) / step)); for (let i = 0; i <= n; i++) posts.push(box(a + ((b - a) * i) / n - w / 2, y - h, w, h)) } under.push(edge(posts, w * 1.1), many('i', posts), many('r', posts.map(([[x, q]]) => box(x, q + h * 0.14, w, h * 0.16)))); posts.forEach((p) => solids.push(['fence', p])) }
  if (c.days) {
    const [a, b, w, h, tw, th] = c.days, n = new Date(Date.UTC(DAY.year, DAY.month, 0)).getUTCDate(), y = c.band[0], x = (i) => a + ((b - a) * (i - 1)) / (n - 1), posts = []
    for (let i = 1; i <= n; i++) if (i !== DAY.day) posts.push(box(x(i) - w / 2, y - h, w, h))
    const tall = { at: [x(DAY.day), y - th / 2], len: th / 2, tail: th / 2, t: tw, a: 90, n: 5, dir: 1 }
    under.push(many('i', posts), path('w', polePoly(tall)), many('r', stripes(tall)))
    posts.forEach((p) => solids.push(['post', p])); solids.push(['tall post', polePoly(tall), ['day']])
    c.words.day[2] = x(DAY.day) + tw / 2 + tw * 0.6
    if (posts.length + 1 !== n) say(`${name}: ${posts.length + 1} posts for ${n} days`)
  }
  if (c.x) {
    const [a, b] = c.x, y = c.band[0], x = (t) => a + ((b - a) * (t - NIGHT.from)) / (NIGHT.to - NIGHT.from), [pw, ph] = c.post, [w, h] = c.paper, hours = []
    for (let t = Math.ceil(NIGHT.from); t < NIGHT.to; t++) hours.push(box(x(t) - pw / 2, y - ph, pw, ph))
    const paper = (cx, part, k = 1, t = k) => rect('w', cx - (w * k) / 2, y + 8 - h * t, w * k, h * t) + many('s', Array.from({ length: part }, (_, i) => box(cx - w * k * 0.36, y + 8 - h * t * (0.84 - i * 0.26), w * k * 0.72, h * 0.12)))
    under.push(many('i', hours), ...c.stages.map(([t, n]) => paper(x(t), n)), ...[-1, 0, 1].map((i) => paper(x(NIGHT.to) + i * w * 1.24, 3, 1.1, 1.9)))
    c.marks = hours.length + 1
    c.barriers = [c.b]
  }
  for (const b of c.barriers ?? []) {
    const d = barrier(b, `${name} ${l}`)
    if (b.big && b.dir < 0) over.push(d.post, `<g class="arm" style="transform-origin:${b.at[0]}px ${b.at[1]}px;--rise:${c.open - b.a}deg">${d.arm}</g>`)
    else if (name === 'sign') over.push(d.post, `<g class="arm">${d.arm}</g>`)
    else over.push(d.post, d.arm)
    d.solid.forEach((s, i) => solids.push([i === 2 ? 'pole' : i < 2 ? 'post' : 'weight', s]))
    if (b.up === false && c.things?.length && !c.things.every((t) => apart(HIGH(t), d.pole) === 0)) say(`${name} ${l}: a thing stands before a waiting barrier, not behind it`)
  }
  return { W, H, inner: under.join('') + over.join(''), words: words(name, l, c, solids), iron: c.iron, solids, c }
}
for (const [name, looks] of Object.entries(LIST)) {
  if (name === 'jobs' || name === 'dials') continue
  pictures[name] = {}
  for (const l of ['d', 'm']) if (looks[l]) pictures[name][l] = picture(name, l, looks[l])
}

// ---- six jobs: one cell each, the same road
export const jobs = LIST.jobs.cells.map((c, i) => {
  const w = LIST.jobs.widths[i], [y0, y1] = LIST.jobs.road, d = barrier(c.b, `job ${i + 1}`), tops = [...d.solid.flat().map((p) => p[1]), ...c.things.map((t) => t[2] - (t[4] ?? t[3]))]
  if (!c.b.up && !c.things.every((t) => apart(HIGH(t), d.pole) === 0)) say(`job ${i + 1}: a thing is not behind its barrier`)
  const things = c.things.map((t) => THING[t[0]](...t.slice(1))).join('') + d.post + d.arm
  return { w, top: Math.min(...tops), up: c.b.up, x: c.x, things, road: (a, b) => { const from = LIST.jobs.widths.slice(0, i).reduce((q, v) => q + v, 0), marks = []; for (let q = Math.floor((from + a) / 72) * 72; q - from < b; q += 72) { const x0 = Math.max(a, q - from), x1 = Math.min(b, q - from + 34); if (x1 > x0) marks.push(box(x0, y0 + 46, x1 - x0, 5)) }; return rect('road', a, y0, b - a, y1 - y0) + many('w', marks) } }
})
if (jobs.map((j) => +j.up).join('') !== '110110') say('jobs: posting and paying wait, the other four are up')

export const dials = (values) => values.map((v, i) => {
  const [len, tail, t] = LIST.dials.sizes[i], [x, y] = LIST.dials.at[i], b = { at: [x, y], ground: LIST.dials.ground, len, tail, t, a: v * 9, n: 6, dir: 1, weight: [t * 1.35, t * 1.7, tail * 0.95], up: null }
  const d = barrier(b, `dial ${i + 1}`)
  return { W: LIST.dials.size[0], H: LIST.dials.size[1], inner: d.post + d.arm }
})
export const nights = { d: { ...NIGHT, marks: LIST.night.d.marks }, m: { ...NIGHT, marks: LIST.night.m.marks } }
