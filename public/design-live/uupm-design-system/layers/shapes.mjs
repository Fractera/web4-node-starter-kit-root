// The plates: plain shapes cut from one sheet. Each is a closed path of cubic curves in a unit box. The area and the centre of weight
// come from the outline itself, so a plate weighs exactly what is drawn. Every plate hangs from a hole straight above its centre of weight.
const K = 0.5523
const UNIT = {
  disc: [[0.5, 0, 0.5 + K / 2, 0, 1, 0.5 - K / 2, 1, 0.5], [1, 0.5, 1, 0.5 + K / 2, 0.5 + K / 2, 1, 0.5, 1], [0.5, 1, 0.5 - K / 2, 1, 0, 0.5 + K / 2, 0, 0.5], [0, 0.5, 0, 0.5 - K / 2, 0.5 - K / 2, 0, 0.5, 0]],
  drop: [[0.5, 0, 0.6, 0.2, 1, 0.38, 1, 0.66], [1, 0.66, 1, 0.86, 0.78, 1, 0.5, 1], [0.5, 1, 0.22, 1, 0, 0.86, 0, 0.66], [0, 0.66, 0, 0.38, 0.4, 0.2, 0.5, 0]],
  leaf: [[0, 0.72, 0.1, 0.2, 0.55, -0.1, 1, 0.08], [1, 0.08, 0.98, 0.62, 0.62, 1.02, 0.3, 1], [0.3, 1, 0.16, 0.99, 0.05, 0.88, 0, 0.72]],
  wing: [[0, 0.16, 0.24, -0.06, 0.74, -0.06, 1, 0.3], [1, 0.3, 0.98, 0.74, 0.72, 1, 0.42, 1], [0.42, 1, 0.16, 1, -0.02, 0.66, 0, 0.16]],
  blade: [[0, 0.5, 0.02, 0.14, 0.14, 0, 0.3, 0], [0.3, 0, 0.6, 0, 0.86, 0.12, 1, 0.52], [1, 0.52, 0.84, 0.9, 0.56, 1, 0.28, 1], [0.28, 1, 0.12, 1, 0.02, 0.86, 0, 0.5]],
}
const STEPS = 48
export function flatten(segments) {
  const out = []
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of segments) for (let i = 0; i < STEPS; i++) {
    const t = i / STEPS, u = 1 - t
    out.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3])
  }
  return out
}
export function weigh(poly) {
  let a = 0, cx = 0, cy = 0
  for (let i = 0; i < poly.length; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % poly.length], c = x0 * y1 - x1 * y0
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
  }
  return { area: Math.abs(a / 2), cx: cx / (3 * a), cy: cy / (3 * a) }
}
export function inside([x, y], poly) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}
export const HOLE = 11
/** A plate with its hole at 0,0: the path, the outline as points, the area, the centre of weight. `mirror` is the plate turned over. */
export function plate(shape, w, h, mirror = false) {
  const s = UNIT[shape].map((c) => c.map((v, i) => (i % 2 ? v * h : v * w)))
  const { area, cx, cy } = weigh(flatten(s))
  const poly = flatten(s)
  let top = Infinity
  for (let i = 0; i < poly.length; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % poly.length]
    if ((x0 - cx) * (x1 - cx) <= 0 && x0 !== x1) top = Math.min(top, y0 + ((cx - x0) / (x1 - x0)) * (y1 - y0))
  }
  const ox = cx, oy = top + HOLE, m = mirror ? -1 : 1
  const at = s.map((c) => c.map((v, i) => +(i % 2 ? v - oy : m * (v - ox)).toFixed(2)))
  const d = `M${at[0][0]} ${at[0][1]}` + at.map((c) => `C${c.slice(2).join(' ')}`).join('') + 'Z'
  return { d, poly: flatten(at), area, cy: cy - oy }
}
/** The outline read back from a written path. */
export function readPath(d) {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number)
  let x = n[0], y = n[1]
  const segs = []
  for (let i = 2; i < n.length; i += 6) { segs.push([x, y, ...n.slice(i, i + 6)]); x = n[i + 4]; y = n[i + 5] }
  return flatten(segs)
}
