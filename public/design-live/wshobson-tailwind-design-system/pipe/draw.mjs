// Lays the pieces of list.mjs one after another, measures them and draws them. Every colour is a class; the values live in tokens.css.
import { readFileSync } from 'node:fs'
import { LIST, V } from './list.mjs'

const W = JSON.parse(readFileSync(new URL('./widths.json', import.meta.url), 'utf8'))
export const problems = []
export const count = { valves: {}, shut: {}, pieces: {}, joints: 0, smallest: 99 }
const DIR = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1] }
const n2 = (v) => +v.toFixed(2)
export const wide = (s, size, big) => [...s].reduce((sum, c) => sum + (W[big ? 'big' : 'text'][c] ?? 0.7), 0) * size
const meets = (a, b) => Math.abs(a - b) < 0.01
// Between words and a thing at least 28 px at the smallest window of each plan; a name written beside its own
// thing may stand close to it, and 10 px from the thing of its neighbour
const AIR = 28, NAME = 10, LEAST = { d: 1089, t: 700, p: 320 }
const cross = (a, b, gap = 0) => a[0] - gap < b[0] + b[2] && b[0] - gap < a[0] + a[2] && a[1] - gap < b[1] + b[3] && b[1] - gap < a[1] + a[3]

// ---- the things at the ends, in a box of 100 × 100. m: the ready colour, or paper while the yes is missing. port: where the pipe comes in
const THINGS = {
  clock: (m) => `<circle cx="50" cy="50" r="48" class="${m} l"/><path class="s8" d="M50 20V50L74 64"/>`,
  list: (m) => `<rect x="2" y="2" width="96" height="96" rx="9" class="q l"/>${[18, 41, 64].map((y, i) => `<rect x="15" y="${y}" width="17" height="17" rx="3" class="${i < 2 ? m : 'q'} l"/><path class="s8" d="M44 ${y + 8.5}H${[84, 74, 80][i]}"/>`).join('')}`,
  shop: () => `<rect x="2" y="2" width="96" height="96" rx="6" class="q l"/><path class="i" d="M2 8a6 6 0 0 1 6-6H92a6 6 0 0 1 6 6V20H2Z"/><path class="n l" d="M16 34H84L90 52H10Z"/><path class="l0" d="M18 52V98M82 52V98M40 98V66H60V98"/>`,
  book: (m) => `<path class="q l" d="M50 16C38 6 18 5 2 9V88C18 84 38 85 50 95C62 85 82 84 98 88V9C82 5 62 6 50 16Z"/><path class="l0" d="M50 16V95"/><path class="${m} l" d="M64 7V48L74 40L84 47V6"/><path class="s8" d="M14 32H36M14 48H36M14 64H30"/>`,
  basket: () => `<path class="l0" d="M26 42L42 8M74 42L58 8"/><path class="n l" d="M20 42V20H42V42M56 42V28H80V42"/><path class="q l" d="M2 42H98L86 97H14Z"/><path class="l0" d="M34 56L38 84M50 56V84M66 56L62 84"/>`,
  posts: () => `<rect x="2" y="2" width="96" height="96" rx="6" class="q l"/><path class="s8" d="M16 20H84M16 36H64"/><path class="n l" d="M18 84V66H34V84ZM42 84V54H58V84ZM66 84V60H82V84Z"/>`,
  leaf: (m) => `<rect x="2" y="2" width="96" height="96" rx="9" class="q l"/><path class="${m}" d="M4 11a7 7 0 0 1 7-7H89a7 7 0 0 1 7 7V32H4Z"/><text x="50" y="25" class="lb big w" font-size="20" text-anchor="middle">June</text><text x="50" y="83" class="lb big" font-size="56" text-anchor="middle">14</text>`,
  laptop: (m) => `<rect x="10" y="4" width="88" height="74" rx="7" class="q l"/><path class="${m} l" d="M30 24H50L56 32H78V60H30Z"/><path class="i" d="M0 84H100V90a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"/>`,
  dot: (m) => `<circle cx="50" cy="50" r="50" class="${m}"/>`,
  sheet: (m) => `<path class="q l" d="M2 2H72L98 28V98H2Z"/><path class="${m} l" d="M72 2V28H98Z"/><path class="s8" d="M18 30H52M18 50H80M18 70H66"/>`,
  coin: () => `<circle cx="50" cy="50" r="48" class="q l"/><circle cx="50" cy="50" r="32" class="n l"/><path class="s8" d="M50 38V62"/>`,
  bubble: () => `<path class="q l" d="M12 3H89a9 9 0 0 1 9 9V66a9 9 0 0 1-9 9H46L24 96V75H12a9 9 0 0 1-9-9V12a9 9 0 0 1 9-9Z"/><path class="s8" d="M22 28H78M22 50H60"/>`,
  letter: () => `<rect x="2" y="2" width="96" height="96" rx="6" class="q l"/><path class="n l" d="M4 5L50 56L96 5Z"/>`,
}
const kind = (id) => id.replace(/\d$/, '')

function trace(lay, name, band, pipe, done) {
  const at = `${lay} ${name}.${pipe.id}`
  const bad = (t) => problems.push(`${at}: ${t}`)
  let [x, y] = pipe.at, dir = pipe.dir, w = pipe.w, state = pipe.from ?? 'full', tone = 'day', shut = state === 'empty', tee = false
  const segs = [], boxes = [], valves = [], joints = [], marks = []
  if (pipe.on && pipe.on !== 'run') {
    const p = done.find((q) => q.id === pipe.on)
    if (!p || !p.boxes.some((b) => !b.valve && cross(b, [x, y, 0, 0], 0.01) && (b[2] > b[3] ? meets(b[1] + b[3] / 2, y) : meets(b[0] + b[2] / 2, x) || b.bend))) bad(`does not start on the centre of «${pipe.on}»`)
    else if (p.boxes.find((b) => cross(b, [x, y, 0, 0], 0.01)).state !== state) bad(`its colour is not that of «${pipe.on}»`)
  } else if (pipe.on === 'run') { const [rx] = LIST[lay].runs[band.on]; if (!meets(rx, x)) bad('does not start on the straight length') }
  else if (band.in && !(meets(x, band.in[0]) && meets(w, band.in[1]) && y === 0)) bad('does not take over the pipe above')
  let cur = null
  const line = () => { if (!cur) segs.push(cur = { w, state, tone, d: `M${n2(x)} ${n2(y)}` }); return cur }
  const box = (x1, y1, x2, y2, ww, extra = {}) => {
    const h = ww / 2, b = x1 === x2 ? [x1 - h, Math.min(y1, y2), ww, Math.abs(y2 - y1)] : [Math.min(x1, x2), y1 - h, Math.abs(x2 - x1), ww]
    boxes.push(Object.assign(b, { state, ...extra }))
  }
  let ended = null, pieces = 0
  for (const [what, a, b, c, e] of pipe.does) {
    if (ended) bad(`a piece after its end`)
    const [dx, dy] = DIR[dir]
    pieces++
    if (what === 'go') {
      if (!(a > 0)) bad(`a straight of ${a}`)
      const nx = x + dx * a, ny = y + dy * a
      line().d += `L${n2(nx)} ${n2(ny)}`; box(x, y, nx, ny, w); x = nx; y = ny
    } else if (what === 'bend') {
      const [ex, ey] = DIR[a]
      if (dx * ex + dy * ey) bad('a bend that does not turn')
      if (b < w / 2) bad(`a bend of ${b} is too tight for ${w}`)
      const nx = x + (dx + ex) * b, ny = y + (dy + ey) * b, cx = x + ex * b, cy = y + ey * b
      line().d += `A${b} ${b} 0 0 ${dx * ey - dy * ex > 0 ? 1 : 0} ${n2(nx)} ${n2(ny)}`
      for (let i = 0; i < 8; i++) { const t = ((i + 0.5) / 8) * Math.PI / 2, px = cx - ex * b * Math.cos(t) + dx * b * Math.sin(t), py = cy - ey * b * Math.cos(t) + dy * b * Math.sin(t), q = w / 2; boxes.push(Object.assign([px - q, py - q, w, w], { state, bend: true })) }
      x = nx; y = ny; dir = a
    } else if (what === 'taper') {
      const nx = x + dx * a, ny = y + dy * a, h = w / 2, k = b / 2, o = 0.6
      const P = (px, py, s) => `${n2(px + dy * s)} ${n2(py + dx * s)}`
      segs.push({ state, tone, poly: `M${P(x - dx * o, y - dy * o, h)}L${P(x, y, h)}L${P(nx, ny, k)}L${P(nx + dx * o, ny + dy * o, k)}L${P(nx + dx * o, ny + dy * o, -k)}L${P(nx, ny, -k)}L${P(x, y, -h)}L${P(x - dx * o, y - dy * o, -h)}Z` })
      box(x, y, nx, ny, Math.max(w, b)); x = nx; y = ny; w = b; cur = null
      if (state === 'empty') bad('an empty taper has no drawing')
    } else if (what === 'joint') { joints.push([x, y, dir, Math.max(w, a)]); w = a; cur = null
    } else if (what === 'tone') { tone = a; cur = null; marks.push([x, y])
    } else if (what === 'valve') {
      if (a < w * 0.55) bad('a valve smaller than its pipe')
      if (b === 'shut') shut = true
      if (shut && c === 'full') bad('full behind a shut valve')
      if (b === 'open' && !shut && c !== 'full') bad('empty behind an open valve')
      valves.push({ x, y, r: a, open: b === 'open', dir, hand: e === 'hand' }); boxes.push(Object.assign([x - a, y - a, 2 * a, 2 * a], { state, valve: true }))
      if (c !== state) cur = null
      state = c
    } else if (what === 'end') {
      ended = a
      // the pipe goes a little way under the thing, so that no hair of light stands between them
      if (a === 'thing') line().d += `L${n2(x + dx * w * 0.35)} ${n2(y + dy * w * 0.35)}`
      if (a === 'out' && !(band.out && meets(x, band.out[0]) && meets(y, band.H) && meets(w, band.out[1]))) bad(`ends at ${n2(x)},${n2(y)} width ${w}, the next length begins at ${band.out},${band.H}`)
      if (a === 'edge' && !(meets(x, 0) || meets(x, V[lay]))) bad(`does not reach the edge of the window (${n2(x)})`)
      if (a === 'tee') { tee = true; if (!band.pipes.some((p) => p.on === pipe.id && meets(p.at[0], x) && meets(p.at[1], y))) bad('a tee that leads nowhere') }
      if (a === 'mouth' && !(band.press && meets(band.press[1] + band.press[3] / 2, y) && Math.min(Math.abs(band.press[0] - x), Math.abs(x - band.press[0] - band.press[2])) < 20)) bad('nothing comes out of the open end')
      if (a === 'thing') {
        const t = band.things.find((q) => q[0] === b)
        if (!t) bad(`no thing «${b}»`)
        else {
          const [, tx, ty, tw, th, ts] = t, port = { right: [tx, ty + th / 2], left: [tx + tw, ty + th / 2], down: [tx + tw / 2, ty], up: [tx + tw / 2, ty + th] }[dir]
          if (!meets(port[0], x) || (dir === 'left' || dir === 'right' ? !meets(port[1], y) : Math.abs(port[0] - x) > 0.01)) bad(`ends at ${n2(x)},${n2(y)}, «${b}» begins at ${port}`)
          if (!meets(port[1], y)) bad(`misses «${b}» in height`)
          if (ts !== state) bad(`«${b}» is ${ts}, its pipe is ${state}`)
        }
      }
    } else bad(`no such piece: ${what}`)
  }
  if (!ended) bad('has no end')
  return { id: pipe.id, on: pipe.on, segs, boxes, valves, joints, marks, pieces, ended, end: [x, y, w, dir], tee }
}

const bar = (v) => { const L = v.r * (v.open ? 1.9 : 1.16), T = v.r * 0.3, across = v.dir === 'left' || v.dir === 'right' ? v.open : !v.open; return across ? [v.x - L / 2, v.y - T / 2, L, T] : [v.x - T / 2, v.y - L / 2, T, L] }

export function measure(lay, name) {
  const band = LIST[lay].bands[name], done = []
  for (const p of band.pipes) done.push(trace(lay, name, band, p, done))
  const bad = (t) => problems.push(`${lay} ${name}: ${t}`)
  const all = done.flatMap((p) => p.boxes.map((b) => [p.id, b]))
  const labels = (band.labels ?? []).map(([s, x, y, z, a, big]) => { const w = wide(s, z, big); if (z * (V[lay] === 1440 ? 1089 : V[lay] === 600 ? 700 : 320) / V[lay] < 13) bad(`«${s}» is under 13 px`); count.smallest = Math.min(count.smallest, z * ({ d: 1089, t: 700, p: 320 })[lay] / V[lay]); return [s, [a === 'end' ? x - w : x, y - z * 0.76, w, z * (/[gpqy]/.test(s) ? 1 : 0.8)]] })
  const words = [...labels, ...(band.zones ?? []).map(([s, ...b]) => [s, b])]
  for (const [s, b] of words) {
    if (b[0] < (lay === 'd' ? 40 : 17) || b[0] + b[2] > V[lay] - 17) bad(`«${s}» comes too near the edge`)
    for (const [id, q] of all) if (cross(b, q, 5)) bad(`the pipe «${id}» crosses the words «${s}»`)
    const owner = (band.labels ?? []).find((l) => l[0] === s)?.[6], least = owner ? NAME : AIR, air = (least * V[lay]) / LEAST[lay]
    for (const t of band.things ?? []) if (cross(b, t.slice(1, 5), t[0] === owner ? 4 : air)) bad(`«${t[0]}» stands nearer than ${t[0] === owner ? 'its name allows' : `${least} px`} to the words «${s}»`)
    for (const [o, c] of words) if (o !== s && cross(b, c)) bad(`«${s}» runs into «${o}»`)
  }
  for (const t of band.things ?? []) {
    if (!done.some((p) => p.ended === 'thing' && band.pipes.find((q) => q.id === p.id).does.at(-1)[2] === t[0])) bad(`«${t[0]}» has no pipe`)
    for (const [id, q] of all) { const own = band.pipes.find((p) => p.id === id).does.at(-1)[2] === t[0]; if (!own && cross(q, t.slice(1, 5), 4)) bad(`the pipe «${id}» crosses «${t[0]}»`) }
  }
  // two pipes may touch only where one leaves the other
  for (const p of done) for (const q of done) if (p.id < q.id) for (const a of p.boxes) for (const b of q.boxes) if (cross(a, b, 3)) {
    const root = (c, o) => c.on === o.id && band.pipes.find((z) => z.id === c.id).at
    const at = root(p, q) || root(q, p) || (p.on === q.on && p.on && band.pipes.find((z) => z.id === p.id).at)
    const reach = Math.max(...p.boxes.map((z) => Math.min(z[2], z[3])), ...q.boxes.map((z) => Math.min(z[2], z[3])))
    if (!at || !(cross(a, [at[0], at[1], 0, 0], reach) && cross(b, [at[0], at[1], 0, 0], reach))) bad(`«${p.id}» and «${q.id}» cross`)
  }
  return { band, done, labels }
}

export function draw(lay, name, head) {
  const { band, done } = measure(lay, name), v = V[lay], out = [], L = v === 1440 ? 5 : v === 600 ? 4 : 3.5
  const seg = (s, c, thin = 0) => (s.poly ? `<path class="${c}f" d="${s.poly}"/>` : `<path class="${c}" d="${s.d}" stroke-width="${n2(s.w - thin)}"/>`)
  const segs = done.flatMap((p) => p.segs), empty = segs.filter((s) => s.state === 'empty'), full = segs.filter((s) => s.state === 'full')
  if (band.walls) out.push(`<path class="q wall" stroke-width="${L}" d="M${band.walls.map((q) => q.join(' ')).join('L')}Z"/>`)
  out.push(...empty.map((s) => seg(s, 'pl')), ...empty.map((s) => seg(s, 'pe', 2 * L)))
  const hand = done.flatMap((p) => p.valves).find((q) => q.hand)
  if (hand) out.push(seg(empty[0], 'pf fill').replace('<path', '<path pathLength="1"'))
  out.push(...full.map((s) => seg(s, s.tone === 'night' ? 'pn' : 'pf')))
  for (const p of done) {
    for (const [x, y, dir, w] of p.joints) { const h = w + (v === 1440 ? 30 : 12), t = v === 1440 ? 16 : 8; out.push(dir === 'down' ? `<rect class="i" x="${x - h / 2}" y="${y - t / 2}" width="${h}" height="${t}"/>` : `<rect class="i" x="${x - t / 2}" y="${y - h / 2}" width="${t}" height="${h}"/>`) }
    if (p.ended === 'mouth') { const [x, y, w] = p.end, h = w + (v === 1440 ? 40 : 16), t = v === 1440 ? 16 : 8; out.push(`<rect class="i" x="${x - t / 2}" y="${y - h / 2}" width="${t}" height="${h}"/>`) }
    for (const q of p.valves) if (!q.hand) { const [bx, by, bw, bh] = bar(q).map(n2), k = n2(q.r * 0.16); out.push(`<circle class="${q.open ? 'vo' : 'vs'}" cx="${n2(q.x)}" cy="${n2(q.y)}" r="${n2(q.r - k / 2)}" stroke-width="${k}"/><rect class="vb" x="${bx}" y="${by}" width="${bw}" height="${bh}"/>`) }
  }
  for (const [id, x, y, w, h, s] of band.things ?? []) out.push(`<svg x="${x}" y="${n2(y)}" width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" class="th${s === 'full' ? '' : ' nil'}">${THINGS[kind(id)](s === 'full' ? 'm' : 'q')}</svg>`)
  for (const [s, x, y, z, a, big] of band.labels ?? []) out.push(`<text class="lb${big ? ' big' : ''}" x="${n2(x)}" y="${y}" font-size="${z}"${a === 'end' ? ' text-anchor="end"' : ''}>${s}</text>`)
  count.valves[lay] = (count.valves[lay] ?? 0) + done.flatMap((p) => p.valves).length
  count.shut[lay] = (count.shut[lay] ?? 0) + done.flatMap((p) => p.valves).filter((q) => !q.open).length
  count.pieces[lay] = (count.pieces[lay] ?? 0) + done.reduce((s, p) => s + p.pieces, 0)
  return `<svg class="band ${lay}" viewBox="0 0 ${v} ${band.H}" role="img" aria-label="Fractera | ${head}">${out.join('')}</svg>`
}

// a straight length that passes beside the words, as tall as they are
export const run = (lay, id) => { const [x, w] = LIST[lay].runs[id]; return `<svg class="run ${lay}" viewBox="0 0 ${V[lay]} 1" preserveAspectRatio="none" aria-hidden="true"><rect class="m" x="${x - w / 2}" y="0" width="${w}" height="1"/></svg>` }

// every length begins where the one before it ended
export function chain(lay) {
  const { runs, bands, chain: c } = LIST[lay]
  let last = null
  for (const step of c) {
    const [k, id] = step.split(' ')
    const from = id ? runs[id] : bands[k]?.in, to = id ? runs[id] : bands[k]?.out
    if (id ? !from : !bands[k]) { problems.push(`${lay}: no «${step}» in the list`); continue }
    if (last && !(from && meets(last[0], from[0]) && meets(last[1], from[1]))) problems.push(`${lay}: «${step}» does not meet the length above it (${last} and ${from})`)
    last = to
  }
  for (const id of Object.keys(runs)) if (!c.includes(`run ${id}`)) problems.push(`${lay}: the length «${id}» is not in the chain`)
  for (const id of Object.keys(bands)) if (!bands[id].on && !c.includes(id)) problems.push(`${lay}: the band «${id}» is not in the chain`)
}
