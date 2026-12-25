// The guard of the drawings. It reads the finished SVG, not the plan it was made from: areas from the written outlines, distances from
// the written places. It refuses an arm out of balance, a wire over a plate or a word, two plates over each other, a word past its plate.
import { readPath, weigh, inside } from './shapes.mjs'

const TOLERANCE = 0.005 // half a percent of the turning force: the places are written to a tenth of a unit
const EM = { cut: 19 * 0.56, mid: 26 * 0.56, big: 34 * 0.6 } // mean width of a letter, checked against the real font in the browser
const NUM = '(-?[\\d.]+)'

export function readMobile(svg) {
  const arms = {}, plates = {}
  for (const m of svg.matchAll(/data-arm="([^"]+)" data-on="([^"]+)" data-x="([^"]+)" data-tilt="([^"]+)"/g)) arms[m[1]] = { on: m[2], x: +m[3], tilt: +m[4] }
  for (const m of svg.matchAll(new RegExp(`data-plate="([^"]+)" data-on="([^"]+)" data-x="${NUM}">.*?translate\\(${NUM} ${NUM}\\).*?<path class="sheet" d="([^"]+)"/>(<text.*?</text>)`, 'g'))) {
    const [, id, on, x, tx, ty, d, text] = m, local = readPath(d)
    const size = text.match(/class="(\w+)"/)[1], y0 = +text.match(/ y="(-?[\d.]+)"/)[1], cx = +text.match(/ x="(-?[\d.]+)"/)[1]
    const words = []
    let y = y0
    for (const s of text.matchAll(/<tspan[^>]*?(?: dy="(\d+)")?>([^<]*)<\/tspan>/g)) {
      y += +(s[1] ?? 0)
      const half = (s[2].length * EM[size]) / 2, up = { cut: 14, mid: 19, big: 25 }[size]
      words.push({ line: s[2], box: [+tx + cx - half, +ty + y - up, +tx + cx + half, +ty + y + 4] })
    }
    plates[id] = { on, x: +x, area: weigh(local).area, poly: local.map(([a, b]) => [a + +tx, b + +ty]), words }
  }
  const wires = [...svg.matchAll(/<path class="wire" d="M([-\d. ]+?)V([-\d.]+)"/g)].map((m) => { const [x, y] = m[1].split(' ').map(Number); return { a: [x, y], b: [x, +m[2]] } })
  const steel = [...svg.matchAll(/<path class="wire" d="M([-\d.]+) ([-\d.]+)Q([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)Q([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/g)].map((m) => {
    const n = m.slice(1).map(Number), pts = []
    for (const [x0, y0, x1, y1, x2, y2] of [n.slice(0, 6), n.slice(4)]) for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t; pts.push([u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]) }
    return pts
  })
  return { arms, plates, wires, steel }
}

export function balance({ arms, plates }) {
  const weight = (id) => (plates[id]?.area ?? 0) + [...Object.entries(arms), ...Object.entries(plates)].filter(([, n]) => n.on === id).reduce((s, [k]) => s + weight(k), 0)
  return Object.entries(arms).map(([id, a]) => {
    let left = 0, right = 0
    for (const [k, n] of [...Object.entries(arms), ...Object.entries(plates)]) if (n.on === id) { const t = weight(k) * (n.x - a.x); if (t < 0) left -= t; else right += t }
    return { id, tilt: a.tilt, weight: weight(id), left, right, off: Math.abs(left - right) / Math.max(left, right) }
  })
}

export function judge(name, svg, { spine = null, h = 0, w = 0, bleed = 0, words = Infinity } = {}) {
  const no = [], m = readMobile(svg)
  for (const b of balance(m)) {
    if (!b.tilt && b.off > TOLERANCE) no.push(`${name}: the arm «${b.id}» is off balance: left ${Math.round(b.left)}, right ${Math.round(b.right)}`)
    if (b.tilt && !(b.tilt < 0 ? b.left > b.right * 1.2 : b.right > b.left * 1.2)) no.push(`${name}: the tilted arm «${b.id}» does not lean to its heavy side`)
  }
  const lines = m.wires.map((s) => Array.from({ length: 41 }, (_, i) => [s.a[0], s.a[1] + ((s.b[1] - 1 - s.a[1]) * i) / 40])).concat(m.steel)
  if (spine !== null) lines.push(Array.from({ length: 200 }, (_, i) => [spine, (h * i) / 199]))
  const P = Object.entries(m.plates)
  for (const [id, p] of P) {
    const own = (l) => l.length === 41 && Math.abs(l[0][0] - p.x) < 0.2 && inside([l[40][0], l[40][1] - 1], p.poly) && !inside(l[0], p.poly)
    for (const l of lines) if (!own(l) && l.some((pt) => inside(pt, p.poly))) no.push(`${name}: a wire crosses the plate «${id}»`)
    for (const [other, q] of P) if (other > id && (q.poly.some((pt) => inside(pt, p.poly)) || p.poly.some((pt) => inside(pt, q.poly)))) no.push(`${name}: «${id}» and «${other}» touch`)
    for (const { line, box: [a, b, c, d] } of p.words) if (![[a, b], [c, b], [a, d], [c, d]].every((pt) => inside(pt, p.poly))) no.push(`${name}: «${line}» leaves the plate «${id}»`)
    for (const { line, box } of p.words) if (box[2] > words) no.push(`${name}: «${line}» reaches ${Math.round(box[2])}, past the edge of a narrow window (${words})`)
    const xs = p.poly.map((q) => q[0]), ys = p.poly.map((q) => q[1])
    if (Math.min(...xs) < (w < 500 ? 30 : 0) || Math.max(...xs) > w + bleed || Math.max(...ys) > h) no.push(`${name}: «${id}» leaves the drawing: x ${Math.round(Math.min(...xs))}..${Math.round(Math.max(...xs))}, y to ${Math.round(Math.max(...ys))} of ${w}x${h}`)
  }
  return no
}
