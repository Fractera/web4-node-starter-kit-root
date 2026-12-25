// The mobiles: an arm knows what hangs from it and where; the pivot is counted, never placed by hand. With every load of weight w at the
// place x the pivot stands at sum(w * x) / sum(w): left equals right. The same rule holds arm under arm, from the plates up to the ceiling.
import { plate, HOLE } from './shapes.mjs'
const r = (n) => +n.toFixed(1)

export const cut = (id, kind, shape, w, h, lines, o = {}) => ({ type: 'plate', id, kind, shape, w, h, lines, drop: 60, ...o })
export const arm = (id, hang, o = {}) => ({ type: 'arm', id, hang, drop: 60, rise: 26, ...o })

function weightOf(n) {
  if (n.type === 'plate') return (n.cut ??= plate(n.shape, n.w, n.h)).area + (n.below ? weightOf(n.below) : 0)
  return n.hang.reduce((s, [, c]) => s + weightOf(c), 0)
}

function text(n, mirrorDown = 0) {
  const size = n.big ? 'big' : n.mid ? 'mid' : 'cut'
  const step = n.big ? 38 : n.mid ? 32 : 23
  const lines = n.lines
  const y0 = n.cut.cy + (n.ty ?? 0) + mirrorDown - ((lines.length - 1) * step) / 2 + (n.big ? 12 : n.mid ? 9 : 7)
  return `<text class="${size}" x="${r(n.tx ?? 0)}" y="${r(y0)}">` + lines.map((l, i) => `<tspan x="${r(n.tx ?? 0)}"${i ? ` dy="${step}"` : ''}>${l}</tspan>`).join('') + '</text>'
}

// the lower edge straight under the hole: a second plate may hang from it
const foot = (poly) => { let y = 0; for (let i = 0; i < poly.length; i++) { const [a, b] = poly[i], [c, d] = poly[(i + 1) % poly.length]; if (a * c <= 0 && a !== c) y = Math.max(y, b + (a / (a - c)) * (d - b)) } return y + 0.6 }
const PILL = { w: 118, h: 54 }
const pill = (cls, word, y) => `<g class="${cls}"><rect x="${-PILL.w / 2}" y="${r(y)}" width="${PILL.w}" height="${PILL.h}" rx="${PILL.h / 2}"/><text class="cut" x="0" y="${r(y + PILL.h / 2 + 7)}">${word}</text></g>`

function drawPlate(n, x, y, on, facts) {
  const hy = y + n.drop, c = n.cut
  facts.wires.push({ of: n.id, a: [x, y], b: [x, hy] })
  facts.plates.push({ id: n.id, poly: c.poly.map(([px, py]) => [px + x, py + hy]), area: c.area, x: r(x), y: r(hy) })
  let body = `<path class="sheet" d="${c.d}"/>${text(n)}`
  if (n.yes) {
    const back = plate(n.shape, n.w, n.h, true), py = c.cy + n.yes.at
    facts.hit = { x: x - PILL.w / 2 - 5, y: hy + py - 5, w: PILL.w + 10, h: PILL.h + 10 }
    body = `<g class="face">${body}${pill('yes', n.yes.word, py)}</g><g class="back"><path class="sheet" d="${back.d}"/>${text({ ...n, lines: n.yes.back, tx: 0 })}${pill('undo', n.yes.undo, py)}</g>`
  }
  const inner = `<g class="cutout" transform="translate(${r(x)} ${r(hy)})"><g class="turn">${body}<circle class="hole" r="3.2" cy="0"/></g></g>`
  return `<g class="plate k-${n.kind}${n.yes ? ' wait' : ''}" data-plate="${n.id}" data-on="${on}" data-x="${r(x)}">` +
    `<path class="wire" d="M${r(x)} ${r(y)}V${r(hy)}"/>${n.href ? `<a href="${n.href}">${inner}</a>` : inner}</g>${n.below ? drawPlate(n.below, x, hy + foot(c.poly), n.id, facts) : ''}`
}

function drawArm(n, px, y, on, facts) {
  // px, y: where the wire above is fixed; the pivot hangs right under it
  const w = n.hang.map(([at, c]) => [at, c, weightOf(c)])
  const sum = w.reduce((s, [, , q]) => s + q, 0)
  const lo = Math.min(...w.map(([a]) => a)), hi = Math.max(...w.map(([a]) => a))
  const p = n.tilt ? n.pivot : w.reduce((s, [a, , q]) => s + a * q, 0) / sum
  const py = y + n.drop, t = ((n.tilt ?? 0) * Math.PI) / 180
  const place = (at) => { // a point of the bent steel, turned by the tilt
    const d = at - p, span = d < 0 ? p - lo : hi - p, dy = n.rise * (d / span) ** 2
    return [px + d * Math.cos(t) - dy * Math.sin(t), py + d * Math.sin(t) + dy * Math.cos(t)]
  }
  const pts = []
  for (let i = 0; i <= 40; i++) pts.push(place(lo + ((hi - lo) * i) / 40))
  facts.arms.push({ id: n.id, on, pts, tilt: n.tilt ?? 0, p: [px, py] })
  if (n.drop) facts.wires.push({ of: n.id, a: [px, y], b: [px, py] })
  const q = (from, to) => { // an exact parabola as one quadratic curve, turned by the tilt
    const mid = (from + to) / 2, d = mid - p
    const c = [px + d * Math.cos(t), py + d * Math.sin(t)]
    return [c, place(to)]
  }
  const L = place(lo), [c1, P] = q(lo, p), [c2, R] = q(p, hi)
  const f = (a) => `${r(a[0])} ${r(a[1])}`
  let out = n.drop && !facts.axis ? `<path class="wire" d="M${r(px)} ${r(y)}V${r(py)}"/>` : ''
  facts.axis = false // only the topmost wire is the page's own
  out += `<g class="arm${n.sway ? ' sway' : ''}${n.halves ? ' night' : ''}" data-arm="${n.id}" data-on="${on}" data-x="${r(px)}" data-tilt="${n.tilt ?? 0}" style="transform-origin:${r(px)}px ${r(py)}px">`
  out += `<path class="wire" d="M${f(L)}Q${f(c1)} ${f(P)}Q${f(c2)} ${f(R)}"/>${n.halves ? `<path class="wire2 morning" d="M${f(P)}Q${f(c2)} ${f(R)}"/>` : ''}<circle class="knot" cx="${r(px)}" cy="${r(py)}" r="5"/>`
  for (const [at, c] of n.hang) {
    const [x, yy] = place(at)
    const g = c.type === 'plate' ? drawPlate(c, x, yy, n.id, facts) : drawArm(c, x, yy, n.id, facts)
    out += `<g class="hang ${at < p ? 'l' : 'r'}${n.halves ? (at < p ? ' night' : ' morning') : ''}" style="transform-origin:${r(x)}px ${r(yy)}px">${g}</g>`
  }
  return out + '</g>'
}

/** One mobile as an SVG; `x` is where its top wire is fixed. Returns the drawing and the facts the guard judges. */
export function mobile({ name, w, h, x, tree, label, cls = '', extra = '', top = 0, axis = false }) {
  const facts = { name, w, h, x, plates: [], wires: [], arms: [], hit: null, axis }
  weightOf(tree)
  const g = tree.type === 'plate' ? drawPlate(tree, x, top, 'ceiling', facts) : drawArm(tree, x, top, 'ceiling', facts)
  const svg = `<svg class="${cls}" data-mobile="${name}" viewBox="0 0 ${w} ${h}" role="group" aria-label="${label}">${extra}${g}</svg>`
  return { svg, facts }
}
export { HOLE }
