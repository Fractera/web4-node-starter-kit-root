// The one formula of every shape on the page. pts are the corners of a shape before it is made round (one point is a circle, two are a pill, four a square,
// five a house), clockwise on the screen; c is the radius that rounds them; n is the number of waves, amp their full height, d their depth from 0 to 1.
// The hollows between the waves always lie on the smooth outline, so a shape that settles never comes nearer to the words in it. The page uses this function too.
export function outline(pts, c, amp, n, d, each) {
  const C = c + (amp * d) / 2, k = pts.length, part = []
  let L = 0
  const add = (o) => { if (o.long > 1e-6) { o.from = L; L += o.long; part.push(o) } }
  if (k === 1) add({ v: pts[0], a: -Math.PI / 2, long: 2 * Math.PI * C, bend: 1 })
  else {
    const way = pts.map((p, i) => { const q = pts[(i + 1) % k], x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y); return { x: x / l, y: y / l, l, a: Math.atan2(-x, y) } })
    way.forEach((w, i) => { const next = way[(i + 1) % k]; add({ v: pts[i], a: w.a, w, long: w.l }); add({ v: pts[(i + 1) % k], a: w.a, long: ((next.a - w.a + 4 * Math.PI) % (2 * Math.PI)) * C, bend: 1 }) })
  }
  const N = n * each, f = (2 * Math.PI * n) / L, out = []
  for (let i = 0; i < N; i++) {
    const s = (L * i) / N, o = part.findLast((q) => q.from <= s + 1e-9), r = s - o.from, a = o.a + (o.bend ? r / C : 0), ux = Math.cos(a), uy = Math.sin(a)
    const h = ((amp * d) / 2) * Math.cos(f * s), g = (-(amp * d) / 2) * f * Math.sin(f * s), m = 1 + (o.bend ? h / C : 0)
    out.push([o.v[0] + (o.w ? o.w.x * r : 0) + ux * (C + h), o.v[1] + (o.w ? o.w.y * r : 0) + uy * (C + h), -uy * m + ux * g, ux * m + uy * g])
  }
  const t = L / N / 3, e = (v) => Math.round(v * 10) / 10
  return `M${e(out[0][0])} ${e(out[0][1])}` + out.map((p, i) => { const q = out[(i + 1) % N]; return `${i ? 'S' : `C${e(p[0] + p[2] * t)} ${e(p[1] + p[3] * t)} `}${e(q[0] - q[2] * t)} ${e(q[1] - q[3] * t)} ${e(q[0])} ${e(q[1])}` }).join('') + 'Z'
}
// how the waves draw in: the skill's own «emphasized» curve, cubic-bezier(0.2, 0, 0, 1)
export function ease(x) {
  let lo = 0, hi = 1
  for (let i = 0; i < 24; i++) { const t = (lo + hi) / 2; if (3 * t * (1 - t) * (1 - t) * 0.2 + t * t * t < x) lo = t; else hi = t }
  return lo * lo * (3 - 2 * lo)
}
