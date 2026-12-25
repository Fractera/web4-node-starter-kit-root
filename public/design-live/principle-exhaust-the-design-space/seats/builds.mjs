// Every kind of seat and every thing that lies on one. A build is drawn around x = 0 with the floor at y = 0 and up is minus.
// Things are drawn the same way, with the seat at y = 0.
// It returns parts [class, path, outline points], the height of its seat, and the places where it touches the floor.
// class: p a part of the seat, g a green thing, m a milk detail, n an ink detail, r a red detail, k a hole in the colour of the ground, s light on the floor
const f = (v) => { const s = (Math.round(v * 10) / 10).toString(); return s === '-0' ? '0' : s }
const pt = (p) => `${f(p[0])} ${f(p[1])}`
export const poly = (c, ps) => [c, `M${ps.map(pt).join('L')}Z`, ps]
export const rect = (c, x, y, w, h, r = 0) => {
  r = Math.min(r, w / 2, h / 2)
  const q = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
  return r ? [c, `M${pt([x + r, y])}h${f(w - 2 * r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(r)}v${f(h - 2 * r)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(r)}h${f(2 * r - w)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(-r)}v${f(2 * r - h)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(-r)}Z`, q] : poly(c, q)
}
export const disc = (c, x, y, r) => [c, `M${pt([x - r, y])}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`, Array.from({ length: 20 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 10), y + r * Math.sin((i * Math.PI) / 10)])]
const bez = (a, b, c, d) => Array.from({ length: 11 }, (_, i) => { const t = i / 10, u = 1 - t; return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]) })
// a closed shape of cubic curves: [start, [c1, c2, end], …]
const curve = (c, start, ...segs) => { let at = start; const q = [start]; for (const [b, d, e] of segs) { q.push(...bez(at, b, d, e).slice(1)); at = e } return [c, `M${pt(start)}${segs.map(([b, d, e]) => `C${pt(b)} ${pt(d)} ${pt(e)}`).join('')}Z`, q] }
// a leg goes from (x1, y1) to the floor and is cut level with it
const leg = (x1, y1, x2, t, c = 'p') => poly(c, [[x1 - t / 2, y1], [x1 + t / 2, y1], [x2 + t / 2, 0], [x2 - t / 2, 0]])
const row = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
const mir = (fn) => [fn(-1), fn(1)]

export const BUILDS = {
  // a straight wooden chair with a slatted back
  wood(w, h) {
    const t = w * 0.11, s = h * 0.42, top = -h + h * 0.05, room = h - s - h * 0.13, sh = room / 4 - h * 0.02
    return { seat: s, parts: [...row(4, (i) => rect('p', -w / 2 + t * 0.5, top + (i * room) / 4, w - t, sh, 5)), ...mir((k) => rect('p', k * (w / 2 - t / 2) - t / 2, -h, t, h, t * 0.3)), rect('p', -w / 2 + t, -s * 0.45, w - 2 * t, t * 0.7), rect('p', -w * 0.55, -s, w * 1.1, w * 0.12, 7)], feet: mir((k) => k * (w / 2 - t / 2)) }
  },
  // a round shell on four thin legs
  shell(w, h) {
    const s = h * 0.47, y = -s + h * 0.05
    return { seat: s, parts: [...mir((k) => leg(k * w * 0.1, y, k * w * 0.17, w * 0.04)), ...mir((k) => leg(k * w * 0.27, y, k * w * 0.43, w * 0.045)),
      curve('p', [-w * 0.34, y], [[-w * 0.52, -h * 0.6], [-w * 0.6, -h], [0, -h]], [[w * 0.6, -h], [w * 0.52, -h * 0.6], [w * 0.34, y]], [[w * 0.2, y + 2], [-w * 0.2, y + 2], [-w * 0.34, y]]),
      rect('p', -w * 0.43, -s, w * 0.86, h * 0.09, h * 0.045)], feet: [-0.43, -0.17, 0.17, 0.43].map((k) => k * w) }
  },
  // a low deep armchair
  arm(w, h) {
    const l = h * 0.1, s = h * 0.5
    return { seat: s, parts: [...mir((k) => leg(k * w * 0.4, -l - 4, k * w * 0.4, w * 0.05)), rect('p', -w * 0.41, -h, w * 0.82, h - l, w * 0.13), rect('p', -w * 0.31, -s + h * 0.17, w * 0.62, s - l - h * 0.17), rect('p', -w * 0.31, -s, w * 0.62, h * 0.19, h * 0.05), ...mir((k) => rect('p', k * w * 0.4 - w * 0.1, -h * 0.7, w * 0.2, h * 0.7 - l, w * 0.09))], feet: mir((k) => k * w * 0.4) }
  },
  stool(w, h) {
    const t = h * 0.14
    return { seat: h, parts: [leg(0, -h + t / 2, 0, w * 0.09), rect('p', -w * 0.36, -h * 0.36, w * 0.72, t * 0.45), ...mir((k) => leg(k * w * 0.3, -h + t / 2, k * w * 0.44, w * 0.09)), rect('p', -w / 2, -h, w, t, t / 2)], feet: [-w * 0.44, 0, w * 0.44] }
  },
  bench(w, h, { legs = 2, t = h * 0.16 } = {}) {
    const at = row(legs, (i) => -w * 0.42 + (i * w * 0.84) / (legs - 1))
    return { seat: h, parts: [rect('p', at[0], -h * 0.42, at.at(-1) - at[0], t * 0.6), ...at.map((x) => rect('p', x - t * 0.7, -h + t / 2, t * 1.4, h - t / 2)), rect('p', -w / 2, -h, w, t, 7)], feet: at }
  },
  // its frame stands on the floor, its seat hangs
  swing(w, h, { seat = h * 0.3 } = {}) {
    const t = w * 0.055
    return { seat, parts: [...mir((k) => leg(k * w * 0.4, -h + t / 2, k * w * 0.47, t)), rect('p', -w * 0.47, -h, w * 0.94, t * 1.25, t / 2), ...mir((k) => rect('n', k * w * 0.27 - 2, -h + t * 1.25, 4, h - t * 1.25 - seat)), rect('p', -w * 0.33, -seat, w * 0.66, t * 1.2, 5)], feet: mir((k) => k * w * 0.47) }
  },
  // seen from the side: two crossed beams and a cloth
  deck(w, h) {
    const t = w * 0.15, a = [w * 0.36, -h + 6], b = [-w * 0.34, -h * 0.5]
    const cloth = [...bez(a, [w * 0.2, -h * 0.3], [-w * 0.04, h * 0.02], b)], under = cloth.map(([x, y]) => [x + w * 0.05, y + h * 0.09]).reverse()
    return { seat: h * 0.34, parts: [leg(w * 0.36, -h, -w * 0.4, t), leg(-w * 0.34, -h * 0.5, w * 0.42, t), poly('p', [...cloth, ...under])], feet: [-w * 0.4, w * 0.42] }
  },
  // a bicycle saddle on its post
  saddle(w, h) {
    const y = -h
    return { seat: h - w * 0.05, parts: [rect('p', -w * 0.045, y + w * 0.1, w * 0.09, h - w * 0.1), rect('p', -w * 0.3, -w * 0.08, w * 0.6, w * 0.08), ...mir((k) => disc('n', w * 0.27 + k * w * 0.06, y + w * 0.24, w * 0.05)),
      curve('p', [-w * 0.5, y + w * 0.07], [[-w * 0.2, y + w * 0.1], [0, y + w * 0.06], [w * 0.22, y + w * 0.02]], [[w * 0.36, y - w * 0.03], [w * 0.5, y - w * 0.02], [w * 0.5, y + w * 0.08]], [[w * 0.5, y + w * 0.26], [w * 0.2, y + w * 0.24], [w * 0.04, y + w * 0.2]], [[-w * 0.2, y + w * 0.14], [-w * 0.52, y + w * 0.2], [-w * 0.5, y + w * 0.07]])], feet: [0] }
  },
  // a high chair of a bar
  bar(w, h, { seat = h * 0.74 } = {}) {
    const t = w * 0.09
    return { seat, parts: [...mir((k) => rect('p', k * w * 0.38 - t / 2, -h + 6, t, h - seat)), rect('p', -w / 2, -h, w, h * 0.11, h * 0.05), rect('p', -w * 0.44, -seat * 0.34, w * 0.88, t * 0.8), ...mir((k) => leg(k * w * 0.34, -seat + 6, k * w * 0.46, t)), rect('p', -w / 2, -seat, w, h * 0.055, 7)], feet: mir((k) => k * w * 0.46) }
  },
  // n places; the last ones may be free
  sofa(w, h, { n = 5, free = 1 } = {}) {
    const l = h * 0.12, a = h * 0.3, s = h * 0.56, c = (w - 2 * a) / n
    return { seat: s, places: row(n, (i) => -w / 2 + a + c * (i + 0.5)), parts: [...row(n + 1, (i) => leg(-w / 2 + a + c * i, -l - 4, -w / 2 + a + c * i, h * 0.05)), rect('p', -w / 2 + a * 0.4, -h * 0.4, w - a * 0.8, h * 0.4 - l), ...row(n, (i) => rect(i >= n - free ? 'o' : 'p', -w / 2 + a + c * i, -h, c, h - s + 8, h * 0.09)), ...row(n, (i) => rect(i >= n - free ? 'o' : 'p', -w / 2 + a + c * i, -s, c, h * 0.2, h * 0.05)), ...mir((k) => rect('p', k * (w / 2 - a / 2) - a / 2, -h * 0.76, a, h * 0.76 - l, a * 0.4))], feet: row(n + 1, (i) => -w / 2 + a + c * i) }
  },
  // the chair that is put together: legs, seat, back
  kit(w, h, { done = 3 } = {}) {
    const s = h * 0.46, t = w * 0.1, c = (i) => (i <= done ? 'p' : 'o')
    return { seat: s, parts: [rect(c(3), -w * 0.42, -h, w * 0.84, h * 0.13, h * 0.05), ...row(4, (i) => rect(c(3), -w * 0.36 + i * w * 0.215, -h * 0.87, w * 0.075, h * 0.87 - s)), rect(c(1), -w * 0.36, -s * 0.42, w * 0.72, t * 0.6), ...mir((k) => leg(k * w * 0.34, -s + 4, k * w * 0.44, t, c(1))), rect(c(2), -w / 2, -s, w, h * 0.085, h * 0.04)], feet: mir((k) => k * w * 0.44) }
  },
  // four stools, one in another
  stack(w, h, { n = 4 } = {}) {
    const one = h * 0.52, step = (h - one) / (n - 1), parts = []
    for (let i = n - 1; i >= 0; i--) { const y = -i * step, lift = (q) => poly('p', q.map(([a, b]) => [a, b + y])); parts.push(...mir((k) => lift(leg(k * w * 0.3, -one + 6, k * w * 0.46, w * 0.07)[2])), rect('p', -w / 2, -one + y, w, step * 0.46, step * 0.23)) }
    return { seat: h, parts, feet: mir((k) => k * w * 0.46) }
  },
  // the three chairs from straight above
  plan1(w, h) { return { seat: h * 0.5, plan: true, parts: [rect('p', -w / 2, -h * 0.84, w, h * 0.84, 14), rect('p', -w * 0.54, -h, w * 1.08, h * 0.17, 8)], feet: [] } },
  plan2(w, h) { return { seat: h * 0.5, plan: true, parts: [disc('p', 0, -h / 2, w / 2), disc('p', 0, -h * 0.44, w * 0.4)], feet: [] } },
  plan3(w, h) { return { seat: h * 0.5, plan: true, parts: [rect('p', -w / 2, -h, w, h, h * 0.16), rect('p', -w * 0.32, -h * 0.74, w * 0.64, h * 0.72, h * 0.07)], feet: [] } },
}

// ---- what lies on a seat: drawn up from (x, y)
export const THINGS = {
  clock: (x, y, u) => [...mir((k) => poly('g', [[x + k * 20 * u, y - 22 * u], [x + k * 32 * u, y - 14 * u], [x + k * 34 * u, y], [x + k * 24 * u, y]])), disc('g', x, y - 46 * u, 40 * u), disc('m', x, y - 46 * u, 29 * u), rect('n', x - 3 * u, y - 68 * u, 6 * u, 25 * u), poly('n', [[x - 2 * u, y - 49 * u], [x + 16 * u, y - 38 * u], [x + 13 * u, y - 33 * u], [x - 4 * u, y - 43 * u]])],
  shop: (x, y, u) => [rect('g', x - 72 * u, y - 100 * u, 144 * u, 88 * u, 6), rect('m', x - 63 * u, y - 91 * u, 126 * u, 70 * u), rect('g', x - 54 * u, y - 82 * u, 48 * u, 52 * u), rect('g', x + 6 * u, y - 82 * u, 48 * u, 8 * u), rect('r', x + 6 * u, y - 46 * u, 48 * u, 16 * u), rect('g', x - 90 * u, y - 12 * u, 180 * u, 12 * u, 4)],
  post: (x, y, u) => [rect('g', x - 42 * u, y - 108 * u, 84 * u, 108 * u, 4), rect('m', x - 32 * u, y - 98 * u, 64 * u, 48 * u), rect('m', x - 32 * u, y - 38 * u, 64 * u, 8 * u), rect('m', x - 32 * u, y - 22 * u, 40 * u, 8 * u)],
  board: (x, y, u) => [rect('g', x - 58 * u, y - 82 * u, 116 * u, 82 * u, 4), ...[52, 34, 18].map((h, i) => rect('m', x - 48 * u + i * 34 * u, y - 72 * u, 28 * u, h * u))],
  book: (x, y, u) => [...row(3, (i) => rect('g', x - (44 - (i % 2) * 7) * u, y - (i + 1) * 21 * u, 84 * u, 19 * u, 3)), ...row(3, (i) => rect('m', x - 10 * u, y - (i + 1) * 21 * u + 6 * u, 22 * u, 7 * u))],
  bag: (x, y, u) => [['g', `M${pt([x - 20 * u, y - 72 * u])}v${f(-10 * u)}a${f(20 * u)} ${f(20 * u)} 0 0 1 ${f(40 * u)} 0v${f(10 * u)}h${f(-8 * u)}v${f(-10 * u)}a${f(12 * u)} ${f(12 * u)} 0 0 0 ${f(-24 * u)} 0v${f(10 * u)}Z`, [[x - 20 * u, y - 102 * u], [x + 20 * u, y - 102 * u], [x + 20 * u, y - 72 * u], [x - 20 * u, y - 72 * u]]], poly('g', [[x - 40 * u, y - 74 * u], [x + 40 * u, y - 74 * u], [x + 46 * u, y], [x - 46 * u, y]])],
  bulb: (x, y, u) => [disc('g', x, y - 122 * u, 62 * u), poly('g', [[x - 40 * u, y - 80 * u], [x + 40 * u, y - 80 * u], [x + 26 * u, y - 40 * u], [x - 26 * u, y - 40 * u]]), rect('n', x - 26 * u, y - 36 * u, 52 * u, 11 * u, 4), rect('n', x - 26 * u, y - 21 * u, 52 * u, 11 * u, 4), rect('n', x - 15 * u, y - 7 * u, 30 * u, 7 * u), poly('m', [[x - 22 * u, y - 128 * u], [x - 12 * u, y - 134 * u], [x, y - 112 * u], [x + 12 * u, y - 134 * u], [x + 22 * u, y - 128 * u], [x + 4 * u, y - 94 * u], [x + 4 * u, y - 46 * u], [x - 4 * u, y - 46 * u], [x - 4 * u, y - 94 * u]])],
  // five small ones for the ordinary days
  day0: (x, y, u) => [disc('g', x, y - 10 * u, 10 * u)],
  day1: (x, y, u) => [rect('g', x - 9 * u, y - 24 * u, 18 * u, 24 * u, 2)],
  day2: (x, y, u) => [rect('n', x - 9 * u, y - 18 * u, 18 * u, 18 * u, 5)],
  day3: (x, y, u) => [poly('g', [[x, y - 26 * u], [x + 12 * u, y], [x - 12 * u, y]])],
  day4: (x, y, u) => [rect('g', x - 12 * u, y - 8 * u, 24 * u, 8 * u), rect('n', x - 10 * u, y - 16 * u, 20 * u, 8 * u)],
  sheets: (x, y, u) => row(3, (i) => rect('g', x + (i - 1) * 40 * u - 17 * u, y - 48 * u, 34 * u, 48 * u, 3)).concat(row(3, (i) => rect('m', x + (i - 1) * 40 * u - 11 * u, y - 40 * u, 22 * u, 5 * u))),
  table: (x, y, u) => [leg(x - 92 * u, y - 150 * u, x - 108 * u, 14 * u), leg(x + 92 * u, y - 150 * u, x + 108 * u, 14 * u), rect('p', x - 125 * u, y - 166 * u, 250 * u, 18 * u, 6)],
  computer: (x, y, u) => [rect('m', x - 76 * u, y - 118 * u, 152 * u, 98 * u, 6), rect('n', x - 66 * u, y - 108 * u, 132 * u, 78 * u), rect('r', x - 52 * u, y - 94 * u, 60 * u, 10 * u), rect('m', x - 52 * u, y - 74 * u, 92 * u, 7 * u), rect('m', x - 52 * u, y - 58 * u, 74 * u, 7 * u), rect('m', x - 12 * u, y - 20 * u, 24 * u, 12 * u), rect('m', x - 40 * u, y - 9 * u, 80 * u, 9 * u, 3)],
}
