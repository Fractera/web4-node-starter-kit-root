// Draws every vessel of list.mjs from straight lines and arcs, and refuses a wrong one.
import { RAMPS } from './ramps.mjs'
import { HOURS, NIGHT_WATER, TUBE, VESSELS } from './list.mjs'

export const problems = []
const say = (t) => problems.push(t), n = (v) => +v.toFixed(2)
// ---- the side of a vessel, from the rim down: [r, y] points; an arc carries its radius and the side it swells to
const arc = (r0, y0, r1, y1, R, out = 1) => {
  const mx = (r0 + r1) / 2, my = (y0 + y1) / 2, dx = r1 - r0, dy = y1 - y0, d = Math.hypot(dx, dy), k = Math.sqrt(Math.max(0, R * R - (d * d) / 4)) / d
  return { r0, y0, r1, y1, R, out, cx: mx - out * dy * k, cy: my + out * dx * k }
}
const line = (r0, y0, r1, y1) => ({ r0, y0, r1, y1 })
const at = (s, y) => (s.R ? s.cx + s.out * Math.sqrt(Math.max(0, s.R ** 2 - (y - s.cy) ** 2)) : s.r0 + ((s.r1 - s.r0) * (y - s.y0)) / (s.y1 - s.y0 || 1))
// the radius of an arc that leaves a straight side without a corner
const soft = (r0, y0, r1, y1) => ((r0 - r1) ** 2 + (y1 - y0) ** 2) / (2 * (r0 - r1))
function side(v, w, h) {
  const r = w / 2, t = Math.min(26, h * 0.06)
  switch (v.kind) {
    case 'glass': return { segs: [line(r, 0, r * 0.84, h)], floor: h - t, foot: r * 0.84 }
    case 'tube': return { segs: [line(r, 0, r, h)], floor: h - t, foot: r * 1.35 }
    case 'dish': return { segs: [line(r, 0, r * 0.95, h)], floor: h, foot: r * 0.95 }
    case 'near': return { segs: [line(r * 1.2, 0, r * 1.2, h)], floor: h, foot: r * 1.2 }
    case 'cup': return { segs: [line(r, 0, r, h * 0.4), arc(r, h * 0.4, r * 0.45, h * 0.94, soft(r, h * 0.4, r * 0.45, h * 0.94))], floor: h * 0.94, foot: r * 0.6 }
    case 'bowl': return { segs: [arc(r, 0, r * 0.3, h * 0.94, Math.hypot(r * 0.7, h * 0.94) * 0.86)], floor: h * 0.94, foot: r * 0.44 }
    case 'flask': return { segs: [line(r * 0.34, 0, r * 0.34, h * 0.3), line(r * 0.34, h * 0.3, r, h * 0.9), arc(r, h * 0.9, r * 0.88, h, h * 0.075)], floor: h, foot: r * 0.88 }
    // the bowl of a goblet is at least as deep as it is wide on one side: a wider arc would pass its own lowest point and come up again
    case 'goblet': { const s = r * 0.05, low = h * 0.6, from = Math.min(h * 0.2, low - (r - s)); return { segs: [line(r, 0, r, from), arc(r, from, s, low, soft(r, from, s, low))], floor: low, stem: [s, low, h], foot: r * 0.62 } }
    case 'bottle': return { segs: [line(r * 0.36, 0, r * 0.36, h * 0.16), arc(r * 0.36, h * 0.16, r, h * 0.3, h * 0.16 + r * 0.2), line(r, h * 0.3, r, h)], floor: h - t, foot: r }
  }
  throw new Error(`no kind ${v.kind}`)
}
export const reach = (segs, y) => at(segs.find((s) => y <= s.y1 + 1e-6) ?? segs[segs.length - 1], y)
// the right side from ya down to yb, or the left side back up
function run(segs, cx, ya, yb, left) {
  const parts = segs.filter((s) => s.y1 > ya + 1e-6 && s.y0 < yb - 1e-6).map((s) => ({ s, a: Math.max(ya, s.y0), b: Math.min(yb, s.y1) }))
  const one = ({ s, a, b }) => { const y = left ? a : b, x = n(cx + (left ? -1 : 1) * at(s, y)); return s.R ? `A${n(s.R)} ${n(s.R)} 0 0 ${s.out > 0 ? 1 : 0} ${x} ${n(y)}` : `L${x} ${n(y)}` }
  return (left ? parts.reverse() : parts).map(one).join('')
}
export const dropPath = (cx, cy, R) => { const h = R * 1.72, c = R / h, sx = R * Math.sqrt(1 - c * c), ty = -R * c; return `M${n(cx)} ${n(cy - h)}L${n(cx + sx)} ${n(cy + ty)}A${n(R)} ${n(R)} 0 1 1 ${n(cx - sx)} ${n(cy + ty)}Z` }
// a layer has a name by its depth; the theme says which step that is (page.css)
export const DAY = { 2: 'rim', 3: 'high', 4: 'upper', 5: 'middle', 6: 'lower', 7: 'deep', 8: 'floor', 9: 'bed' }
export const DARK = { 3: 'rim', 4: 'high', 5: 'upper', 6: 'middle', 7: 'lower', 8: 'deep', 9: 'floor', 10: 'bed' }

export function draw(id, v, [w, h], R, layers = v.layers) {
  const { segs, floor, stem, foot } = side(v, w, h), pad = v.pad ? Math.min(v.pad, w * 0.15) : 14, over = R ? R * 2.72 + (v.live ? 0 : 10) : 0
  const top = v.fit ? 4 : v.stopper ? 34 : over + 4, half = Math.max(foot, ...segs.flatMap((s) => [s.r0, s.r1])) + pad, W = v.kind === 'near' ? w : half * 2, cx = W / 2, H = top + h + 6
  const y0 = v.from * h, sum = (v.weights ?? layers.map(() => 1)).reduce((a, b) => a + b, 0), each = (floor - y0) / (sum || 1), body = [], mids = []
  let from = y0
  // ---- the water
  layers.forEach((s, i) => {
    const a = from, b = a + each * (v.weights?.[i] ?? 1), name = v.ramp ? `p${s}` : (v.night ? DARK : DAY)[s]
    from = b; mids.push((a + b) / 2)
    if (!name) say(`${id}: step ${s} has no place in the water`)
    if (!RAMPS.ice[s] || ((v.state === 'coloured' || v.live) && !RAMPS.cherry[s])) say(`${id}: ${s} is not a step of the ramp`)
    if (a < -0.01 || b > floor + 0.01) say(`${id}: a layer leaves the vessel`)
    const ra = reach(segs, a + 1e-4)
    const path = `M${n(cx - ra)} ${n(a)}H${n(cx + ra)}${run(segs, cx, a, b)}H${n(cx - reach(segs, b - 1e-4))}${run(segs, cx, a, b, true)}Z`
    // the corners as they are written: every one stands on the side of the vessel, none outside it
    for (const [, x, y] of path.matchAll(/(?:[ML]| 0 0 [01] )(-?[\d.]+) (-?[\d.]+)/g)) if (Math.abs(+x - cx) > reach(segs, Math.min(+y, segs[segs.length - 1].y1)) + 0.6) say(`${id}: a layer crosses the outline`)
    ;[...path.matchAll(/H(-?[\d.]+)/g)].forEach(([, x], k) => { if (Math.abs(+x - cx) > reach(segs, k ? b : a) + 0.6) say(`${id}: a layer crosses the outline`) })
    body.push(`<path class="l ${v.ramp ? name : `w-${name}`}" style="--i:${i}" d="${path}"/>`)
  })
  // ---- the outline: a lip, two sides, a floor and a foot
  const r0 = segs[0].r0, lip = v.kind === 'near' ? 0 : Math.min(10, w * 0.06), rb = segs[segs.length - 1].r1
  let d = `M0 0H${n(W)}`
  if (v.kind !== 'near') {
    const bottom = segs[segs.length - 1].y1
    d = `M${n(cx + r0 + lip)} 0H${n(cx + r0)}${run(segs, cx, 0, bottom)}` + `M${n(cx - r0 - lip)} 0H${n(cx - r0)}` + mirror(segs, cx)
    if (floor < bottom - 0.5 && !stem) d += `M${n(cx - reach(segs, floor))} ${n(floor)}H${n(cx + reach(segs, floor))}`
    if (stem) d += `M${n(cx - stem[0])} ${n(stem[1])}H${n(cx + stem[0])}M${n(cx - stem[0])} ${n(stem[1])}V${n(stem[2])}M${n(cx + stem[0])} ${n(stem[1])}V${n(stem[2])}`
    d += v.kind === 'dish' || rb <= 0 ? `M${n(cx - foot)} ${n(h)}H${n(cx + foot)}` : `M${n(cx - Math.max(foot, rb))} ${n(h)}H${n(cx + Math.max(foot, rb))}`
    if ((v.kind === 'cup' || v.kind === 'bowl') && bottom < h) d += `M${n(cx - rb)} ${n(bottom)}H${n(cx + rb)}M${n(cx - rb)} ${n(bottom)}V${n(h)}M${n(cx + rb)} ${n(bottom)}V${n(h)}`
  }
  const cork = v.stopper ? `<path class="g" d="M${n(cx - r0 + 8)} 2V-26H${n(cx + r0 - 8)}V2M${n(cx - r0 - 12)} -28H${n(cx + r0 + 12)}"/>` : ''
  if (v.kind !== 'near') whole(id, d, cx, segs)
  // ---- what the state allows
  if (v.state === 'coloured' && (R || v.waits)) say(`${id}: a coloured vessel has a drop`)
  if (v.state === 'coloured' && !v.yes) say(`${id}: coloured, and no yes was given`)
  if (v.waits && v.state !== 'clear') say(`${id}: only clear water waits`)
  if (v.waits && !R) say(`${id}: it waits and has no drop`)
  if (!v.waits && R) say(`${id}: a drop hangs where nothing waits`)
  if (v.state === 'empty' && layers.length) say(`${id}: an empty vessel has water`)
  const drop = R && !v.live && v.kind !== 'near' ? `<path class="drop" d="${dropPath(cx, -R - 10, R)}"/>` : ''
  const svg = `<svg viewBox="0 ${n(-top)} ${n(W)} ${n(H)}" ${v.fit ? 'preserveAspectRatio="none" ' : ''}aria-hidden="true">${body.join('')}<path class="g" d="${d}"/>${cork}${drop}</svg>`
  return { svg, W, H, top, cx, y0, mids, floor, h, w: half * 2 - 2 * pad, pad: v.kind === 'near' ? 0 : pad, segs }
}
// the outline as it is written: its two halves are mirror images, and each ends on another line of the vessel
function whole(id, d, cx, segs) {
  for (const s of segs) if (Math.abs(at(s, s.y0) - s.r0) > 0.1 || Math.abs(at(s, s.y1) - s.r1) > 0.1) say(`${id}: an arc passes its lowest point`)
  const parts = d.split('M').filter(Boolean).map((p) => {
    const pts = []; let x = 0, y = 0
    for (const [, c, q] of `M${p}`.matchAll(/([MLHVA])([^MLHVA]*)/g)) { const k = q.trim().split(/[ ,]+/).map(Number); if (c === 'H') x = k[0]; else if (c === 'V') y = k[0]; else [x, y] = k.slice(-2); pts.push({ x, y, R: c === 'A' ? k[0] : 0, turn: c === 'A' ? k[4] : 0 }) }
    return pts
  })
  const [right, left, ...rest] = parts, on = (e) => rest.some((p) => p.slice(1).some((b, i) => { const a = p[i]; return e.x > Math.min(a.x, b.x) - 0.1 && e.x < Math.max(a.x, b.x) + 0.1 && e.y > Math.min(a.y, b.y) - 0.1 && e.y < Math.max(a.y, b.y) + 0.1 }))
  if (right.length !== left.length || right.some((a, i) => { const b = left[i]; return Math.abs(a.x + b.x - 2 * cx) > 0.05 || Math.abs(a.y - b.y) > 0.05 || a.R !== b.R || (a.R && a.turn === b.turn) })) say(`${id}: the two halves of the outline are not mirror images`)
  if (![right, left].every((h) => on(h[h.length - 1]))) say(`${id}: a side of the outline ends in the air`)
}
function mirror(segs, cx) { // the left side from the rim down
  return segs.map((s) => { const x = n(cx - s.r1); return s.R ? `A${n(s.R)} ${n(s.R)} 0 0 ${s.out > 0 ? 0 : 1} ${x} ${n(s.y1)}` : `L${x} ${n(s.y1)}` }).join('')
}
export const pictures = {}
for (const [id, v] of Object.entries(VESSELS)) pictures[id] = { v, d: draw(id, v, [v.w, v.h], v.drop), m: v.m ? draw(id, v, v.m, v.mdrop) : null }
export const hours = HOURS.map((t, i) => ({ t, water: NIGHT_WATER.slice(0, i).reverse() }))
if (hours.some((o, i) => o.water.length !== i)) say('an hour is not fuller than the one before')
export const tubes = hours.map((o, i) => {
  const one = ([w, h]) => { const share = o.water.length / NIGHT_WATER.length, v = { ...TUBE, layers: o.water, from: TUBE.from + (0.94 - TUBE.from) * (1 - share) }; return draw(`hour ${o.t}`, v, [w, h], 0) }
  return { ...o, d: one([TUBE.w, TUBE.h]), m: one(TUBE.m), i }
})
export const count = Object.keys(VESSELS).length + tubes.length
