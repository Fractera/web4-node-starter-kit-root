// @local — the clock of the film «sales and the talk with clients» (Roma to the core, Telegram 1495, 1519, 1525): no library, `seek` draws any second. The film gathers speed to three
// clients a second and stops sharply at a red one; the AI writes an offer and brings the client back: by a call, on WhatsApp, by a letter; then the speed again. The first pass is 0…T, then
// the clock goes from T back to LOOP: the same picture stands at both. Ported from the core's data/main-agent/client-section/film.mjs by its site/port.mjs.
import type { Film } from "../film-stage/films"
import type { ClientsFilmWords } from "../words"
import { TREND, WAYS, at, drawing, who } from "./markup"
import type { Tone } from "./people"
import "./film.css"

export { PICTURES } from "./markup"
type Part = 'card' | 'ai' | 'money' | 'offer' | 'out' | 'now' | 'hop' | 'sum' | 'big' | 'halo' | 'link' | 'beam' | 'brace' | 'thread' | 'th0' | 'th1' | 'th2' | 'box' | 'ban' | 'rays' | 'orb' | 'gift' | 'what' | 'dot'
const TONE: Record<Tone, number[]> = { good: [52, 211, 153], even: [251, 154, 60], bad: [255, 90, 95], sent: [167, 139, 250] }
const DEEP: Record<Tone, number[]> = { good: [15, 159, 110], even: [224, 117, 20], bad: [209, 32, 58], sent: [113, 64, 216] }
const INTRO = 1.3, UP = 2, FULL = 0.8, STOP = 0.4, RUN = UP + FULL + STOP, EVENT = 9.4, V = 3, STEP = 6, RED = [6, 12, 18]
const A = { shift: 1.7, bar: 2.3, done: 4.7, back: 5.15, offer: 5.75, pick: 6.55, press: 7.1, sent: 7.5 } // seconds after the stop
const T = INTRO + 3 * (RUN + EVENT) + UP + 1, LOOP = INTRO + UP + 1 / 3
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (t: number, a: number, d: number) => clamp((t - a) / d), soft = (x: number) => x * x * (3 - 2 * x), out = (x: number) => 1 - (1 - x) ** 3, back = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2, mix = (a: number, b: number, k: number) => a + (b - a) * k
/** the way of the film since the start of a run, in clients: the speed is a smoothstep to three a second, then a sharp brake */
const ran = (s: number) => { if (s <= 0) return 0; if (s < UP) { const x = s / UP; return V * UP * (x ** 3 - x ** 4 / 2) } if (s < UP + FULL) return V * UP / 2 + V * (s - UP); const b = Math.min(s - UP - FULL, STOP); return V * UP / 2 + V * FULL + V * (b - b * b / (2 * STOP)) }
const place = (t: number) => { const s = t - INTRO, c = Math.floor(clamp(s / (RUN + EVENT), 0, 3)); if (s < 0) return 0; if (c >= 3) { const e = s - 3 * (RUN + EVENT); return 18 + (e < UP ? ran(e) : V * UP / 2 + V * (e - UP)) } return c * STEP + ran(s - c * (RUN + EVENT)) }
const stopAt = (i: number) => INTRO + i * (RUN + EVENT) + RUN
const CROSS = (() => { const m: Record<number, number> = { 0: -9 }; let was = 0; for (let t = 0; t <= T; t += 1 / 480) { const k = Math.round(place(t)); if (k !== was) { m[k] = t; was = k } } return m })()

export function mount(box: HTMLElement, L: ClientsFilmWords): Film {
  const num = (n: number) => n.toFixed(1).replace('.', L.decimal), cash = (x: string) => L.money.replace('{n}', x)
  box.innerHTML = drawing(L)
  type El = HTMLElement; const $ = (s: string, r: Element = box) => r.querySelector(s) as El, $$ = (s: string, r: Element = box) => [...r.querySelectorAll(s)] as El[], root = $('.cs-scene'), items = $$('.cs-item'), lens = $$('.cs-lens'), photos = $$('.cs-photo img'), bars = $$('.cs-chart rect'), ways = $$('.cs-ways span'), bubs = $$('.cs-bub'), steps = $$('.cs-steps>span'), arrows = $$('.cs-steps>b'), skel = $$('.cs-skel i'), rings = $$('.cs-ring'), waves = $$('.cs-wave i'), says = $$('.cs-dot span')
  const E = Object.fromEntries((['card', 'ai', 'money', 'offer', 'out', 'now', 'hop', 'sum', 'big', 'halo', 'link', 'beam', 'brace', 'thread', 'th0', 'th1', 'th2', 'box', 'ban', 'rays', 'orb', 'gift', 'what', 'dot'] as const).map((n) => [n, $(`.cs-${n}`)])) as Record<Part, El>, dot = $('.cs-chart circle'), holes = $$('.cs-holes g'), fill = $('.cs-bar i'), txt = $$('.cs-name b, .cs-name span'), delta = $('.cs-delta span'), trend = $('.cs-delta path'), total = $('.cs-total'), gift = $('.cs-what b'), b1 = $('.cs-big1'), b2 = $('.cs-big2')
  const u = (n: number) => `calc(${n.toFixed(2)} * var(--cu))`, rgb = (a: number[], b = a, k = 0) => a.map((x, i) => Math.round(mix(x, b[i]!, k))).join(' '), show = (e: El, o: number) => { e.style.opacity = o.toFixed(3); e.style.visibility = o < .004 ? 'hidden' : 'visible' }
  const setTone = (e: El, t: Tone) => { if (e.dataset.t !== t) { e.dataset.t = t; e.style.setProperty('--tr', rgb(TONE[t])); e.style.setProperty('--dr', rgb(DEEP[t])) } }
  const tops = (v: number[]) => { const m = Math.max(...v); return v.map((x) => 150 - (x / m) * 124) }
  /** the status of the client number k at the second t: a red one becomes a violet one when his offer has gone */
  const status = (k: number, t: number): Tone => { const i = RED.indexOf(k); return i >= 0 && t >= stopAt(i) + A.sent ? 'sent' : who(k).t }
  let shown: number | null = null
  const write = (k: number) => { const c = who(k), st = c.t; shown = k; for (const p of photos) p.style.visibility = p.dataset.f === c.f ? 'visible' : 'hidden'; txt.forEach((e, i) => { e.textContent = (L.names[at(k)]?.[i] ?? "") }); trend.setAttribute('d', TREND[st]!); total.textContent = L[st]; delta.textContent = (c.delta > 0 ? '+' : c.delta < 0 ? '−' : '') + cash(`${Math.abs(c.delta)}`)
    const y = tops(c.bars), cx = y.map((_, i) => i * 44.8 + 14); y.forEach((v, i) => { bars[i]!.setAttribute('y', v.toFixed(1)); bars[i]!.setAttribute('height', (150 - v).toFixed(1)) })
    E.hop.setAttribute('d', st === 'even' ? `M14 ${y[0]! - 12}H238` : y.slice(0, -1).map((v, i) => `${i ? '' : `M${cx[0]!} ${v - 5}`}Q${(cx[i]! + cx[i + 1]!) / 2} ${Math.min(v, y[i + 1]!) - 24} ${cx[i + 1]} ${y[i + 1]! - 5}`).join('')); dot.setAttribute('cx', '238'); dot.setAttribute('cy', `${y[5]! - (st === 'even' ? 12 : 5)}`)
    if (c.way) { gift.textContent = L.gifts[c.way]; b1.textContent = L.out[c.way][0]; b2.textContent = L.out[c.way][1]; for (const b of bubs) b.style.display = b.dataset.w === c.way ? '' : 'none' } }

  function seek(t: number) {
    t = clamp(t, 0, T); const p = place(t), k = Math.round(p), c = who(k), ci = RED.indexOf(k), e = ci < 0 ? -1 : t - stopAt(ci), since = t - (CROSS[k] ?? 0)
    if (shown !== k) write(k)
    // the film
    for (const g of holes) g.setAttribute('transform', `translate(${(-(p * 153) % 29).toFixed(2)} 0)`)
    for (const it of items) { const n = +(it.dataset.k ?? 0), d = n - p; if (Math.abs(d) > 3.4) { it.style.visibility = 'hidden'; continue } it.style.visibility = 'visible'; it.style.transform = `translate3d(${u(d * 153 + clamp(d, -1, 1) * 23)},0,0)`; if (n >= 0) { const s = status(n, t), b = it.children[1] as El; setTone(b, s); b.dataset.s = s } }
    for (const it of lens) { const d = +(it.dataset.k ?? 0) - p; if (Math.abs(d) > 1.1) { it.style.visibility = 'hidden'; continue } it.style.visibility = 'inherit'; it.style.transform = `translate3d(${(d * 100).toFixed(2)}%,0,0)` }
    // the colour of the client; it flows only when his offer goes
    const goes = e >= 0 && who(k).way ? soft(part(e, A.sent, .35)) : 0, st = status(k, t), from = who(k).t
    root.style.setProperty('--tr', rgb(TONE[from], TONE.sent, goes)); root.style.setProperty('--dr', rgb(DEEP[from], DEEP.sent, goes)); E.big.dataset.s = st
    // the card
    const hit = from === 'bad', grow = hit ? 1.1 : .16
    bars.forEach((b, i) => { b.style.transform = `scaleY(${mix(hit ? .2 : .72, 1, out(part(since, hit ? i * .13 : 0, hit ? .4 : .16))).toFixed(3)})` })
    E.hop.style.strokeDashoffset = (100 * (1 - part(since, hit ? .3 : 0, hit ? .8 : .12))).toFixed(1); dot.style.opacity = part(since, grow - .1, .1).toFixed(2)
    const sum = c.bars.reduce((a, b) => a + b, 0); E.sum.textContent = cash(num(sum * (hit ? mix(1.45, 1, out(part(since, 0, .9))) : 1)))
    const aside = e < 0 ? 0 : soft(part(e, A.shift, .6)) * (1 - soft(part(e, A.back, .6))), flip = e < 0 ? 0 : +(e > A.shift + .6), sent = e < 0 ? 0 : soft(part(e, A.sent, .3))
    E.card.style.transform = `translate3d(${u(aside * 535)},0,0) scale(${(1 - aside * .1).toFixed(4)})`; E.card.style.filter = aside ? `brightness(${(1 - aside * .28).toFixed(3)})` : ''
    show(E.money, flip ? 0 : 1); show(E.offer, flip * (1 - part(e, A.sent, .16))); show(E.out, part(e, A.sent + .12, .25)); E.out.style.transform = `translate3d(0,${u(12 * (1 - out(part(e, A.sent + .12, .35))))},0)`
    // the AI writes
    E.ai.style.transform = `translate3d(${u(-640 * (1 - aside))},0,0)`; show(E.ai, aside > .01 ? 1 : 0)
    if (aside > .01) { const f = part(e, A.bar, A.done - A.bar), g = 1 - (1 - f) ** 1.6, ok = part(e, A.done, .2); fill.style.clipPath = `inset(0 ${(100 - 100 * g).toFixed(2)}% 0 0 round 99px)`
      steps.forEach((s, i) => { const on = part(g, i * .36, .16); s.style.opacity = mix(.28, 1, on).toFixed(3); s.style.transform = `scale(${mix(.88, 1, back(on)).toFixed(3)})`; if (arrows[i]) arrows[i]!.style.opacity = mix(.25, .95, part(g, .2 + i * .36, .12)).toFixed(3) }); E.orb.setAttribute('transform', `rotate(${(e * 70).toFixed(1)} 32 32)`)
      skel.forEach((s, i) => { s.style.transform = `scaleX(${out(part(g, .1 + i * .125, .13)).toFixed(3)})` }); E.dot.style.setProperty('--on', ok.toFixed(2)); show(says[0]!, 1 - ok); show(says[1]!, ok); (E.dot.firstChild as El).style.transform = `scale(${(ok ? 1.15 : 1 + .3 * Math.sin(e * 7)).toFixed(3)})` }
    // the present and the three ways
    if (flip && sent < 1) { const o = back(part(e, A.back + .25, .5)); E.box.style.transform = `translateY(${(26 * (1 - o)).toFixed(1)}px) scale(${mix(.7, 1, o).toFixed(3)})`; E.ban.style.transform = `scaleX(${mix(.2, 1, out(part(e, A.back + .45, .4))).toFixed(3)})`; E.rays.style.transform = `rotate(${(e * 9).toFixed(1)}deg)`
      for (const w of ways) { const mine = w.dataset.w === c.way, on = mine ? out(part(e, A.pick, .3)) : 0, dim = mine ? 0 : part(e, A.pick, .3), hitb = mine ? Math.sin(Math.PI * part(e, A.press, .3)) : 0; w.style.setProperty('--on', on.toFixed(3)); w.style.opacity = (1 - .5 * dim).toFixed(3); w.style.transform = `scale(${(1 + .06 * on - .13 * hitb).toFixed(3)})` } }
    if (sent) { const r = e - A.sent; waves.forEach((w, i) => { w.style.transform = `scaleY(${mix(.12, 1, part(r, .2 + i * .035, .18) * (r > 1.35 ? .8 : .55 + .45 * Math.abs(Math.sin(r * 8 + i)))).toFixed(3)})` }); for (const b of bubs) if (b.style.display !== 'none') { const x = back(part(r, .3, .4)); b.style.transform = `scale(${mix(.86, 1, x).toFixed(3)})`; b.style.opacity = part(r, .3, .2).toFixed(3); $$('.cs-lines i', b).forEach((l, i) => { l.style.transform = `scaleX(${out(part(r, .45 + i * .15, .25)).toFixed(3)})` }); $('u', b).style.opacity = part(r, .95, .15).toFixed(2) } }
    // what ties the card to the film
    const tie = e < 0 ? 0 : soft(part(e, A.shift, .3)) * (1 - soft(part(e, A.sent + .1, .4))); show(E.brace, 1 - tie); E.beam.style.opacity = (1 - tie * .55).toFixed(3)
    const pickd = part(e, A.pick, .3), th = e < 0 ? 0 : Math.max(part(e, A.shift + .5, .25) * (1 - part(e, A.back - .1, .2)), pickd * (1 - part(e, A.sent + .15, .25))); show(E.thread, th)
    if (th > 0) { const btn = e > A.back + .1, x = btn ? 417 + 91 * WAYS.indexOf(c.way!) : 330, col = btn ? TONE.even : TONE.bad, d = `M${x} 2V${btn ? 30 : 34}q0 16 ${x > 375 ? -16 : 16} 16H${x > 375 ? 391 : 359}q${x > 375 ? -16 : 16} 0 ${x > 375 ? -16 : 16} 16V96`; for (const q of [E.th0, E.th1]) { q.setAttribute('d', d); q.style.stroke = `rgb(${rgb(col)}${q === E.th0 ? ' / .55' : ''})` } E.th1.style.strokeDashoffset = (btn ? 14 - 114 * part(e, A.press + .05, .4) : -((e * 80) % 100)).toFixed(1); E.th1.style.stroke = '#fff'; E.th2.setAttribute('cx', `${x}`); E.th2.setAttribute('cy', '4'); E.th2.style.fill = `rgb(${rgb(col)})` }
    // the frame in the centre
    rings.forEach((r, i) => { const q = hit && e > -.1 && e < A.shift ? part((e + .1 - i * .42) % .9 < 0 ? 0 : (e + .1 - i * .42) % .9, 0, .9) : e >= A.sent ? part(e, A.sent + .1 + i * .22, .8) : 0; r.style.opacity = (q > 0 && q < 1 ? .7 * (1 - q) : 0).toFixed(3); r.style.transform = `scale(${(1 + q * .3).toFixed(3)})` })
    E.halo.style.opacity = (e < 0 ? 0 : pickd * (1 - sent)).toFixed(3)
    const pop = hit ? (goes ? mix(.4, 1, back(part(e, A.sent + .05, .45))) : mix(.5, 1, back(part(since, .1, .35))) + (e > 0 && e < A.shift ? .07 * Math.sin(e * 9) : 0)) : 1; E.big.style.transform = `scale(${pop.toFixed(3)})`; for (const h of $$('.cs-hand', E.big)) h.style.transform = `rotate(${(goes ? 360 * out(part(e, A.sent + .1, 1.2)) : 0).toFixed(1)}deg)`
    const jolt = hit && e > -STOP && e < .5 ? Math.sin((e + STOP) * 22) * 5 * (1 - part(e, -STOP, .9)) : 0; E.now.style.transform = `translate3d(${u(-jolt)},0,0)`
  }
  seek(0); return { seek, T, LOOP }
}

