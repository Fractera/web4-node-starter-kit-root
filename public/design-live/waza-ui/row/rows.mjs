// Draws the rows of list.mjs and refuses what a real plate could not do. A plate is a rectangle with rounded corners: a smaller rectangle (the core)
// with a disc of its own radius rolled round it. It turns about the lower right corner of its core, so its rounded corner stays on the ground at
// every angle. It leans at the first angle at which its core comes as near to the next core as the two radii together: they touch and never enter.
import { GO, GROUND, MILK, ROWS, TIP, UP } from './list.mjs'
export const problems = []
const no = (t) => problems.push(t), RAD = Math.PI / 180, SLACK = 0.06

export function core(q, a) {
  const { x, t, h, r } = q, g = (q.g ?? 0) + (q.up ?? 0), cx = x + t - r, cy = g + r, w = t - 2 * r, k = h - 2 * r, s = Math.sin(a * RAD), c = Math.cos(a * RAD)
  return [[0, 0], [k * s, k * c], [k * s - w * c, k * c + w * s], [-w * c, w * s]].map(([X, Y]) => [cx + X, cy + Y])
}
const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const inside = (P, v) => { let pos = 0, neg = 0; for (let i = 0; i < 4; i++) { const k = cross(P[i], P[(i + 1) % 4], v); if (k > 0) pos++; if (k < 0) neg++ } return !(pos && neg) }
const seg = (v, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], n = dx * dx + dy * dy, k = n ? Math.max(0, Math.min(1, ((v[0] - a[0]) * dx + (v[1] - a[1]) * dy) / n)) : 0; return Math.hypot(v[0] - a[0] - k * dx, v[1] - a[1] - k * dy) }
export function apart(P, Q) {
  if (P.some((v) => inside(Q, v)) || Q.some((v) => inside(P, v))) return 0
  let d = Infinity
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) d = Math.min(d, seg(P[i], Q[j], Q[(j + 1) % 4]), seg(Q[i], P[j], P[(j + 1) % 4]))
  return d
}
const free = (q, a, n, b) => apart(core(q, a), core(n, b)) - q.r - n.r
// the first angle at which plate q touches the next plate n, which leans by b; 90 when it meets nothing
export function meets(q, n, b) {
  const N = core(n, b), f = (a) => apart(core(q, a), N) - q.r - n.r
  let lo = 0, hi = 0
  while (hi < 90 && f(hi) > 0) { lo = hi; hi += 0.5 }
  if (hi >= 90) return 90
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; f(m) > 0 ? (lo = m) : (hi = m) }
  return lo
}
// the angles of a whole row when its last plate leans by `end`
export const fallen = (plates, end = 90) => { const a = []; for (let i = plates.length - 1; i >= 0; i--) a[i] = i === plates.length - 1 ? end : meets(plates[i], plates[i + 1], a[i + 1]); return a }

function solve(id, v, row) {
  const P = row.plates, a = P.map(() => 0), say = (i, t) => no(`${id} ${v}, plate ${i + 1}: ${t}`)
  for (let i = P.length - 1; i >= 0; i--) {
    const q = P[i], n = P[i + 1]
    if (q.state === 'lies') a[i] = 90
    if (q.state === 'leans' || q.state === 'touches') {
      if (!n || n.run !== q.run) { say(i, 'leans on nothing'); continue }
      a[i] = meets(q, n, a[i + 1])
      if (a[i] >= 89.9) say(i, 'leans on nothing')
      if (q.state === 'leans' && a[i + 1] === 0) say(i, 'leans on a plate that stands')
      if (q.state === 'touches' && !n.touched) say(i, 'touches a plate that nobody named')
    }
  }
  check(id, v, row, a)
  P.forEach((q, i) => {
    const before = P.slice(0, i).some((o) => o.run && o.run === q.run && ['leans', 'lies'].includes(o.state))
    if (q.state === 'stands' && before) say(i, 'stands among fallen ones and does not wait')
    if (q.state === 'pulled' && P.filter((o) => o.state === 'pulled').length !== 1) say(i, 'more than one is pulled up')
    if (q.up && q.state !== 'pulled') say(i, 'hangs in the air')
    if (q.g && !(row.frame && row.frame[1] === q.g)) say(i, 'stands on no ground')
  })
  return a
}
export function check(id, v, row, a) {
  const P = row.plates, C = P.map((q, i) => core(q, a[i]))
  P.forEach((q, i) => { const low = Math.min(...C[i].map((k) => k[1])) - q.r - (q.g ?? 0) - (q.up ?? 0); if (Math.abs(low) > SLACK) no(`${id} ${v}, plate ${i + 1}: ${low.toFixed(2)} off the ground`) })
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const d = apart(C[i], C[j]) - P[i].r - P[j].r; if (d < -SLACK) no(`${id} ${v}: plate ${i + 1} enters plate ${j + 1} by ${(-d).toFixed(1)}`) }
  if (row.frame) { const [x, y, w, h] = row.frame; P.forEach((q, i) => { const r = Math.max(...C[i].map((k) => k[0])) + q.r, l = Math.min(...C[i].map((k) => k[0])) - q.r, t = Math.max(...C[i].map((k) => k[1])) + q.r, b = Math.min(...C[i].map((k) => k[1])) - q.r; const within = l > x + 6 && r < x + w - 6 && t < y + h - 6 && b >= y - SLACK, clear = r < x - 6 || l > x + w + 6 || t < y - 6; if (q.inside ? !within : !clear) no(`${id} ${v}, plate ${i + 1}: ${q.inside ? 'leaves the frame' : 'reaches the frame'}`) }) }
}

// ---- the row of the first screen goes over: one plate after the other, each pushed by the one before it. The angles are counted for the whole way.
function run(id, v, row) {
  const P = row.plates, n = P.length, parts = P.map((_, i) => (i === 0 ? 1.5 : i === n - 1 ? 2.1 : 1)), sum = parts.reduce((s, k) => s + k, 0), hit = [], frames = []
  let t0 = 0
  P.forEach((q, k) => {
    hit.push(t0 / sum)
    const end = k === n - 1 ? 90 : meets(q, P[k + 1], 0), steps = k === n - 1 ? 9 : 5
    for (let j = k ? 1 : 0; j <= steps; j++) { const z = j / steps, lead = Math.max(k ? 0 : TIP, end * z ** 1.7), a = [...fallen(P.slice(0, k + 1), lead), ...P.slice(k + 1).map(() => 0)]; check(id, `${v} on its way`, row, a); frames.push([(t0 + parts[k] * z) / sum, a]) }
    t0 += parts[k]
  })
  const end = frames.at(-1)[1], pc = (z) => `${+(z * 100).toFixed(1)}%`
  return P.map((_, i) => {
    const from = i ? 0 : TIP, e = frames.map(([t, a]) => [t, (a[i] - from) / (end[i] - from)]), lin = (list) => { const out = list.filter(([, y], j) => !j || j === list.length - 1 || y !== list[j - 1][1] || y !== list[j + 1][1]); return `linear(${out.map(([t, y]) => `${+y.toFixed(3)} ${pc(t)}`).join(',')})` }
    return { a: end[i], hit: Math.round(hit[i] * GO), go: lin(e), back: lin(e.map(([t, y]) => [1 - t, 1 - y]).reverse()) }
  })
}

// ---- out: every row with its angles
export const rows = {}, moves = {}
export const count = { rows: 0, plates: 0, leaning: 0, lying: 0, waiting: 0 }
for (const [id, both] of Object.entries(ROWS)) { rows[id] = {}; for (const v of ['d', 'm']) if (both[v]) {
  const row = both[v], a = solve(id, v, row), top = Math.max(...row.plates.map((q, i) => Math.max(...core(q, a[i]).map((k) => k[1])) + q.r), row.frame ? row.frame[1] + row.frame[3] : 0)
  rows[id][v] = { ...row, a, H: id === 'hero' ? row.H : Math.ceil(top) }
  count.rows++; count.plates += row.plates.length
  row.plates.forEach((q, i) => { if (a[i] > 0 && a[i] < 90) count.leaning++; if (a[i] === 90) count.lying++; if (q.state === 'waits') count.waiting++ })
  if (id === 'hero') moves[v] = run(id, v, row)
} }
const n2 = (z) => +z.toFixed(2)
const vars = (q, a, pre) => `--${pre}x:${q.x};--${pre}t:${q.t};--${pre}h:${q.h};--${pre}r:${q.r}${a ? `;--${pre}a:${n2(a)}deg` : ''}${q.g || q.up ? `;--${pre}g:${(q.g ?? 0) + (q.up ?? 0)}` : ''}${q.s ? `;--${pre}s:${q.s}` : ''}`
export const plate = (id, i) => { const { d, m } = rows[id], q = (d ?? m).plates[i]; return { q, style: [d && vars(d.plates[i], d.a[i], ''), m && vars(m.plates[i], m.a[i], 'm')].filter(Boolean).join(';') } }
export function draw(id, slots = {}) {
  const { d, m } = rows[id]
  let out = ''
  for (const [w, pre] of [[d, ''], [m, 'm']]) if (w?.frame) { const [x, g, t, h] = w.frame; out += `<i class="frame only-${pre || 'd'}" style="--${pre}x:${x};--${pre}g:${g};--${pre}t:${t};--${pre}h:${h}"></i>` + w.rules.map(([X, G, T, H]) => `<i class="rule only-${pre || 'd'}" style="--${pre}x:${X};--${pre}g:${G};--${pre}t:${T};--${pre}h:${H}"></i>`).join('') }
  const list = (d ?? m).plates
  // plates that only one of the two drawings has (the fallen ones outside the frame) are drawn for that one
  if (d && m && d.plates.length !== m.plates.length) { const extra = d.plates.length - m.plates.length; list.forEach((q, i) => { const o = m.plates[i - extra]; out += `<i class="p${kind(q)}${i < extra ? ' only-d' : ''}" style="${vars(q, d.a[i], '')}${o ? ';' + vars(o, m.a[i - extra], 'm') : ''}">${q.w ? `<b>${q.w}</b>` : ''}</i>` }); return out }
  list.forEach((q, i) => { if (q.button) return; out += `<${q.slot ? 'div' : 'i'} class="p${kind(q)}" style="${plate(id, i).style}">${q.slot ? slots[q.slot] ?? (no(`${id}: nothing for ${q.slot}`), '') : q.w ? `<b>${q.w}</b>` : ''}</${q.slot ? 'div' : 'i'}>` })
  return out
}
const kind = (q) => (q.state === 'waits' ? ' waits' : ['leans', 'lies', 'pulled'].includes(q.state) || q.inside ? ' milk' : '')
export const motion = () => ['d', 'm'].map((v) => moves[v].map((k, i) => (v === 'd' ? `#scene .n${i}{--go:${k.go};--back:${k.back};--hit:${k.hit}ms;--over:${n2(k.a)}deg}` : `#scene .n${i}{--mover:${n2(k.a)}deg}`)).join('')).join('')
export { GROUND, MILK, UP }
