// Plain geometry for the kit: outlines as short path strings (M L A Z), the same outlines as points, and what is asked of the points:
// how far two outlines stand apart, where a ray meets one, which side of it looks up and to the left.
export const r1 = (n) => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? 0 : v }

/** A polygon with a radius at every corner: [[x, y, r], …] → path string. */
export function rp(pts) {
  const n = pts.length
  let d = ''
  for (let i = 0; i < n; i++) {
    const [x, y, r = 0] = pts[i], [px, py] = pts[(i + n - 1) % n], [nx, ny] = pts[(i + 1) % n]
    const a = [px - x, py - y], b = [nx - x, ny - y], la = Math.hypot(...a), lb = Math.hypot(...b)
    const cos = (a[0] * b[0] + a[1] * b[1]) / (la * lb), ang = Math.acos(Math.max(-1, Math.min(1, cos)))
    if (!r || ang > 3.12) { d += `${d ? 'L' : 'M'}${r1(x)} ${r1(y)}`; continue }
    const t = Math.min(r / Math.tan(ang / 2), la / 2, lb / 2), rr = t * Math.tan(ang / 2)
    const s = [x + (a[0] / la) * t, y + (a[1] / la) * t], e = [x + (b[0] / lb) * t, y + (b[1] / lb) * t]
    const sweep = a[0] * b[1] - a[1] * b[0] < 0 ? 1 : 0
    d += `${d ? 'L' : 'M'}${r1(s[0])} ${r1(s[1])}A${r1(rr)} ${r1(rr)} 0 0 ${sweep} ${r1(e[0])} ${r1(e[1])}`
  }
  return d + 'Z'
}
export const box = (x, y, w, h, r = 0) => rp([[x, y, r], [x + w, y, r], [x + w, y + h, r], [x, y + h, r]])
export const disc = (x, y, r) => `M${r1(x - r)} ${r1(y)}A${r} ${r} 0 0 1 ${r1(x + r)} ${r1(y)}A${r} ${r} 0 0 1 ${r1(x - r)} ${r1(y)}Z`

/** A path string of M L A Z with absolute numbers → one closed list of points, about `step` apart on the curves. */
export function flat(d, step = 5) {
  const out = []
  let cur = null
  for (const m of d.matchAll(/([MLAZ])([^MLAZ]*)/g)) {
    const v = (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number)
    if (m[1] === 'M' || m[1] === 'L') for (let i = 0; i < v.length; i += 2) out.push((cur = [v[i], v[i + 1]]))
    if (m[1] === 'A') {
      let [r, , , large, sweep, x, y] = v
      const [x0, y0] = cur, dx = (x0 - x) / 2, dy = (y0 - y) / 2, h2 = dx * dx + dy * dy
      r = Math.max(r, Math.sqrt(h2))
      const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, r * r - h2) / h2)
      const cx = k * dy + (x0 + x) / 2, cy = -k * dx + (y0 + y) / 2
      let a = Math.atan2(y0 - cy, x0 - cx), da = Math.atan2(y - cy, x - cx) - a
      if (sweep && da < 0) da += 2 * Math.PI
      if (!sweep && da > 0) da -= 2 * Math.PI
      const n = Math.max(3, Math.ceil((Math.abs(da) * r) / step))
      for (let i = 1; i <= n; i++) out.push([cx + r * Math.cos(a + (da * i) / n), cy + r * Math.sin(a + (da * i) / n)])
      cur = [x, y]
    }
  }
  const first = out[0], last = out[out.length - 1]
  if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.3) out.pop()
  return out
}
export const area = (p) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
export function inside(p, [x, y]) {
  let c = false
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c
  return c
}
const toSeg = ([x, y], a, b) => {
  const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy || 1)))
  return Math.hypot(x - a[0] - t * vx, y - a[1] - t * vy)
}
const toLine = (pt, p) => { let m = Infinity; for (let i = 0; i < p.length; i++) m = Math.min(m, toSeg(pt, p[i], p[(i + 1) % p.length])); return m }
/** Distance of a point to the edge of an outline. */
export const edge = (pt, p) => toLine(pt, p)
/** The gap between two outlines; 0 when one lies in the other or they cross. */
export function gap(a, b) {
  const crosses = a.some((p, i) => { const q = a[(i + 1) % a.length]; return b.some((s, j) => cut(p, q, s, b[(j + 1) % b.length])) })
  if (crosses || inside(b, a[0]) || inside(a, b[0])) return 0
  return Math.min(...a.map((p) => toLine(p, b)), ...b.map((p) => toLine(p, a)))
}
const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
const cut = (a, b, c, d) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0
/** Where a ray (x, y) + t·(dx, dy), t > 0, meets the outline first; null when it passes by. */
export function hit(p, [x, y], [dx, dy]) {
  let best = null
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], ex = b[0] - a[0], ey = b[1] - a[1], den = dx * ey - dy * ex
    if (Math.abs(den) < 1e-9) continue
    const t = ((a[0] - x) * ey - (a[1] - y) * ex) / den, u = ((a[0] - x) * dy - (a[1] - y) * dx) / den
    if (t > 0 && u >= 0 && u <= 1 && (best === null || t < best)) best = t
  }
  return best
}
/** The one lighter edge of moulded plastic: the stretches of an outline that look up and to the left, drawn just inside it. */
export function lit(p, { hole = false, others = [], inset = 2.4 } = {}) {
  const ccw = area(p) > 0, runs = []
  let run = null
  const n = p.length, seg = []
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    let nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l
    if (!ccw) { nx = -nx; ny = -ny }
    if (hole) { nx = -nx; ny = -ny }
    const mid = [(a[0] + b[0]) / 2 + nx, (a[1] + b[1]) / 2 + ny]
    seg.push(-(nx + ny) * Math.SQRT1_2 > 0.42 && !others.some((o) => inside(o, mid)) ? [[a[0] - nx * inset, a[1] - ny * inset], [b[0] - nx * inset, b[1] - ny * inset]] : null)
  }
  const start = Math.max(0, seg.findIndex((s) => !s))
  for (let k = 0; k < n; k++) {
    const s = seg[(start + k) % n]
    if (!s) { run = null; continue }
    if (run) run.push(s[1]); else runs.push((run = [s[0], s[1]]))
  }
  return runs.filter((r) => r.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - r[i - 1][0], q[1] - r[i - 1][1]) : 0), 0) > 7).map((r) => 'M' + r.map((q) => `${r1(q[0])} ${r1(q[1])}`).join('L')).join('')
}
