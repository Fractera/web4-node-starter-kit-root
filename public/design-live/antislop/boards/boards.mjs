// Draws every board of list.mjs from straight lines and arcs, and refuses a wrong one. An outline is made once and kept in OUTLINES; the hole, its
// upper edge and the piece are three uses of that one outline, so a piece cannot differ from its hole.
import { BOARDS, EDGE } from './list.mjs'

export const problems = [], OUTLINES = new Map(), POINTS = {}
const say = (t) => problems.push(t), n = (v) => +v.toFixed(2)
const L = (x, y) => ({ x, y }), A = (r, sweep, x, y) => ({ r, sweep, x, y })

// ---- the family: twelve kinds; the first point, then lines (L) and arcs (A, never more than half a circle) back to it
const KINDS = {
  half: (w, h) => (Math.abs(h - w / 2) > 1.01 && say(`half: ${w} × ${h} is not half a disc`), [L(0, h), A(w / 2, 1, w, h), L(0, h)]),
  bar: (w, h) => [L(0, 0), L(w - h / 2, 0), A(h / 2, 1, w - h / 2, h), L(0, h), L(0, 0)],
  stair: (w, h) => [L(0, h), L(0, h * 0.62), L(w * 0.3, h * 0.62), L(w * 0.3, h * 0.3), L(w * 0.6, h * 0.3), L(w * 0.6, 0), L(w, 0), L(w, h), L(0, h)],
  cross: (w, h) => [L(w * 0.24, 0), L(w * 0.66, 0), L(w * 0.66, h * 0.27), L(w, h * 0.27), L(w, h * 0.72), L(w * 0.66, h * 0.72), L(w * 0.66, h), L(w * 0.24, h), L(w * 0.24, h * 0.72), L(0, h * 0.72), L(0, h * 0.27), L(w * 0.24, h * 0.27), L(w * 0.24, 0)],
  drop: (w, h) => { // a tip, two tangents of a circle, and the circle cut flat
    const r = w / 2, cy = h - 0.72 * r, k = r / cy, tx = r * Math.sqrt(1 - k * k), ty = cy - r * k, fx = r * Math.sqrt(1 - 0.72 ** 2)
    return [L(r, 0), L(r + tx, ty), A(r, 1, r + fx, h), L(r - fx, h), A(r, 1, r - tx, ty), L(r, 0)]
  },
  bridge: (w, h) => { const r = Math.min(w * 0.27, h * 0.46), c = w / 2; return [L(0, 0), L(w, 0), L(w, h), L(c + r, h), A(r, 0, c - r, h), L(0, h), L(0, 0)] },
  wedge: (w, h) => [L(0, h * 0.38), L(w, 0), L(w, h), L(0, h), L(0, h * 0.38)],
  sail: (w, h) => { const r = Math.min(h, w * 0.86); return [L(0, 0), L(w - r, 0), A(r, 1, w, r), ...(h - r > 0.5 ? [L(w, h)] : []), L(0, h), L(0, 0)] },
  tab: (w, h) => { const r = Math.min(w, h) * 0.62; return [L(0, 0), L(w - r, 0), A(r, 1, w, r), L(w, h), L(0, h), L(0, 0)] },
  notch: (w, h) => { const r = Math.min(w * 0.22, h * 0.28), c = w * 0.62; return [L(0, 0), L(c - r, 0), A(r, 0, c + r, 0), L(w, 0), L(w, h), L(0, h), L(0, 0)] },
  leaf: (w, h) => { const r = Math.min(w, h) * 0.46; return [L(0, 0), L(w - r, 0), A(r, 1, w, r), L(w, h), L(r, h), A(r, 1, 0, h - r), L(0, 0)] },
}
// where a word stands in a kind, as parts of its box
const SEAT = { half: [0.5, 0.66], bar: [0.45, 0.52], stair: [0.6, 0.78], cross: [0.46, 0.5], drop: [0.5, 0.66], bridge: [0.5, 0.28], wedge: [0.52, 0.66], sail: [0.42, 0.62], tab: [0.48, 0.6], notch: [0.48, 0.68], leaf: [0.5, 0.52] }

// the circle through two points: its middle, and points along the arc
function along(a, b) {
  if (!b.r) return Array.from({ length: 25 }, (_, i) => [a.x + ((b.x - a.x) * i) / 24, a.y + ((b.y - a.y) * i) / 24])
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, b.r * b.r - (d * d) / 4)), s = b.sweep ? -1 : 1
  const cx = (a.x + b.x) / 2 + (s * h * dy) / d, cy = (a.y + b.y) / 2 - (s * h * dx) / d, t0 = Math.atan2(a.y - cy, a.x - cx)
  let t = Math.atan2(b.y - cy, b.x - cx) - t0
  if (b.sweep && t < 0) t += 2 * Math.PI
  if (!b.sweep && t > 0) t -= 2 * Math.PI
  return Array.from({ length: 49 }, (_, i) => [cx + b.r * Math.cos(t0 + (t * i) / 48), cy + b.r * Math.sin(t0 + (t * i) / 48)])
}
export function outline(kind, w, h, who = kind) {
  const s = KINDS[kind](w, h), end = s[s.length - 1]
  if (Math.hypot(end.x - s[0].x, end.y - s[0].y) > 0.01) say(`${who}: the ends of its outline do not meet`)
  const pts = []
  s.slice(1).forEach((b, i) => {
    const a = s[i], d = Math.hypot(b.x - a.x, b.y - a.y)
    if (!Number.isFinite(b.x + b.y)) say(`${who}: a point that is no number`)
    if (d < 0.5) say(`${who}: a side without a length`)
    if (b.r && d > 2 * b.r + 0.02) say(`${who}: an arc that does not reach its end`)
    pts.push(...along(a, b))
  })
  for (const [x, y] of pts) if (x < -0.6 || y < -0.6 || x > w + 0.6 || y > h + 0.6) { say(`${who}: the outline leaves its box`); break }
  return { d: `M${n(s[0].x)} ${n(s[0].y)}` + s.slice(1, -1).map((q) => (q.r ? `A${n(q.r)} ${n(q.r)} 0 0 ${q.sweep} ${n(q.x)} ${n(q.y)}` : `L${n(q.x)} ${n(q.y)}`)).join('') + 'Z', pts }
}
const shape = (k, w, h, who) => { const { d, pts } = outline(k, w, h, who); let id = [...OUTLINES].find(([, v]) => v === d)?.[0]; if (!id) { OUTLINES.set((id = `o${OUTLINES.size + 1}`), d); POINTS[id] = pts.map(([x, y]) => [n(x), n(y)]) } return { id, pts } }

// how many px a unit has where this picture is smallest
const LEAST = { d: 700 / 1440, m: 320 / 390 }
export const boards = {}, count = { boards: 0, holes: 0, seated: 0, waiting: 0, out: 0, empty: 0 }, shifts = {}
const plateD = ([x, y, w, h]) => { const r = Math.min(26, h / 6); return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z` }

function draw(id, v, b) {
  const who = (q) => `${id} (${v}) ${q.id}`, on = b.plates ?? (b.strip ? [[-999, -999, 9999, 9999]] : []), out = [], up = [], px = b.px ?? LEAST[v]
  const seen = b.pieces.map((q) => {
    const [x, y, w, h] = q.at, s = shape(q.kind, w, h, who(q)), pts = s.pts.map(([a, c]) => [a + x, c + y])
    const plate = on.findIndex(([X, Y, W, H]) => x >= X && y >= Y && x + w <= X + W && y + h <= Y + H)
    return { ...q, x, y, w, h, s, pts, plate }
  })
  const words = (b.words ?? []).map((q) => ({ ...q, on: 'plate' }))
  for (const q of seen) {
    if (!['in', 'up', 'none', 'out'].includes(q.state)) say(`${who(q)}: a state that does not exist`)
    if (q.state === 'out') { if (q.plate >= 0) say(`${who(q)}: it lies on the board and has no hole`); if (!q.why) say(`${who(q)}: a piece without a hole, and nothing says why`) }
    else if (q.plate < 0) say(`${who(q)}: a hole outside its board`)
    if (q.state === 'none' && !q.told) say(`${who(q)}: a hole without a piece, and nothing is told about it`)
    if (q.state === 'up' && q.kind === 'cross') say(`${who(q)}: a red cross is a protected emblem`)
    if (q.state === 'up' && !(q.up > 0)) say(`${who(q)}: it waits and is not lifted`)
    if (q.state !== 'up' && q.up && q.state !== 'none' && q.id !== 'step') say(`${who(q)}: lifted and does not wait`)
    if (q.state !== 'out' && q.plate >= 0 && !b.strip) { const [X, Y, W, H] = on[q.plate], near = Math.min(...q.pts.map(([a, c]) => Math.min(a - X, c - Y, X + W - a, Y + H - c))) * px; if (near < EDGE) say(`${who(q)}: ${near.toFixed(1)} px to the edge of its board`) }
    if (q.x < 8 || q.x + q.w > b.W - (q.state === 'out' ? 0 : 8)) if (!/thrown/.test(id)) say(`${who(q)}: a hole cut by the window`)
    if (q.state === 'up' && q.y - q.up < 0) say(`${who(q)}: the lifted piece leaves the picture`)
  }
  for (let i = 0; i < seen.length; i++) for (let j = i + 1; j < seen.length; j++) {
    const a = seen[i], c = seen[j]
    if (a.state === 'out' || c.state === 'out') continue
    if (a.plate === c.plate && a.kind === c.kind) say(`${id} (${v}): ${a.id} and ${c.id} have one shape`)
    // boxes that stand apart need no counting point by point
    const gap = (dy) => Math.hypot(Math.max(a.x - c.x - c.w, c.x - a.x - a.w, 0), Math.max(a.y + dy - c.y - c.h, c.y - a.y - dy - a.h, 0))
    let far = Infinity
    if (gap(0) * px < EDGE) for (const [x, y] of a.pts) for (const [X, Y] of c.pts) far = Math.min(far, Math.hypot(x - X, y - Y))
    if (far * px < EDGE) say(`${id} (${v}): ${(far * px).toFixed(1)} px between ${a.id} and ${c.id}`)
    // a lifted piece must not lie on another hole
    for (const [q, z] of [[a, c], [c, a]]) if (q.state === 'up' && gap((c.state === 'up' ? c.up : 0) - (a.state === 'up' ? a.up : 0)) < 4) { let f = Infinity; for (const [x, y] of q.pts) for (const [X, Y] of z.pts) f = Math.min(f, Math.hypot(x - X, y - q.up - (z.state === 'up' ? Y - z.up : Y))); if (f < 4) say(`${id} (${v}): the lifted ${q.id} touches ${z.id}`) }
  }
  for (const [i, pl] of (b.plates ?? []).entries()) out.push(`<path class="plate" d="${plateD(pl)}"/>`)
  for (const [x, y, X, Y] of b.rules ?? []) out.push(`<path class="rule" d="M${x} ${y}L${X} ${Y}"/>`)
  for (const q of seen) {
    const at = (dx, dy) => `x="${n(q.x + dx)}" y="${n(q.y + dy)}"`, use = (cls, dy = 0) => `<use href="#${q.s.id}" class="${cls}" ${at(0, dy)}/>`, edge = n(Math.min(q.h, q.w) * 0.05 + 3)
    if (v === 'd' || !BOARDS[id].d) count[{ in: 'seated', up: 'waiting', none: 'empty', out: 'out' }[q.state]]++
    if (q.state === 'out') { out.push(use('piece out')); continue }
    if (v === 'd' || !BOARDS[id].d) count.holes++
    // the hole: the outline as the hard upper edge, the same outline a little lower as its floor, cut by itself
    if (q.state !== 'in') out.push(`<g clip-path="url(#c-${q.s.id})" class="hole-at" transform="translate(${n(q.x)} ${n(q.y)})"><use href="#${q.s.id}" class="hole"/><use href="#${q.s.id}" class="floor" y="${edge}"/></g>`)
    if (q.state === 'in') out.push(use('piece in'))
    if (q.state === 'up' && !q.button) up.push(use('piece up', -q.up))
  }
  if (v === 'd' || !BOARDS[id].d) count.boards += (b.plates ?? [0]).length
  for (const q of seen) if (q.t) { const [a, c] = SEAT[q.kind]; words.push({ t: q.t, id: q.id, x: q.x + q.w * a, y: q.y + q.h * c - (q.state === 'up' ? q.up : 0), s: q.s0 ?? q.s, on: q.state }) }
  return { svg: `<svg class="${v}" viewBox="0 0 ${b.W} ${b.H}" aria-hidden="true" focusable="false">${out.join('')}${up.join('')}</svg>`, words, seen, b }
}
// `s` is the word size in the list and the outline in the drawing: keep the size apart
for (const b of Object.values(BOARDS)) for (const v of ['d', 'm']) for (const q of b[v]?.pieces ?? []) q.s0 = q.s
for (const [id, b] of Object.entries(BOARDS)) boards[id] = Object.fromEntries(['d', 'm'].filter((v) => b[v]).map((v) => [v, draw(id, v, b[v])]))

// one word, two places: the picture of the computer and the picture of the phone
export function wordsOf(id) {
  const { d, m } = boards[id], a = d ?? m
  return a.words.map((q, i) => { const k = m && d ? m.words.find((z) => z.t === q.t) : null; if (m && d && !k) say(`${id}: «${q.t}» is missing on a phone`); const g = k ?? q; return `<span class="w on-${q.on}" style="--x:${n(q.x)};--y:${n(q.y)};--s:${q.s};--mx:${n(g.x)};--my:${n(g.y)};--ms:${g.s}">${q.t}</span>` }).join('')
}
// a longer text inside a piece
export function place(id, pid) {
  const one = (v) => { const q = (boards[id][v] ?? boards[id].d ?? boards[id].m).seen.find((z) => z.id === pid), [x, y, w] = q.box; return [n(q.x + x), n(q.y + y - (q.state === 'up' ? q.up : 0)), w] }
  const [x, y, w] = one('d'), [mx, my, mw] = one('m')
  return `style="--x:${x};--y:${y};--w:${w};--mx:${mx};--my:${my};--mw:${mw}"`
}
export const defs = () => `<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${[...OUTLINES].map(([id, d]) => `<path id="${id}" d="${d}"/><clipPath id="c-${id}"><use href="#${id}"/></clipPath>`).join('')}</defs></svg>`
// the piece that is a button: its place, and how far it goes to another hole of the same board
export function button(id) {
  const css = {}
  for (const v of ['d', 'm']) {
    const { seen, b } = boards[id][v], q = seen.find((z) => z.button), others = seen.filter((z) => z !== q)
    css[v] = { x: n(q.x), y: n(q.y), w: n(q.w), h: n(q.h), up: q.up, o: q.s.id, // it lies over the other hole, but neither on the request above nor on the buttons below
      tries: b.free ? others.map((z) => [n(z.x + z.w / 2 - q.x - q.w / 2), n(Math.max(b.free[0], Math.min(z.y + z.h / 2 - q.h / 2, b.free[1] - q.h)) - q.y)]) : [] }
  }
  const k = (v) => css[v].w / css[v].h
  if (Math.abs(k('d') - k('m')) > 0.01) say(`${id}: the button has two shapes`)
  return css
}
