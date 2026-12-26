// Draws every shape of list.mjs with the one formula of shape.mjs, sets the words into them, and refuses what breaks the rule of the page: a kink, a wave of
// another height than its neighbours, an outline that crosses itself, a smooth shape that is not true, a scalloped one that does not wait, a waiting one that is
// smooth, more waiting ones than were promised, equal neighbours in the band of the six jobs, a hole between two of them, a night that does not grow smoother.
import { HERO, NIGHT, SCENES, WAITS } from './list.mjs'
import { LABELS } from './words.mjs'
import { outline } from './shape.mjs'

export const problems = [], count = { shapes: 0, waits: 0, still: 0, settling: 0, ground: 0 }
const say = (t) => problems.push(t), V = ['d', 't', 'm'], num = (v) => Math.round(v * 100) / 100
// a form as corners and a radius
export function form(g) {
  if (g[0] === 'o') return { pts: [[g[1], g[2]]], c: g[3] }
  if (g[0] === 'p') return { pts: g[1], c: g[2] }
  const [, x, y, w, h, c] = g, l = x + c, r = x + w - c, t = y + c, b = y + h - c, flat = h - 2 * c < 0.01, tall = w - 2 * c < 0.01
  return { pts: flat ? [[l, t], [r, t]] : tall ? [[l, t], [l, b]] : [[l, t], [r, t], [r, b], [l, b]], c }
}
export const middle = (g) => (g[0] === 'o' ? [g[1], g[2]] : g[0] === 'b' ? [g[1] + g[3] / 2, g[2] + g[4] / 2] : null)
const depth = (s) => (s.state === 'waits' ? 1 : s.state === 'settling' ? s.depth : 0), EACH = 4
export const path = (s, v) => depth(s) ? wavy(s, v) : smooth(form(s[v]))
// a shape without waves, drawn with the arcs of a circle: the same outline as the formula at depth 0, shorter to write
function smooth({ pts, c }) {
  const k = pts.length; if (k === 1) { const [x, y] = pts[0]; return `M${num(x - c)} ${num(y)}A${c} ${c} 0 0 1 ${num(x + c)} ${num(y)}A${c} ${c} 0 0 1 ${num(x - c)} ${num(y)}Z` }
  const ends = pts.map((p, i) => { const q = pts[(i + 1) % k], l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = ((q[1] - p[1]) / l) * c, y = (-(q[0] - p[0]) / l) * c; return [p[0] + x, p[1] + y, q[0] + x, q[1] + y].map(num) })
  return ends.map((e, i) => `${i ? `A${c} ${c} 0 0 1 ` : 'M'}${e[0]} ${e[1]}L${e[2]} ${e[3]}`).join('') + `A${c} ${c} 0 0 1 ${ends[0][0]} ${ends[0][1]}Z`
}
const wavy = (s, v) => { const { pts, c } = form(s[v]), d = depth(s); return outline(pts, c, s.waves?.[1 + V.indexOf(v)] ?? 0, s.waves?.[0] ?? 12, d, pts.length === 1 ? EACH : 6) }

// the curve again as points, read from what is drawn and not from the formula
export function points(d, each = 12) {
  const n = d.match(/-?[\d.]+/g).map(Number), out = []; let x = n[0], y = n[1], a = n[2], b = n[3]
  for (let i = 4; i < n.length; i += 4) { const [c, e, f, g] = n.slice(i, i + 4); for (let k = 0; k < each; k++) { const t = k / each, u = 1 - t; out.push([u * u * u * x + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * f, u * u * u * y + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * g]) } x = f; y = g; a = 2 * f - c; b = 2 * g - e }
  return out
}
// how far a point is from the smooth outline a shape settles to
export function off([x, y], { pts, c }) {
  if (pts.length === 1) return Math.hypot(x - pts[0][0], y - pts[0][1]) - c
  let best = Infinity, inside = pts.length > 2
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = q[0] - p[0], b = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * a + (y - p[1]) * b) / (a * a + b * b))); best = Math.min(best, Math.hypot(x - p[0] - a * t, y - p[1] - b * t)); if (a * (y - p[1]) - b * (x - p[0]) < 0) inside = false })
  return (inside ? -best : best) - c
}
export function test(name, d, { pts, c }, amp, n, deep) {
  const p = points(d), N = p.length, high = p.map((q) => off(q, { pts, c })), tops = [], lows = []
  let bend = 0, most = -1
  for (let i = 0; i < N; i++) {
    const [a, b, e] = [p[i], p[(i + 1) % N], p[(i + 2) % N]], turn = Math.abs(((Math.atan2(e[1] - b[1], e[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); bend = Math.max(bend, turn)
    const [h, was, next] = [high[i], high[(i + N - 1) % N], high[(i + 1) % N]]; if (deep && h >= was && h > next && h > amp * deep * 0.5) tops.push(h); if (deep && h <= was && h < next && h < amp * deep * 0.5) lows.push(h)
    if (Math.abs(h) > most) most = Math.abs(h)
  }
  if (bend > 0.19) say(`${name}: a kink of ${((bend * 180) / Math.PI).toFixed(1)}°`)
  if (deep) {
    if (tops.length !== n || lows.length !== n) say(`${name}: ${tops.length} waves and ${lows.length} hollows, not ${n}`)
    if (Math.max(...tops) - Math.min(...tops) > 0.05 * amp * deep + 0.1) say(`${name}: waves of unequal height, ${num(Math.min(...tops))} to ${num(Math.max(...tops))}`)
    if (Math.abs(tops[0] - amp * deep) > 0.05 * amp + 0.1) say(`${name}: a wave of ${num(tops[0])}, not ${num(amp * deep)}`)
    if (Math.min(...high) < -0.6) say(`${name}: a hollow cuts ${num(-Math.min(...high))} into the smooth outline`)
  } else if (most > Math.max(pts.length > 1 ? 0.4 : 0.2, c * 0.004)) say(`${name}: smooth, but ${num(most)} off its true outline`)
  const q = p.filter((_, i) => i % 3 === 0), side = (a, b, e) => (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0])
  for (let i = 0; i < q.length; i++) for (let k = i + 2; k < q.length; k++) { if (!i && k === q.length - 1) continue; const [a, b, e, f] = [q[i], q[i + 1], q[k], q[(k + 1) % q.length]]; if (side(a, b, e) * side(a, b, f) < 0 && side(e, f, a) * side(e, f, b) < 0) { say(`${name}: the outline crosses itself`); return } }
}

// the six jobs: each is pushed to the ones before it until the gap is as small as asked
const move = (g, axis, by) => { const q = structuredClone(g); q[axis === 'x' ? 1 : 2] = num(q[axis === 'x' ? 1 : 2] + by); return q }
const between = (a, b) => { let m = Infinity; for (const p of a) for (const q of b) { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d < m) m = d } return Math.sqrt(m) }
const within = (p, f, deep) => off(p, f) < deep
{
  const s = SCENES.jobs
  for (const v of V) {
    const laid = [], axis = s.push[v]
    s.list.forEach((q, i) => {
      const fits = (g) => { const mine = points(wavy({ ...q, [v]: g }, v), 3), f = form(g); return laid.every((l) => !mine.some((p) => within(p, l.f, 0)) && !l.pts.some((p) => within(p, f, 0)) && between(mine, l.pts) >= s.gap[v]) }
      if (i > 1) { let at = move(q[v], axis, -(axis === 'x' ? q[v][1] : q[v][2])); let far = 0; while (!fits(at) && far < 3000) { far += 2; at = move(q[v], axis, far - (axis === 'x' ? q[v][1] : q[v][2])) } q[v] = at }
      const mine = points(wavy(q, v), 3), near = laid.length ? Math.min(...laid.map((l) => between(mine, l.pts))) : s.gap[v]
      if (near > s.gap[v] + 3) say(`jobs ${v}: ${q.id} lies ${num(near)} from the others`)
      if (near < s.gap[v] - 1) say(`jobs ${v}: ${q.id} lies on another one`)
      laid.push({ f: form(q[v]), pts: mine, id: q.id, tone: q.tone, g: q[v], state: q.state })
    })
    for (const [i, a] of laid.entries()) for (const b of laid.slice(i + 1)) { if (between(a.pts, b.pts) > s.gap[v] + 5) continue; if (a.tone === b.tone) say(`jobs ${v}: ${a.id} and ${b.id} lie side by side in one tone`); if (`${a.g[0]} ${a.g.slice(3)}` === `${b.g[0]} ${b.g.slice(3)}`) say(`jobs ${v}: ${a.id} and ${b.id} are equal`) }
  }
}

// ---- the rule of the page
for (const [id, s] of Object.entries(SCENES)) {
  for (const q of s.list) {
    const name = `${id} ${q.id}`, d = depth(q); count.shapes++; count[q.state]++
    if (/^t(46|76)$/.test(q.tone) !== (q.state === 'waits')) say(`${name}: the colour that waits and the state do not agree`)
    if (q.state === 'settling' && !['night', 'steps'].includes(id)) say(`${name}: half settled outside the night and the steps`)
    if (q.waves && !d && q.state === 'waits') say(`${name}: waits and is smooth`)
    if (d && !q.waves) say(`${name}: scalloped without waves`)
    if (!q.cut) for (const v of V) test(`${name} ${v}`, wavy(q, v), form(q[v]), q.waves?.[1 + V.indexOf(v)] ?? 0, q.waves?.[0], d)
  }
  const n = s.list.filter((q) => q.state === 'waits').length; if (n !== (WAITS[id] ?? 0)) say(`${id}: ${n} shapes wait, promised ${WAITS[id] ?? 0}`)
}
count.shapes++; count.waits++ // the scene of the first screen
NIGHT.forEach(([clock, min, , d], i) => { const [h, m] = clock.split(':').map(Number); if ((h * 60 + m + 1440 - 1420) % 1440 !== min) say(`night: ${clock} is not ${min} minutes after 23:40`); if (i && d >= NIGHT[i - 1][3]) say(`night: ${clock} is not smoother than the one before it`) })
for (let k = 0; k <= 20; k++) test(`hero at ${k / 20}`, outline([[0, 0]], HERO.r, HERO.amp, HERO.n, k / 20, EACH), { pts: [[0, 0]], c: HERO.r }, HERO.amp, HERO.n, k / 20)

// ---- the drawing
const box = (id) => V.map((v) => `--${v}W:${SCENES[id][v][0]};--${v}H:${SCENES[id][v][1]}`).join(';')
export const size = box
const spot = (id, l, v) => {
  if (l.free) return l[v]
  const s = SCENES[id].list.find((q) => q.id === l.own)
  if (l.hour !== undefined) { const [, x, y, r] = s[v]; if (v === 'd') return [num(x - 71), 330, 142, 18]; return v === 't' ? [270, num(y - 24), 500, 22] : [182, num(y - 22), 188, 16] }
  const [x, y] = middle(s[v]), [w, f, right = 0, down = 0] = l[v]; return [num(x + right - w / 2), num(y + down), w, f]
}
export function draw(id) {
  const s = SCENES[id]
  const art = V.map((v) => `<svg class="on-${v}" viewBox="0 0 ${s[v].join(' ')}" aria-hidden="true">${s.list.map((q) => `<path class="is-${q.state}" data-s="${q.id}" style="--f:var(--${q.tone})" d="${path(q, v)}"/>`).join('')}</svg>`).join('')
  const words = (LABELS[id] ?? []).map((l) => { const tone = SCENES[id].list.find((q) => q.id === l.own)?.tone, T = +tone?.slice(1), paint = l.hour !== undefined || !tone || id === 'asks' ? '' : `;--ink:var(--${tone[0] === 't' ? (T > 50 ? 't20' : 't98') : T > 50 ? 'p10' : 'p98'})`
    return `<div class="lab${l.free ? '' : l.hour !== undefined ? ' hour' : ' in'}"${l.own ? ` data-own="${l.own}"` : ''} style="${V.map((v) => { const [x, y, w, f] = spot(id, l, v); return `--${v}x:${x};--${v}y:${y};--${v}p:${w};--${v}f:${f}` }).join(';')}${paint}">${l.html}</div>` }).join('')
  return art + words
}
