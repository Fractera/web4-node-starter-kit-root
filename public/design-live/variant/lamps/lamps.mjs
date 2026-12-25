// Draws every lamp of list.mjs from straight lines and arcs of a circle, and refuses a wrong one. The refusals read the finished path, not the
// numbers it was made from.
import { HOURS, LAMPS, VARIANTS } from './list.mjs'

export const problems = []
const say = (t) => problems.push(t), n = (v) => +v.toFixed(2)
const line = (r0, y0, r1, y1) => ({ r0, y0, r1, y1 }), arc = (r0, y0, r1, y1, R, out) => ({ r0, y0, r1, y1, R, out })

// ---- the right side of a shade, from its top down to its rim
export function side(s) {
  switch (s.kind) {
    case 'cone': return [line(s.rt, 0, s.r, s.h)]
    case 'drum': return [line(s.r, 0, s.r, s.h)]
    // an arc that stands upright at the rim or before it; its middle lies on the level of the rim or lower
    case 'dome': { const a = s.r - (s.rt ?? 0), R = (a * a + s.h * s.h) / (2 * s.h); if (s.h > a + 1e-6) say(`dome ${s.r}: higher than half its width`); return [arc(s.rt ?? 0, 0, s.r, s.h, R, 1)] }
    case 'bell': { const y = s.h * 0.3, a = s.r - s.rt, b = s.h - y, R = (a * a + b * b) / (2 * a); return [line(s.rt, 0, s.rt, y), arc(s.rt, y, s.r, s.h, R, -1)] }
    case 'saucer': { const a = s.r - s.neck, h = s.h, R = (a * a + h * h) / (2 * h); return [line(s.neck, 0, s.neck, s.nh), arc(s.neck, s.nh, s.r, s.nh + h, R, 1)] }
  }
  throw new Error(`no shade ${s.kind}`)
}
export const height = (s) => (s.kind === 'saucer' ? s.nh + s.h : s.h)
function outline(s, cx, top) {
  const segs = side(s), last = segs[segs.length - 1], X = (r) => n(cx + r), Y = (y) => n(top + y)
  const right = segs.map((q) => (q.R ? `A${n(q.R)} ${n(q.R)} 0 0 ${q.out > 0 ? 1 : 0} ${X(q.r1)} ${Y(q.y1)}` : `L${X(q.r1)} ${Y(q.y1)}`)).join('')
  const left = [...segs].reverse().map((q) => (q.R ? `A${n(q.R)} ${n(q.R)} 0 0 ${q.out > 0 ? 1 : 0} ${X(-q.r0)} ${Y(q.y0)}` : `L${X(-q.r0)} ${Y(q.y0)}`)).join('')
  return `M${X(-segs[0].r0)} ${Y(0)}L${X(segs[0].r0)} ${Y(0)}${right}L${X(-last.r1)} ${Y(last.y1)}${left}Z`
}
// every point a path names, in order
export const points = (d) => [...d.matchAll(/([ML]|A[\d.]+ [\d.]+ 0 [01] [01] )(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [+m[2], +m[3]])
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), turnBy = (deg, [ox, oy]) => { const a = (deg * Math.PI) / 180; return ([x, y]) => [n(ox + (x - ox) * Math.cos(a) - (y - oy) * Math.sin(a)), n(oy + (x - ox) * Math.sin(a) + (y - oy) * Math.cos(a))] }

// ---- refusals that read the path
export function mirrored(d, cx) { // the two halves are the same
  const p = points(d).slice(0, -1), has = (q) => p.some((r) => far(r, q) < 0.05)
  const radii = [...d.matchAll(/A([\d.]+) /g)].map((m) => +m[1]), sweeps = [...d.matchAll(/A[\d.]+ [\d.]+ 0 [01] ([01])/g)].map((m) => m[1])
  return p.every(([x, y]) => has([2 * cx - x, y])) && radii.every((r, i) => r === radii[radii.length - 1 - i]) && sweeps.every((s, i) => s === sweeps[sweeps.length - 1 - i])
}
export function onRim(field, shade, rimY) { // the light begins at both edges of the shade
  const edge = points(shade).filter(([, y]) => Math.abs(y - rimY) < 0.05).map(([x]) => x), top = points(field).filter(([, y]) => Math.abs(y - rimY) < 0.05).map(([x]) => x)
  return top.length === 2 && Math.abs(Math.min(...edge) - Math.min(...top)) < 0.05 && Math.abs(Math.max(...edge) - Math.max(...top)) < 0.05
}

const CAP = (o) => Math.min(o.W, 640) > 420 && o.H > 260 ? 16 : 10
function one(id, o, state, bare) {
  const s = o.shade, h = height(s), cap = CAP(o), cw = n(cap * 0.8), out = { back: '', front: '', cord: null, fit: null }, P = (cls, d) => `<path class="${cls}" d="${d}"/>`
  if (o.stand === 'bent') {
    const turn = turnBy(o.turn, o.neck)
    const raw = outline(s, ...o.neck), d = raw.replace(/([ML]|A[\d.]+ [\d.]+ 0 [01] [01] )(-?[\d.]+) (-?[\d.]+)/g, (_, c, x, y) => `${c}${turn([+x, +y]).join(' ')}`)
    const stem = `M${o.at.join(' ')}L${o.knee.join(' ')}L${o.neck.join(' ')}`
    const p = points(d)
    if (far(points(stem).at(-1), [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]) > 0.1) say(`${id}: the stem does not meet the shade`)
    if (o.at[1] !== o.foot) say(`${id}: the stem does not meet the foot`)
    out.front = P('stem', stem) + P('base', `M${o.at[0] - o.base} ${o.foot}A${n((o.base ** 2 + 196) / 28)} ${n((o.base ** 2 + 196) / 28)} 0 0 1 ${o.at[0] + o.base} ${o.foot}Z`) + P('sh', d)
    return out
  }
  const cx = o.cx, rim = n(o.top + h), shade = outline(s, cx, o.top), capTop = n(o.top - cap)
  if (!mirrored(shade, cx)) say(`${id}: the two halves of the shade are not mirror images`)
  // ---- what carries the shade
  let stem = ''
  if (o.stand === 'hung') stem = `M${cx} -4000L${cx} ${o.top}`
  if (o.stand === 'rule') stem = `M${cx} 0L${cx} ${o.top}`
  if (o.stand === 'floor') stem = `M${cx} ${o.top}L${cx} ${o.foot}`
  if (o.stand === 'arm') { const k = o.stem > cx ? -1 : 1, R = o.round; stem = `M${o.stem} ${o.foot}L${o.stem} ${o.arm + R}A${R} ${R} 0 0 ${k > 0 ? 1 : 0} ${o.stem + k * R} ${o.arm}L${cx} ${o.arm}L${cx} ${o.top}` }
  if (o.stand === 'edge') { const R = o.round; stem = `M-40 ${o.arm}L${cx - R} ${o.arm}A${R} ${R} 0 0 1 ${cx} ${o.arm + R}L${cx} ${o.top}`; if (o.arm + R > o.top) say(`${id}: the arm bends lower than the shade begins`) }
  const sp = points(stem), top = points(shade), mid = [(top[0][0] + top[1][0]) / 2, top[0][1]]
  if (!sp.some((q) => far(q, mid) < 0.05)) say(`${id}: the stem does not meet the shade`)
  if (o.foot !== undefined) {
    const fx = o.stand === 'arm' ? o.stem : cx, b = o.base ?? 80, t = Math.min(b * 0.36, 34), R = n((b * b + t * t) / (2 * t)), base = `M${fx - b} ${o.foot}A${R} ${R} 0 0 1 ${fx + b} ${o.foot}Z`, bp = points(base)
    if (!sp.some((q) => far(q, [(bp[0][0] + bp[1][0]) / 2, bp[0][1]]) < 0.05)) say(`${id}: the stem does not meet the foot`)
    out.front += P('base', base)
  }
  // ---- the light, before everything else
  if (state === 'lit' || o.live) {
    if (o.field === undefined) say(`${id}: lit, and no light falls`)
    else if (o.to === 'fit') { out.fit = { l: n(((cx - s.r) / o.W) * 100), r: n(((cx + s.r) / o.W) * 100), L: n(((cx - o.field) / o.W) * 100), R: n(((cx + o.field) / o.W) * 100) }; if (rim !== o.H) say(`${id}: the picture ends at ${o.H}, the rim is at ${rim}`); if (o.field < s.r) say(`${id}: the light grows narrower`) }
    else {
      const f = `M${n(cx - s.r)} ${rim}L${n(cx + s.r)} ${rim}L${n(cx + o.field)} ${o.to}L${n(cx - o.field)} ${o.to}Z`
      if (!onRim(f, shade, rim)) say(`${id}: the light does not begin at both edges of the shade`)
      if (o.to <= rim) say(`${id}: the light has no height`)
      out.back = P('light', f)
    }
  } else if (o.field !== undefined) say(`${id}: light falls from a dark lamp`)
  out.back += P('stem', stem)
  if (!bare) out.front += P('cap', `M${n(cx - cw)} ${capTop}L${n(cx + cw)} ${capTop}L${n(cx + cw)} ${o.top}L${n(cx - cw)} ${o.top}Z`) + P('sh', shade)
  else out.front += P('cap', `M${n(cx - cw)} ${capTop}L${n(cx + cw)} ${capTop}L${n(cx + cw)} ${o.top}L${n(cx - cw)} ${o.top}Z`)
  // ---- the cord
  const c = o.cord
  if (state === 'asks' && !c) say(`${id}: waits for a yes and has no free cord`)
  if (state === 'asks' && c && c.end === 'call') say(`${id}: a dark lamp that waits has the cord of a call`)
  if (state === 'lit' && c && (c.end === 'yes' || c.end === 'knob')) say(`${id}: lit, and its cord still asks`)
  if (state === 'rest' && c) say(`${id}: nobody is asked, and a cord hangs`)
  if (c) {
    const x = n(c.from === 'arm' ? c.at : cx + c.dx), y = c.from === 'arm' ? o.arm : rim, end = n(y + c.len)
    if (c.from === 'arm' ? x < Math.min(cx, o.stem + (o.stem > cx ? 0 : o.round)) || x > Math.max(cx, o.stem - (o.stem > cx ? o.round : 0)) : Math.abs(c.dx) > s.r - 2) say(`${id}: the cord hangs from nothing`)
    if (c.from === 'arm' && Math.abs(x - cx) < s.r + c.knob * 0.5 && x - s.r < cx) say(`${id}: the cord runs into the shade`)
    const d = `M${x} ${y}L${x} ${end}`
    if (o.foot !== undefined && end + 2 * c.knob > o.foot && o.foot <= o.H) say(`${id}: the cord ends under the floor`)
    out.cord = { x, y: end, knob: c.knob }
    if (c.end === 'knob') out.front = P('cord', d) + `<circle class="knob" cx="${x}" cy="${n(end + c.knob)}" r="${c.knob}"/>` + out.front
    else out.pull = P('cord', d)
  }
  return out
}
const VOID = 'aria-hidden="true" focusable="false"'
export const svg = (o, inner, cls) => `<svg class="${cls}" viewBox="0 0 ${o.W} ${o.H}" ${VOID}>${inner}</svg>`

export const pictures = {}
for (const [id, v] of Object.entries(LAMPS)) {
  if (!['lit', 'asks', 'rest'].includes(v.state)) say(`${id}: no state ${v.state}`)
  const make = (o, tag) => { const a = one(id + tag, o, v.state, v.bare), b = v.also && tag === '' ? one(id + ' (second)', { ...v.also, W: o.W, H: o.H }, v.state) : null; return { o, svg: svg(o, a.back + (b?.back ?? '') + a.front + (b?.front ?? '') + (a.pull ?? ''), tag ? 'm' : 'd'), fit: a.fit, cord: a.cord } }
  pictures[id] = { v, d: make(v.d, ''), m: v.m ? make(v.m, ' phone') : null, k: v.k }
}
// ---- the first screen: whatever is not the shade must be the same in all three, letter for letter
export const scene = { d: null, m: null, shades: [] }
for (const size of ['d', 'm']) {
  const parts = VARIANTS.map((v) => { const o = { ...v[size], live: true }, r = one(`${v.id} ${size}`, o, 'asks'); const cut = (c) => (r.back + r.front + (r.pull ?? '')).match(new RegExp(`<path class="${c}"[^>]*>`, 'g'))?.join('') ?? ''; return { v, o, rim: n(o.top + height(o.shade)), light: cut('light'), sh: cut('sh'), rest: cut('stem') + cut('base') + cut('cap') + cut('cord'), cord: r.cord } })
  if (new Set(parts.map((p) => p.rest)).size !== 1) say(`the first screen ${size}: more than the shade changes`)
  if (new Set(parts.map((p) => p.rim)).size !== 1) say(`the first screen ${size}: the three rims stand on different heights`)
  if (new Set(parts.map((p) => p.sh)).size !== 3 || new Set(parts.map((p) => p.light)).size !== 3) say(`the first screen ${size}: two shades or two lights are the same`)
  scene[size] = { o: parts[0].o, cord: parts[0].cord, rest: parts[0].rest, parts }
}
export function sceneSvg(size, ids = VARIANTS.map((v) => v.id)) {
  const q = scene[size], cutBy = (re) => q.rest.match(re)?.join('') ?? '', of = (k) => q.parts.filter((p) => ids.includes(p.v.id)).map((p) => `<g data-shade="${p.v.id}">${p[k]}</g>`).join('')
  return svg(q.o, of('light') + cutBy(/<path class="stem"[^>]*>/g) + cutBy(/<path class="base"[^>]*>/g) + cutBy(/<path class="cap"[^>]*>/g) + of('sh') + `<g class="pull">${cutBy(/<path class="cord"[^>]*>/g)}</g>`, size)
}
// ---- the night: a window has eight panes, two by four; the light stands in one of them, each hour in the next
export const windows = HOURS.map((t, i) => {
  const pane = 34, gap = 6, W = 2 * pane + 3 * gap, H = 4 * pane + 5 * gap, at = [...Array(8)].map((_, k) => [gap + (k % 2) * (pane + gap), gap + Math.floor(k / 2) * (pane + gap)]), lit = i < 8 ? i : -1
  return { t, lit, W, svg: `<svg viewBox="0 0 ${W} ${H}" ${VOID}><path class="frame" d="M0 0L${W} 0L${W} ${H}L0 ${H}Z"/>${at.map(([x, y], k) => `<path class="${k === lit ? 'light' : 'pane'}" d="M${x} ${y}L${x + pane} ${y}L${x + pane} ${y + pane}L${x} ${y + pane}Z"/>`).join('')}</svg>` }
})
if (windows.length !== 9 || new Set(windows.map((w) => w.lit)).size !== 9) say('the light of the night stands twice in one place')
export const count = Object.keys(LAMPS).length + Object.values(LAMPS).filter((v) => v.also).length + 1
if (process.argv[1]?.endsWith('lamps.mjs')) console.log(problems.length ? problems.join('\n') : `${count} lamps, three shades for the first: all right`)
