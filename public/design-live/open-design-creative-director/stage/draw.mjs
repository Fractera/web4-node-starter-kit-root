// The geometry of every stage. y grows UP from the floor line, one unit is one pixel at 1440 (or at 390 in the phone drawing).
// It refuses: a thing that floats above its floor or sinks into it, a thing cut by the frame, two things that touch, a hem that runs
// through a word or keeps one hidden for good, folds that differ by more than the list allows, a word wider than its place, a word too
// small, a hem on the floor.
import { readFileSync } from 'node:fs'
import { THINGS } from './things.mjs'

const W700 = JSON.parse(readFileSync(new URL('./widths.json', import.meta.url), 'utf8'))
export const problems = []
export const count = { curtains: 0, folds: 0, things: 0, gaps: 0, narrowest: Infinity, words: 0, smallest: Infinity }
const n = (v) => +v.toFixed(1)
export const wide = (s, size) => [...s].reduce((sum, c) => { if (!(c in W700)) problems.push(`no width for «${c}»`); return sum + (W700[c] ?? 0.6) }, 0) * size

// ---- the pen: every stroke of a thing knows its own box -----------------------------------------------------------------------------
export function pen() {
  const out = [], box = { l: Infinity, r: -Infinity, b: Infinity, t: -Infinity }, words = []
  const grow = (pts, s = 0) => { for (const [x, y] of pts) { box.l = Math.min(box.l, x - s); box.r = Math.max(box.r, x + s); box.b = Math.min(box.b, y - s); box.t = Math.max(box.t, y + s) } }
  const cls = (c, s) => (s ? ` class="${c} S" stroke-width="${s}"` : ` class="${c}"`)
  const p = {
    out, box, words,
    rect(x, y, w, h, c, { s = 0, r = 0 } = {}) { grow([[x, y], [x + w, y + h]], s / 2); out.push(`<rect x="${n(x)}" y="${n(-y - h)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ''}${cls(c, s)}/>`); return p },
    poly(pts, c, { s = 0, open = false } = {}) { grow(pts, s / 2); out.push(`<path d="M${pts.map(([x, y]) => `${n(x)} ${n(-y)}`).join('L')}${open ? '' : 'Z'}"${cls(c, s)}/>`); return p },
    disc(x, y, r, c, { s = 0 } = {}) { grow([[x - r, y - r], [x + r, y + r]], s / 2); out.push(`<circle cx="${n(x)}" cy="${n(-y)}" r="${n(r)}"${cls(c, s)}/>`); return p },
    line(x1, y1, x2, y2, s, c = 'n') { grow([[x1, y1], [x2, y2]], s / 2); out.push(`<path d="M${n(x1)} ${n(-y1)}L${n(x2)} ${n(-y2)}" class="${c} S" stroke-width="${s}"/>`); return p },
    // max: the room the word has. anchor: s, m or e
    say(x, y, text, size, c, { a = 's', max = Infinity } = {}) {
      const w = wide(text, size), l = a === 'm' ? x - w / 2 : a === 'e' ? x - w : x
      if (w > max) problems.push(`«${text}» is ${w.toFixed(0)} wide, its place ${max}`)
      words.push({ text, size, l, r: l + w, b: y - size * 0.22, t: y + size * 0.74 })
      out.push(`<text x="${n(x)}" y="${n(-y)}" font-size="${size}" class="${c}"${a === 's' ? '' : ` text-anchor="${a === 'm' ? 'middle' : 'end'}"`}>${text}</text>`)
      return p
    },
    arc(cx, cy, rx, ry, from, to, steps = 18) { return Array.from({ length: steps + 1 }, (_, i) => { const a = (from + ((to - from) * i) / steps) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] }) },
  }
  return p
}

// ---- a curtain ----------------------------------------------------------------------------------------------------------------------
// One fold is a wide flat front and the darker cloth between it and the next one. `vary` is how far a fold may differ from the middle one.
const STRIP = 7
function curtain(c, id, H) {
  const out = [], pitch = c.w / c.folds, vary = c.vary ?? 0.14
  const wave = (i) => Math.sin(i * 2.399 + c.w) // even, never the same twice, always the same in every build
  let edges = [0]
  for (let i = 0; i < c.folds; i++) edges.push(edges[i] + pitch * (1 + (vary / 2) * wave(i)))
  edges = edges.map((e) => (e * c.w) / edges[c.folds])
  const each = edges.slice(1).map((e, i) => e - edges[i]), spread = (Math.max(...each) - Math.min(...each)) / pitch
  if (spread > vary) problems.push(`${id}: folds differ by ${spread.toFixed(2)}, the list allows ${vary}`)
  let slices = each.map((w, i) => [c.x + edges[i], w])
  // past the edge of the drawing the same cloth goes on
  const more = (bleed) => Math.ceil(bleed / pitch)
  if (c.left) slices = [...Array.from({ length: more(c.left) }, (_, i) => [c.x - pitch * (i + 1), pitch]).reverse(), ...slices]
  if (c.right) slices = [...slices, ...Array.from({ length: more(c.right) }, (_, i) => [c.x + c.w + pitch * i, pitch])]
  const top = c.top ?? H + 1400, dip = Math.min(16, pitch * 0.09), hem = c.hem + dip + STRIP
  if (c.hem < 8) problems.push(`${id}: a hem ${c.hem} above the floor lies on it`)
  slices.forEach(([x, w], i) => {
    const f = w * 0.68, y0 = -top, y = -hem, lap = 0.6
    // a flat dark strip under the hem, the cloth between, the front
    const shape = (dy) => `M${n(x - lap)} ${n(y0)}H${n(x + w + lap)}V${n(y - dip + dy)}Q${n(x + f + (w - f) / 2)} ${n(y - 2 * dip + dy)} ${n(x + f)} ${n(y + dy)}Q${n(x + f / 2)} ${n(y + 2 * dip + dy)} ${n(x - lap)} ${n(y + dy)}Z`
    out.push(`<g class="f" style="--i:${i % 9}"><path class="k" d="${shape(STRIP)}"/><path class="d" d="${shape(0)}"/><path class="b" d="M${n(x - lap)} ${n(y0)}H${n(x + f)}V${n(y)}Q${n(x + f / 2)} ${n(y + 2 * dip)} ${n(x - lap)} ${n(y)}Z"/></g>`)
  })
  count.curtains++; count.folds += c.folds
  return out.join('')
}

// ---- a stage ------------------------------------------------------------------------------------------------------------------------
export function draw(stage, kind) {
  const s = kind === 'p' ? stage.phone : stage, id = `${stage.id}${kind === 'p' ? ' (phone)' : ''}`, { W, H } = s
  const things = (s.things ?? []).map((t) => {
    if (!THINGS[t.is]) { problems.push(`${id}: no thing «${t.is}»`); return null }
    const p = pen(), k = t.k ?? 1
    THINGS[t.is](p, t)
    const b = { l: t.x + p.box.l * k, r: t.x + p.box.r * k, b: p.box.b * k + (t.y ?? 0), t: p.box.t * k + (t.y ?? 0) }
    if (!t.hangs && (b.b > 0.5 || b.b < -4)) problems.push(`${id}: ${t.is} stands at ${b.b.toFixed(1)}, not on its floor`)
    if (b.l < 0 || b.r > W || b.t > H) problems.push(`${id}: ${t.is} is cut (${b.l.toFixed(0)}..${b.r.toFixed(0)} of ${W}, ${b.t.toFixed(0)} of ${H})`)
    const words = p.words.map((w) => ({ text: w.text, size: w.size * k, l: t.x + w.l * k, r: t.x + w.r * k, b: w.b * k, t: w.t * k }))
    for (const w of words) { count.words++; count.smallest = Math.min(count.smallest, w.size * (s.least ?? 1)); if (w.size * (s.least ?? 1) < 13) problems.push(`${id}: «${w.text}» is ${(w.size * (s.least ?? 1)).toFixed(1)} px in the smallest window`) }
    count.things++
    return { t, b, words, svg: `<g transform="translate(${n(t.x)} ${n(-(t.y ?? 0))})${k === 1 ? '' : ` scale(${k})`}">${p.out.join('')}</g>` }
  }).filter(Boolean)

  for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) {
    const a = things[i], b = things[j], gx = Math.max(a.b.l, b.b.l) - Math.min(a.b.r, b.b.r), gy = Math.max(a.b.b, b.b.b) - Math.min(a.b.t, b.b.t)
    const gap = Math.max(gx, gy)
    if (a.t.on === b.t.is || b.t.on === a.t.is) continue
    count.gaps++; count.narrowest = Math.min(count.narrowest, gap)
    if (gap < 6) problems.push(`${id}: ${a.t.is} and ${b.t.is} touch (${gap.toFixed(1)})`)
  }
  for (const c of s.curtains) for (const { t, b, words } of things) {
    const from = c.left ? -Infinity : c.x, to = c.right ? Infinity : c.x + c.w
    if (t.front || b.r < from || b.l > to) continue
    for (const w of words) {
      if (w.r < from || w.l > to) continue
      const cuts = (h) => w.b < h + 26 && w.t > h
      const hidden = w.t > c.hem
      if (c.up ? cuts(c.hem) || cuts(c.hem + c.up) || w.t > c.hem + c.up : hidden) problems.push(`${id}: the hem hides «${w.text}»`)
    }
    if (c.seen) { const share = Math.min(1, c.hem / b.t); if (share < c.seen) problems.push(`${id}: only ${(share * 100).toFixed(0)} % of ${t.is} is seen, the list asks ${c.seen * 100}`) }
    if (c.up && b.t > c.hem + c.up) problems.push(`${id}: ${t.is} still stands behind the raised curtain`)
  }
  if (s.two) for (const c of s.curtains) { const h = (c.hem + c.up) / H; if (Math.abs(h - 2 / 3) > 0.03) problems.push(`${id}: the raised hem is at ${h.toFixed(2)} of the height, not at two thirds`) }

  // what a press uncovers is not read aloud before it (rise.js); a word covered for good was refused above
  const back = things.filter((q) => !q.t.front).map((q) => q.svg).join(''), front = things.filter((q) => q.t.front).map((q) => q.svg).join('')
  // under the pointer a curtain of the six jobs goes up over the tallest thing behind it
  for (const c of s.curtains) if (c.lift) c.over = Math.max(0, Math.min(H - 34, 16 + Math.max(...things.filter(({ b }) => b.r > c.x && b.l < c.x + c.w).map(({ b }) => b.t))) - c.hem)
  const cloth = s.curtains.map((c) => `<g class="c"${c.up || c.over ? ` style="--up:${n(-(c.up || c.over))}px"` : ''}>${curtain(c, id, H)}</g>`).join('')
  // the rail is as long as the cloth that hangs on it
  const from = Math.min(...s.curtains.map((c) => c.x - (c.left ? c.left + 200 : 0))), to = Math.max(...s.curtains.map((c) => c.x + c.w + (c.right ? c.right + 200 : 0)))
  const rail = s.rail ? `<rect class="k" x="${n(from)}" y="${-H}" width="${n(to - from)}" height="7"/>` : ''
  const set = s.set ? (() => { const p = pen(); THINGS[s.set](p, s); return p.out.join('') })() : ''
  const F = s.bare ? 0 : 4
  return `<svg class="${kind}" viewBox="0 ${-H} ${W} ${H + F}" preserveAspectRatio="${s.fit ?? 'xMidYMax meet'}" role="img" aria-label="Fractera | {{name ${stage.id}}}" focusable="false">${s.two ? `<g class="behind" aria-hidden="true">${back}</g>` : back}${cloth}${rail}${set}${s.bare ? '' : `<rect class="k" x="-1600" y="0" width="${W + 3200}" height="4"/>`}${front}</svg>`
}
