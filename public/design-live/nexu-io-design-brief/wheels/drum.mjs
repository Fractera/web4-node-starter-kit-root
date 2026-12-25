// A drum: wheels side by side, seen from the front. A word sits on the wheel at an angle; the script counts its place (R · sin) and its
// size (S · cos) from one radius, and refuses what a real wheel could not show: a word on the line that is not whole, two words that
// touch, a word wider than its wheel. Two ways to draw the same list: `wide` (the wheels turn up and down, the line lies) and `band`
// (a phone: they turn left and right, the line stands).
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const EM = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'widths.json'), 'utf8'))
const FOLD = { '’': "'", 'é': 'e' }
export const problems = []
export const count = { wheels: 0, words: 0, drawn: 0, gaps: 0, narrowest: Infinity }
export const width = (s) => [...s].reduce((n, c) => { const w = EM[FOLD[c] ?? c]; if (!w) problems.push(`no width for «${c}»`); return n + (w ?? 600) }, 0) / 1000

const CAP = 0.7, HALF = CAP / 2, DESC = 0.2, LIFT = 0.1, T = 5, TURN = 22.5, GAP = 5
const rad = (a) => (a * Math.PI) / 180
const r = (n) => Math.round(n * 10) / 10
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const low = (s) => (/[gjpqy,_Q]/.test(s) ? DESC : 0.01)
export const kind = (w) => (w.open !== undefined || w.rule ? 'open' : w.hours !== undefined ? 'day' : 'set') + (w.mine ? ' mine' : '')

// Is it day where the line lies on an hour wheel?
const noon = (w) => (w.hours !== undefined && w.hours > 6.5 && w.hours < 18.5 ? ' noon' : '')

// Every word of a wheel with its angle from the line (wide)
const clock = (h) => { const m = Math.round((((h % 24) + 24) % 24) * 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }
function angles(w, S, R, STEP) {
  if (w.hours !== undefined) {
    const out = [{ t: clock(w.hours), a: 0, on: true }]
    for (let h = Math.ceil(w.hours - 6); h <= w.hours + 6; h++) { const a = (h - w.hours) * 15; if (Math.abs(a) >= 14.9) out.push({ t: clock(h), a }) }
    return out.sort((p, q) => p.a - q.a)
  }
  if (w.open === undefined) return w.words.map((t, i) => ({ t, a: (i - w.at) * STEP, on: i === w.at }))
  // Between two words: the turn at which the line lies in the middle of the gap
  const line = (HALF + LIFT) * S + T / 2
  let best = 0, off = Infinity
  for (let k = 0; k <= 1; k += 0.001) {
    const up = rad(-k * STEP), dn = rad((1 - k) * STEP)
    const mid = (R * Math.sin(up) + (HALF + DESC) * S * Math.cos(up) + R * Math.sin(dn) - HALF * S * Math.cos(dn)) / 2
    if (Math.abs(mid - line) < off) { off = Math.abs(mid - line); best = k }
  }
  w.k = best
  return w.words.map((t, i) => ({ t, a: (i - w.open - best) * STEP, near: i === w.open || i === w.open + 1 }))
}
export const weight = (a, step = TURN) => Math.round(700 - 300 * Math.min(1, Math.abs(a) / step))
const gap = (id, what, g, S) => { count.gaps++; count.narrowest = Math.min(count.narrowest, g); if (g < 0.03 * S) problems.push(`${id}: ${what} touch (${r(g)})`) }

// The words of a wheel, for a reader who does not see it
export const listed = (w) => {
  if (w.hours !== undefined) return `the hours of a day, at ${clock(w.hours)}`
  const all = w.words, on = w.open !== undefined ? `open, between ${all[w.open]} and ${all[w.open + 1]}` : all[w.at]
  const rest = all.filter((_, i) => i !== w.at && !(w.open !== undefined && (i === w.open || i === w.open + 1)))
  return (w.key ? `${w.key}: ` : '') + on + (rest.length ? `. Also on this wheel: ${rest.map((t) => t.replace(/,$/, '')).join(', ')}` : '')
}

export function wide(drum, { live = false, down = [0, 1] } = {}) {
  const { S, R, right, even, float } = drum.d, H = 2 * R, id = drum.id, cy = R
  const inner = 34 // where the words of a drum that starts at the left edge may begin: right of the long line
  const STEP = drum.d.step ?? TURN
  const need = drum.wheels.map((w) => Math.max(...angles(w, S, R, STEP).filter((q) => Math.abs(q.a) < 89).map((q) => width(q.t) * S * Math.cos(rad(q.a)))))
  const air = 0.86 * S, start = float ? 0 : inner
  let W = drum.d.W, box = need.map((n) => n + air)
  const sum = box.reduce((a, b) => a + b, 0) + GAP * (box.length - 1)
  if (!W) W = Math.ceil(start + sum)
  else if (even) box = box.map(() => (W - start - GAP * (box.length - 1)) / box.length)
  else { const more = (W - start - sum) / box.length; if (more < -0.36 * S) problems.push(`${id}: the words need ${Math.ceil(-more * box.length)} more than the window has`); box = box.map((b) => b + more) }
  const yLine = cy + (HALF + LIFT) * S
  let x = start, out = '', far = []
  drum.wheels.forEach((w, i) => {
    count.wheels++
    const x0 = x, x1 = x + box[i], cx = (x0 + x1) / 2
    const L = i === 0 && !float ? -60 : x0, last = i === box.length - 1, RR = last && right ? x1 + 60 : x1
    let body = `<rect class="b" x="${r(L)}" y="0" width="${r(RR - L)}" height="${r(H)}" rx="8"/>`
    if (w.hours !== undefined) {
      // The night half: 18:30 to 06:30, twelve hours of the twenty-four
      const cut = [18.5, 30.5].map((h) => { let a = (h - w.hours) * 15; while (a > 180) a -= 360; while (a < -180) a += 360; return a })
      const y = (a) => (Math.abs(a) >= 90 ? null : cy + R * Math.sin(rad(a)))
      const top = y(cut[0]) ?? 0, foot = y(cut[1]) ?? H
      body += `<path class="n" d="M${r(L)} ${r(top)}H${r(RR)}V${r(foot)}H${r(L)}Z"/>`
    }
    body += `<rect class="ln" x="${r(L)}" y="${r(yLine)}" width="${r(RR - L)}" height="${r(T)}"/>`
    const A = angles(w, S, R, STEP)
    count.words += (w.words ?? A).length
    let prev = null
    for (const q of A) {
      if (Math.abs(q.a) > 84) { if (live) body += `<text data-a="${r(q.a)}" x="${r(cx)}" y="0" font-size="0">${esc(q.t)}</text>`; continue }
      const c = Math.cos(rad(q.a)), size = S * c, mid = cy + R * Math.sin(rad(q.a)), base = mid + HALF * size, wd = width(q.t) * size
      const top = base - CAP * size, foot = base + low(q.t) * size
      if (prev !== null) gap(id, `two words of wheel ${i + 1} at «${q.t}»`, top - prev, S)
      prev = foot
      if (wd > x1 - x0 - 0.24 * S) problems.push(`${id}: «${q.t}» is wider than its wheel`)
      if (q.on && (top < 0 || foot > H || cx - wd / 2 < x0 || cx + wd / 2 > x1)) problems.push(`${id}: «${q.t}» on the line is not whole`)
      if (q.on && drum.d.W === 1440 && (cx - wd / 2 < 36 || cx + wd / 2 > 1440 - 18)) problems.push(`${id}: «${q.t}» leaves the window`)
      // The button on the last wheel is taller than a word: 0.18 of its size over and under a line of letters
      if (w.button && !q.on && Math.abs(q.a) < 40) gap(id, `«${q.t}» and the button`, q.a > 0 ? top - (cy + 0.68 * S + 3) : cy - 0.68 * S - 3 - foot, S)
      if (!q.on) { const clear = q.a > 0 ? top - (yLine + T) : yLine - foot; if (Math.abs(q.a) < 40) gap(id, `«${q.t}» and the line`, clear, S) }
      if (Math.abs(q.a) < 60) far.push(size)
      count.drawn++
      if (w.button && q.on) { drum.spot = { x: cx, y: mid }; continue }
      body += `<text${live ? ` data-a="${Math.round(q.a * 100) / 100}"` : ''}${q.on ? ' class="on"' : ''} x="${r(cx)}" y="${r(base)}" font-size="${r(size)}" font-weight="${weight(q.a, STEP)}">${esc(q.t)}</text>`
    }
    out += `<g class="w ${kind(w)}${noon(w)}"${live ? ` data-c="${r(cx)}" data-m="${cy}" data-r="${R}" data-s="${S}"` : ''}>${body}</g>`
    w.box = [x0, x1]
    x = x1 + GAP
  })
  // The long line of the page stands at 16 units from the left edge; on a drum that starts there it is drawn on the wheel
  const from = float ? W - 1440 + 16 : 16
  const at = (v) => (v === 'line' ? yLine : v * H)
  if (!float) out += `<rect class="ln" x="16" y="${r(at(down[0]))}" width="${T}" height="${r(at(down[1]) - at(down[0]) + (down[1] === 'line' ? T : 0))}"/>`
  return { W, H, S, line: yLine, svg: `<svg class="drum d" viewBox="0 0 ${W} ${r(H)}" style="--w:${W};--l:${r(((yLine + T / 2) / H) * 100)}%" aria-hidden="true" focusable="false"><rect class="under" x="${from}" y="${r(yLine)}" width="${r(W + (right ? 60 : 0) - from)}" height="${r(T)}"/>${out}</svg>` }
}

export function band(drum, { live = false } = {}) {
  const { S, R } = drum.p, W = 390, cx = W / 2, id = `${drum.id} on a phone`, h = drum.p.h ?? Math.round(S * 2.1)
  let y = 0, out = ''
  drum.wheels.forEach((w) => {
    const cy = y + h / 2
    let A
    if (w.hours !== undefined) {
      // On the narrow wheel only every second hour finds room; the angles stay true
      A = angles(w, S, R).filter((q) => q.on || Math.abs(q.a) > 30).filter((q, i, all) => { const z = all.findIndex((v) => v.on); return q.on || (Math.abs(i - z) - 1) % 2 === 0 })
      A = A.map((q) => ({ ...q, s: rad(q.a) * R }))
    } else {
      let s = 0
      A = w.words.map((t, i) => { const wd = width(t) * S * (w.button && i === w.at ? 0.9 : 1) + (w.button && i === w.at ? 30 : 0); const c = s + wd / 2; s += wd + 0.62 * S; return { t, s: c, on: i === w.at, near: w.open !== undefined && (i === w.open || i === w.open + 1) } })
      const o = w.open !== undefined ? (A[w.open].s + width(w.words[w.open]) * S / 2 + A[w.open + 1].s - width(w.words[w.open + 1]) * S / 2) / 2 : A[w.at].s
      A = A.map((q) => ({ ...q, s: q.s - o }))
    }
    let body = `<rect class="b" x="-20" y="${y}" width="${W + 40}" height="${h}"/>`
    if (w.hours !== undefined) {
      const cut = [18.5, 30.5].map((v) => { let a = (v - w.hours) * 15; while (a > 180) a -= 360; while (a < -180) a += 360; return Math.abs(a) >= 90 ? null : cx + R * Math.sin(rad(a)) })
      body += `<path class="n" d="M${r(cut[0] ?? -20)} ${y}H${r(cut[1] ?? W + 20)}V${y + h}H${r(cut[0] ?? -20)}Z"/>`
    }
    body += `<rect class="ln" x="${cx - T / 2}" y="${y}" width="${T}" height="${h}"/>`
    // The upright line stops over the word and goes on under it
    if (!w.button && (w.open === undefined || live)) body += `<rect class="mk${w.open === undefined ? '' : ' wait'}" x="${cx - T}" y="${r(cy - 0.5 * S)}" width="${2 * T}" height="${r(1.1 * S)}"/>`
    let prev = null
    for (const q of A) {
      const a = q.s / R, text = (x, v, size, wt) => `<text${live ? ` data-a="${r(q.s)}"` : ''}${q.on ? ' class="on"' : ''} x="${r(x)}" y="${r(v)}" font-size="${r(size)}" font-weight="${wt}">${esc(q.t)}</text>`
      if (Math.abs(a) > 1.35) { if (live) body += text(cx, 0, 0, 400); prev = null; continue }
      const c = Math.cos(a), size = S * c, x = cx + R * Math.sin(a), wd = width(q.t) * size * (w.button && q.on ? 0.9 : 1) + (w.button && q.on ? 30 : 0), x0 = x - wd / 2, x1 = x + wd / 2
      if (prev !== null && x0 < W && prev > 0) gap(id, `two words at «${q.t}»`, x0 - prev, S)
      prev = x1
      if (q.on && (x0 < 14 || x1 > W - 14)) problems.push(`${id}: «${q.t}» on the line is not whole`)
      if (q.near && (x0 > cx ? x0 - cx : cx - x1) < T) problems.push(`${id}: «${q.t}» lies on the line`)
      if (x1 < 0 || x0 > W) { if (live) body += text(x, cy + HALF * size, size, 400); continue }
      count.drawn++
      if (w.button && q.on) { drum.spotP = { x, y: cy }; continue }
      body += text(x, cy + HALF * size, size, q.on ? 700 : 400)
    }
    out += `<g class="w ${kind(w)}${noon(w)}"${live ? ` data-band data-c="${cx}" data-m="${r(cy)}" data-r="${R}" data-s="${S}"` : ''}>${body}</g>`
    w.band = [y, y + h]
    y += h + 4
  })
  const H = y - 4
  return { W, H, svg: `<svg class="drum p" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false"><rect class="under" x="${cx - T / 2}" y="${drum.id === 'hero' ? 0 : -14}" width="${T}" height="${H + (drum.id === 'hero' || drum.id === 'last' ? 14 : 28)}"/>${out}</svg>` }
}
