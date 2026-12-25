// The frame: bars, places, bridges and moulded numbers, drawn from the list of parts; and the checks that stop the build.
import { PARTS, part } from './parts.mjs'
import { area, box, edge, flat, gap, hit, inside, lit, r1, rp } from './geom.mjs'

export const problems = []
export const count = { bridges: 0, drawn: new Set(), empty: new Set(), gaps: 0, narrowest: Infinity }
const FAR = 2400

/** The drawing of one part in its own coordinates. */
const cache = new Map()
export function plastic(p) {
  if (cache.has(p.n)) return cache.get(p.n)
  const solids = p.solid.map((d) => flat(d)), light = solids.map((s, i) => lit(s, { others: solids.filter((_, j) => j !== i) })).join('') + p.hole.map((d) => lit(flat(d), { hole: true })).join('')
  // One path for all: every solid wound one way, every hole the other, so that overlapping solids stay whole.
  const wind = (d, pos) => ((area(flat(d)) > 0) === pos ? d : reversed(d))
  const out = { d: p.solid.map((d) => wind(d, true)).join('') + p.hole.map((d) => wind(d, false)).join(''), light, solids }
  cache.set(p.n, out)
  return out
}
function reversed(d) { return 'M' + flat(d, 3).reverse().map((q) => `${r1(q[0])} ${r1(q[1])}`).join('L') + 'Z' }
const move = (pts, s, x, y) => pts.map((q) => [q[0] * s + x, q[1] * s + y])

/** Bars as rectangles, and their light edge, open where another bar comes in from above or from the left. */
function bars(list, B) {
  const h = B / 2, rects = list.map(([x1, y1, x2, y2]) => [Math.min(x1, x2) - h, Math.min(y1, y2) - h, Math.max(x1, x2) + h, Math.max(y1, y2) + h])
  let d = '', l = ''
  for (const r of rects) {
    d += box(r[0], r[1], r[2] - r[0], r[3] - r[1], 4)
    const flatOne = r[2] - r[0] >= r[3] - r[1], a = flatOne ? 0 : 1, b = 1 - a
    let runs = [[r[a] + 3, r[a + 2] - 3]]
    for (const o of rects) {
      if (o === r || o[b] > r[b] + 0.5 || o[b + 2] < r[b] + 1 || o[a] > r[a + 2] || o[a + 2] < r[a]) continue
      if (o[b] > r[b] - 0.5 && o[b] < r[b] + 0.5 && o[b + 2] <= r[b + 2] + 0.5 && o[a] >= r[a] && o[a + 2] <= r[a + 2]) continue
      runs = runs.flatMap(([s, e]) => [[s, Math.min(e, o[a])], [Math.max(s, o[a + 2]), e]].filter(([x, y]) => y - x > 3))
    }
    for (const [s, e] of runs) l += flatOne ? `M${r1(s)} ${r1(r[1] + 2.2)}H${r1(e)}` : `M${r1(r[0] + 2.2)} ${r1(s)}V${r1(e)}`
  }
  return { d, l, polys: rects.map((r) => [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]]) }
}

/** The moulded number in a corner of its place. */
function plate(c, B, text, big) {
  const f = big ?? (B > 12 ? 20 : 17), w = Math.round(text.length * f * 0.62 + (B > 12 ? 16 : 12)), h = Math.round(f * 1.5), k = c.tab ?? 'tl'
  const x = k[1] === 'l' ? c.x0 - 2 : c.x1 - w + 2, y = k[0] === 't' ? c.y0 - 2 : c.y1 - h + 2, r = 9
  const at = { tl: [0, 0, r, 0], bl: [0, r, 0, 0], br: [r, 0, 0, 0] }[k]
  const d = rp([[x, y, at[0]], [x + w, y, at[1]], [x + w, y + h, at[2]], [x, y + h, at[3]]])
  return { d, poly: flat(d), text: `<text x="${r1(x + w / 2)}" y="${r1(y + h / 2 + f * 0.36)}" font-size="${f}">${text}</text>`, w, h }
}
const FROM = { t: [0, 1], b: [0, -1], l: [1, 0], r: [-1, 0] }

/**
 * One tree. `t` = { W, H, B, bars, cells: [{ n, x0, y0, x1, y1, s, px, py, tab }], run }. `empty` — draw every place empty (the last frame).
 * Returns the svg and, for the parts named in `apart`, their place, so that a real button can hang there.
 */
export function tree(name, t, { empty = false, apart = [], label = '', date = null } = {}) {
  const B = t.B, W = B > 12 ? 11 : 8, all = bars(t.bars, B)
  let plasticD = all.d, light = all.l, texts = '', parts = ''
  const things = [], places = {}
  for (const c of t.cells) {
    const p = part(c.n), s = c.s, gone = empty || p.out, pl = plastic(p)
    const polys = pl.solids.map((q) => move(q, s, c.px, c.py)), num = plate(c, B, String(c.n))
    plasticD += num.d; texts += num.text
    if (gone) { if (!empty) count.empty.add(c.n) } else count.drawn.add(c.n)
    const nibs = []
    for (const [k, at] of p.by) {
      const [dx, dy] = FROM[k]
      const from = dx ? [k === 'l' ? c.x0 : c.x1, c.py + at * p.size[1] * s] : [c.px + at * p.size[0] * s, k === 't' ? c.y0 : c.y1]
      const len = Math.min(...polys.map((q) => hit(q, from, [dx, dy]) ?? Infinity))
      count.bridges++
      if (!Number.isFinite(len) || len > 95 || len < 5) { problems.push(`${name}: a bridge of part ${c.n} (${k} ${at}) does not touch it (${Number.isFinite(len) ? r1(len) : 'it passes by'})`); continue }
      // Read back with another function: both ends must lie on something.
      const end = [from[0] + dx * len, from[1] + dy * len]
      if (Math.min(...polys.map((q) => edge(end, q))) > 0.5) problems.push(`${name}: a bridge of part ${c.n} ends beside it`)
      if (!all.polys.some((q) => inside(q, [from[0] - dx * 2, from[1] - dy * 2]))) problems.push(`${name}: a bridge of part ${c.n} hangs from nothing`)
      const stub = Math.min(len * 0.55, 24), L = gone || apart.includes(c.n) ? stub : len + 2
      plasticD += dx ? box(Math.min(from[0] - dx * 2, from[0] + dx * L), from[1] - W / 2, L + 2, W, 1) : box(from[0] - W / 2, Math.min(from[1] - dy * 2, from[1] + dy * L), W, L + 2, 1)
      nibs.push([dx, dy, (at * (dx ? p.size[1] : p.size[0])), (len - stub) / s, W / s])
    }
    // Nothing may touch: part against part, bar and number
    things.push({ n: c.n, polys })
    for (const q of polys) for (const [what, o] of [...all.polys.map((o) => ['a bar', o]), ['its number', num.poly]]) near(name, c.n, what, gap(q, o))
    places[c.n] = { x: c.px / t.W, y: c.py / t.H, w: (p.size[0] * s) / t.W, h: (p.size[1] * s) / t.H, nibs, face: p.face && { x: (c.px + p.face[0] * s) / t.W, y: (c.py + p.face[1] * s) / t.H, w: (p.face[2] * s) / t.W, h: (p.face[3] * s) / t.H } }
    if (gone || apart.includes(c.n)) continue
    const face = p.face ? `<path class="w" d="${box(...p.face)}"/>` : ''
    parts += `<g transform="translate(${r1(c.px)} ${r1(c.py)})${s === 1 ? '' : ` scale(${s})`}" role="img" aria-label="Part ${c.n}: ${p.name}"><path class="g" d="${pl.d}"/><path class="l" d="${pl.light}"/>${face}</g>`
  }
  for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) for (const a of things[i].polys) for (const b of things[j].polys) near(name, things[i].n, `part ${things[j].n}`, gap(a, b))
  if (date) { const q = plate({ ...t.cells[0], tab: 'bl' }, B, ...date); plasticD += q.d; texts += q.text; for (const z of things[0].polys) near(name, t.cells[0].n, 'its date', gap(z, q.poly)) }
  const a11y = label ? `role="group" aria-label="${label}"` : 'aria-hidden="true"'
  return { places, W: t.W, H: t.H, svg: `<svg class="tree" viewBox="0 0 ${t.W} ${r1(t.H)}" ${a11y} focusable="false"><path class="g" d="${plasticD}"/><path class="l" d="${light}"/><g class="n" aria-hidden="true">${texts}</g>${parts}</svg>` }
}
function near(where, n, what, g) {
  count.gaps++
  count.narrowest = Math.min(count.narrowest, g)
  if (g < 4) problems.push(`${where}: part ${n} touches ${what} (${r1(g)})`)
}

/** A tree of places in rows, packed to the width W; its bars run on to the right, into the long bar of the page. */
export function band(numbers, W, { s, B = 18, top = 28, side = 20, foot = 18 }) {
  const tab = B > 12 ? 44 : 36, need = (n) => part(n).size[0] * s + tab + side
  const rows = [[]]
  let used = B
  for (const n of numbers) {
    if (used + need(n) + B > W + 1 && rows.at(-1).length) { rows.push([]); used = B }
    rows.at(-1).push(n); used += need(n) + B
  }
  const list = [], cells = []
  let y = B / 2
  for (const row of rows) {
    const h = Math.max(...row.map((n) => part(n).size[1])) * s + top + foot, free = (W - B - row.reduce((a, n) => a + need(n) + B, 0) + B) / row.length
    if (free < 0) problems.push(`a row of the band ${numbers[0]}… is wider than ${W}`)
    list.push([B / 2, y, W + FAR, y])
    let x = B
    row.forEach((n, i) => {
      const w = need(n) + free, p = part(n)
      cells.push({ n, s, x0: x, y0: y + B / 2, x1: i === row.length - 1 ? W : x + w, y1: y + B / 2 + h, px: x + tab + free / 2, py: y + B / 2 + top })
      if (p.by.some(([k]) => k === 'r') && i === row.length - 1) cells.at(-1).x1 = W
      if (i < row.length - 1) list.push([x + w + B / 2, y, x + w + B / 2, y + h + B])
      x += w + B
    })
    y += h + B
  }
  list.push([B / 2, y, W + FAR, y], [B / 2, B / 2, B / 2, y], [W + B / 2, B / 2, W + B / 2, y])
  return { W, H: y + B / 2, B, bars: list, cells }
}

/** The first frame, for a computer (and a tablet) and for a phone. */
export const KIT = {
  desk: { W: 840, H: 920, B: 18,
    bars: [[9, 9, 840 + FAR, 9], [9, 911, 840 + FAR, 911], [9, 9, 9, 911], [509, 9, 509, 911], [809, 9, 809, 911], [9, 331, 509, 331], [9, 669, 509, 669], [187, 669, 187, 911], [509, 285, 840 + FAR, 285], [509, 523, 809, 523], [509, 715, 840 + FAR, 715]],
    cells: [
      { n: 3, s: 1, x0: 18, y0: 18, x1: 500, y1: 322, px: 44, py: 44, tab: 'br' }, { n: 4, s: 1, x0: 518, y0: 18, x1: 800, y1: 276, px: 570, py: 46 },
      { n: 8, s: 1, x0: 18, y0: 340, x1: 500, y1: 660, px: 92, py: 374 }, { n: 2, s: 1, x0: 518, y0: 294, x1: 800, y1: 514, px: 571, py: 322 },
      { n: 1, s: 1, x0: 518, y0: 532, x1: 800, y1: 706, px: 546, py: 562 }, { n: 7, s: 1, x0: 18, y0: 678, x1: 178, y1: 902, px: 50, py: 712 },
      { n: 6, s: 1, x0: 196, y0: 678, x1: 500, y1: 902, px: 226, py: 722 }, { n: 5, s: 1, x0: 518, y0: 724, x1: 800, y1: 902, px: 544, py: 776 },
    ] },
  phone: { W: 390, H: 700, B: 10,
    bars: [[5, 5, 390 + FAR, 5], [5, 251, 390 + FAR, 251], [5, 505, 390 + FAR, 505], [5, 695, 390 + FAR, 695], [5, 5, 5, 695], [385, 5, 385, 695], [167, 505, 167, 695]],
    cells: [
      { n: 3, s: 0.8, x0: 10, y0: 10, x1: 380, y1: 246, px: 23, py: 28, tab: 'br' }, { n: 8, s: 0.8, x0: 10, y0: 256, x1: 380, y1: 500, px: 62, py: 283.2 },
      { n: 4, s: 0.62, x0: 10, y0: 510, x1: 162, y1: 690, px: 38, py: 534, tab: 'bl' }, { n: 1, s: 0.74, x0: 172, y0: 510, x1: 380, y1: 690, px: 193, py: 552 },
    ] },
}
/** How «Yes» lies after it has come off, in parts of its own size; the check that it lies free. */
export const DROP = { dx: 0.045, dy: 0.86, turn: -5 }
export function lies(t) {
  const c = t.cells.find((x) => x.n === 8), p = part(8), w = p.size[0] * c.s, h = p.size[1] * c.s, a = (DROP.turn * Math.PI) / 180
  const cx = c.px + w / 2 + DROP.dx * w, cy = c.py + h / 2 + DROP.dy * h
  const poly = plastic(p).solids[0].map(([x, y]) => [x * c.s - w / 2, y * c.s - h / 2]).map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)])
  for (const b of bars(t.bars, t.B).polys) near('the button that came off', 8, 'a bar', gap(poly, b))
  return { free: r1(DROP.dy * h) }
}

/** Something put together from parts that are out. `use` = [n, x, y, turn]; `side` — a number that stands beside its part, in dark. */
export const used = []
export function thing({ W, H, use, side = [], name, cls = '', lie = false, extra = '' }) {
  let g = ''
  for (const [n, x, y, turn = 0] of use) {
    const p = part(n), pl = plastic(p)
    used.push(n)
    const [w, h] = p.size, t = `translate(${r1(x)} ${r1(y)})${turn ? ` rotate(${turn} ${r1(w / 2)} ${r1(h / 2)})` : ''}`
    const ink = p.ink ? `<text x="${p.ink[0]}" y="${p.ink[1]}" font-size="${p.word ? 23 : 19}">${n}</text>` : ''
    const word = p.word ? `<text class="word" x="${p.at[0]}" y="${p.at[1]}" font-size="26">${p.word}</text>` : ''
    if (lie) g += `<path class="s" transform="translate(6 8) ${t}" d="${pl.d}"/>`
    g += `<g transform="${t}"><path class="h" d="${pl.d}"/><path class="${p.waits ? 'y' : 'g'}" d="${pl.d}"/><path class="${p.waits ? 'ly' : 'l'}" d="${pl.light}"/>${ink}${word}${n === 24 ? '<text class="pay" x="52" y="32" font-size="23">Pay</text>' : ''}</g>`
  }
  for (const [n, x, y] of side) g += `<text class="d" x="${x}" y="${y}" font-size="19">${n}</text>`
  return `<svg class="thing ${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${name}">${g}${extra}</svg>`
}
/** A number stands once; a part that is used has an empty place in the frame, and an empty place has its part. */
export function audit() {
  for (const n of used) { if (!count.empty.has(n)) problems.push(`part ${n} is used, and the frame has no empty place for it`); if (used.filter((x) => x === n).length > 1 && part(n).tree !== 'night') problems.push(`part ${n} is used twice`) }
  for (const p of PARTS) { if (p.out && !used.includes(p.n)) problems.push(`the place ${p.n} is empty, and its part is nowhere`); if (!p.out && !count.drawn.has(p.n)) problems.push(`part ${p.n} is not in the frame`) }
}
