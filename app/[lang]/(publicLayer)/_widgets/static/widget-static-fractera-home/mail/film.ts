// @local — the clock of the film «matters and letters» (Roma to the core, Telegram 2527, 2537, 2541): no library, `seek` draws any second. Three stories in one chat: a letter makes a
// matter, a matter sends a letter, a letter makes a matter again. A light runs along the wire, the pressed key turns yellow, an answered card folds into a narrow row. The clock goes 0…T, and
// T is the same picture as 0.
import type { Film } from "../film-stage/films"
import type { MailFilmWords } from "../words"
import { drawing } from "./markup"
import "./film.css"

export { PICTURES } from "./markup"
const T = 54.8, LOOP = 0
/** the seconds of every event; a pressed key is yellow for two seconds, then the next screen is there */
const K = {
  l0: 1.2, l0go: 1.9, g0: 2.8, pg0: 4.5, a: 6.3, pa: 8.7, a2: 10.7, type: 11.6, sent: 13.7, aOff: 15, g0s: 15.5, f0go: 15.6, m0: 16.2, f0: 16.4, m0s: 19.4,
  ask: 20.3, f1: 21.3, f1go: 21.9, m1: 22.7, pm1: 24.8, b: 26.6, pb: 29.2, b2: 31.2, bOff: 33.4, m1s: 33.9, l1go: 34, l1: 34.8,
  l2: 36.2, l2go: 36.8, g1: 37.6, pg1: 39.3, c: 41.1, pc: 43, cOff: 45, g1s: 45.5, f2go: 45.6, m2: 46.2, f2: 46.4, m2s: 49, all: 50.3, end: 53.9,
}
const RUN = 0.85
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (t: number, a: number, d: number) => clamp((t - a) / d), soft = (x: number) => x * x * (3 - 2 * x), out = (x: number) => 1 - (1 - x) ** 3, back = (x: number) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2, mix = (a: number, b: number, k: number) => a + (b - a) * k
/** the clock of the phone */
const CLOCK: [number, string][] = [[0, '10:47'], [K.g0, '10:48'], [K.a2, '10:49'], [K.sent, '10:50'], [K.m0, '10:51'], [K.m0s, '10:52'], [K.ask, '12:10'], [K.m1, '12:11'], [K.b, '12:12'], [K.b2, '12:13'], [K.g1, '14:31'], [K.c, '14:32'], [K.m2, '14:33'], [K.m2s, '14:34']]

export function mount(box: HTMLElement, L: MailFilmWords): Film {
  box.innerHTML = drawing(L)
  type El = HTMLElement
  const $ = (s: string, r: Element = box) => r.querySelector(s) as El, $$ = (s: string, r: Element = box) => [...r.querySelectorAll(s)] as El[], show = (e: El, o: number) => { e.style.opacity = o.toFixed(3); e.style.visibility = o < 0.004 ? 'hidden' : 'visible' }
  const its = $$('.m-it'), room = $('.m-room'), feed = $('.m-feed'), sheets = $$('.m-sheet'), clock = $('.m-clock'), tg = $('.t-tg')
  const typed = $('.a-typed'), hint = $('.a-hint'), carets = $$('.a-in u'), caret = carets[0]!, send = $('.a-send'), mine = $('.a-mine'), text = [...L.cake.note], steps = sheets.slice(0, 2).map((s) => $$('.a-step', s))
  const wires = new Map($$('.m-wires g').map((g) => { const path = g.querySelector('.m-w1') as unknown as SVGPathElement, len = path.getTotalLength(); return [g.dataset.w ?? '', { g, path, len, light: g.querySelector('.m-w2') as unknown as SVGPathElement, spark: g.querySelector('.m-spark') as unknown as SVGCircleElement, port: g.querySelector('.m-port') as unknown as SVGCircleElement }] }))
  const things = new Map($$('.m-thing').map((e) => [e.dataset.t ?? '', e]))
  const cards = its.filter((e) => e.dataset.kind === 'card').map((e) => ({ e, card: $('.m-card', e), slim: $('.m-slim', e), key: $('.m-key', e) })), order = new Map(cards.map((c, i) => [c.e, i]))
  let H: number[] = [], S: number[] = [], view = 0, own = 38
  carets.slice(1).forEach((c) => c.remove())
  const measure = () => { H = its.map((e) => ((e.querySelector('.m-card') as El | null) ?? (e.firstElementChild!.firstElementChild as El)).offsetHeight); S = cards.map((c) => c.slim.offsetHeight); view = room.clientHeight; mine.style.height = ''; own = mine.offsetHeight }
  measure()
  // when each piece of the chat comes, when a card folds, when its key is pressed (the first and the last matter are not opened)
  const COME = [-9, K.g0, K.m0, K.ask, K.m1, K.g1, K.m2], FOLD = [K.g0s, K.m0s, K.m1s, K.g1s, K.m2s], PRESS = [K.pg0, 999, K.pm1, K.pg1, 999]
  /** a light on a wire: `from` — the second it starts, `inward` — towards the phone */
  const LIGHT: Record<string, [from: number, inward: boolean]> = { r0: [K.l0go, true], l0: [K.f0go, false], l1: [K.f1go, true], r1: [K.l1go, false], r2: [K.l2go, true], l2: [K.f2go, false] }
  const RISE: Record<string, number> = { r0: K.l0, l0: K.f0, l1: K.f1, r1: K.l1, r2: K.l2, l2: K.f2 }
  /** a key under a finger */
  const press = (e: El, t: number, at: number) => { const on = part(t, at, 0.18) * (1 - part(t, at + 2.2, 0.3)), dip = Math.sin(Math.PI * part(t, at, 0.34)); e.style.setProperty('--on', on.toFixed(3)); e.style.transform = `scale(${(1 - 0.05 * dip).toFixed(3)})` }

  function seek(t: number) {
    t = clamp(t, 0, T)
    const bye = soft(part(t, K.end, 0.8)), stay = 1 - bye
    let now = CLOCK[0]![1]; for (const [at, w] of CLOCK) if (t >= at) now = w
    if (bye > 0.5) now = CLOCK[0]![1]
    if (clock.textContent !== now) clock.textContent = now
    // folders and letters
    for (const [id, e] of things) {
      const at = RISE[id] ?? 0, x = part(t, at, 0.6), left = id[0] === 'l', bob = Math.sin(t * 1.1 + (id.charCodeAt(1) - 48) * 1.9 + (left ? 0 : 1.2)) * 4 * x
      show(e, clamp(x * 2.2) * stay)
      e.style.transform = `translate3d(${((left ? -46 : 46) * (1 - out(x))).toFixed(2)}px,${bob.toFixed(2)}px,0) scale(${mix(0.6, 1, back(x)).toFixed(4)})`
    }
    // wires and lights
    for (const [id, w] of wires) {
      const [from, inward] = LIGHT[id]!, on = part(t, from - 0.35, 0.35) * stay, all = part(t, K.all, 1.6), one = part(t, from, RUN), run = t >= K.all ? (all > 0 && all < 1 ? all : -1) : one > 0 && one < 1 ? soft(one) : -1
      w.g.style.opacity = on.toFixed(3)
      const lit = part(t, from + RUN * 0.6, 0.5); w.path.style.strokeOpacity = mix(0.25, 0.95, lit).toFixed(3); w.port.style.opacity = lit.toFixed(3)
      const live = run >= 0; w.spark.style.opacity = live ? '1' : '0'; w.light.style.opacity = live ? '1' : '0'
      if (live) {
        // the path is drawn from the thing to the phone; a light that leaves the phone runs it backwards
        const k = inward ? run : 1 - run, tail = 34, p = w.path.getPointAtLength(k * w.len); w.spark.setAttribute('cx', p.x.toFixed(2)); w.spark.setAttribute('cy', p.y.toFixed(2))
        w.light.style.strokeDasharray = `${tail} 999`; w.light.style.strokeDashoffset = (-(inward ? k * w.len - tail : k * w.len)).toFixed(2)
      }
      const hit = Math.sin(Math.PI * part(t, from + (inward ? RUN - 0.1 : -0.1), 0.5)); w.port.setAttribute('r', (4.5 + 5 * hit).toFixed(2))
    }
    // the chat: it stands on the bar, as in Telegram
    let total = 0
    its.forEach((e, i) => {
      const x = out(part(t, COME[i]!, 0.5)) * (i ? stay : 1), ci = order.get(e); let h = H[i]!
      if (ci !== undefined) {
        const c = cards[ci]!, f = soft(part(t, FOLD[ci]!, 0.6)); h = mix(h, S[ci]!, f); show(c.card, 1 - clamp(f * 1.7)); show(c.slim, clamp(f * 2 - 0.8)); c.card.style.clipPath = f > 0 ? `inset(0 -8px ${(H[i]! - h).toFixed(1)}px -8px)` : ''
        press(c.key, t, PRESS[ci]!)
      }
      e.style.height = `${((h + 7) * x).toFixed(2)}px`; show(e, i ? x : 1); (e.firstElementChild as El).style.transform = `translateY(${(16 * (1 - x)).toFixed(1)}px)`
      total += (h + 7) * x
    })
    feed.style.transform = `translateY(${(view - total).toFixed(2)}px)`
    // the Mini App over the chat
    const span: [number, number][] = [[K.a, K.aOff], [K.b, K.bOff], [K.c, K.cOff]], up = span.map(([a, z]) => soft(part(t, a, 0.5)) * (1 - soft(part(t, z, 0.45))))
    sheets.forEach((s, i) => { s.style.transform = `translateY(${(101 * (1 - up[i]!)).toFixed(2)}%)`; s.style.visibility = up[i]! > 0.002 ? 'visible' : 'hidden' })
    tg.style.setProperty('--dim', Math.max(...up).toFixed(3))
    steps.forEach((two, i) => { const x = soft(part(t, i ? K.b2 : K.a2, 0.45)); show(two[0]!, 1 - x); two[0]!.style.transform = `translateY(${(-26 * x).toFixed(1)}px)`; show(two[1]!, x); two[1]!.style.transform = `translateY(${(26 * (1 - x)).toFixed(1)}px)` })
    press($('.m-key', sheets[0]!), t, K.pa); press($('.m-key', sheets[1]!), t, K.pb); press($('.m-key', sheets[2]!), t, K.pc)
    // the person writes in the matter
    const n = t >= K.sent ? 0 : Math.round(part(t, K.type, 1.7) * text.length); typed.textContent = text.slice(0, n).join(''); hint.style.display = n ? 'none' : ''; caret.style.opacity = t > K.type - 0.4 && t < K.sent && Math.floor(t * 2.4) % 2 ? '1' : '0'
    send.style.transform = `scale(${(1 - 0.16 * Math.sin(Math.PI * part(t, K.sent - 0.15, 0.3))).toFixed(3)})`
    const x = out(part(t, K.sent, 0.4)); mine.style.height = `${(x * own).toFixed(1)}px`; show(mine, x)
  }
  seek(0)
  return { seek, T, LOOP, measure }
}
