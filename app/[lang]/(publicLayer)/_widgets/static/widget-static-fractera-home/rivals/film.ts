// @local — the clock of the film «competitors» (Roma to the core, Telegram 2831): no library, `seek` draws any second. A laptop with a rival's site; «analyse my competitor», a line of light reads the four screens, the agent
// keeps them; the laptop doubles, a clock runs, the right one changes; «what's new?», the light reads it again, and the three answers come one by one while both laptops show the two numbers side by side. A closed circle.
import { drawing, LAP_W, PAGE, type RivalsFilmWords } from "./markup"
import "./film.css"

export { PICTURES } from "./markup"
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), soft = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k) }, calm = (x: number) => { const k = clamp(x); return k * k * k * (k * (6 * k - 15) + 10) }, out = (x: number) => 1 - (1 - clamp(x)) ** 3, mix = (a: number, b: number, k: number) => a + (b - a) * k
/** softly from `a`, `long` seconds */
const go = (t: number, a: number, long: number) => soft((t - a) / long), lit = (t: number, a: number, b: number, up = 0.4, down = 0.5) => go(t, a, up) * (1 - go(t, b, down))
const T = 51, HOME = 48.1
/** when each message comes, and how long its large twin stays */
const SAY = [[5, 2.9], [17.6, 3], [26.6, 2.6], [34.4, 3], [37.7, 3.4], [41.4, 3.4], [45, 3.5]] as const
const DAY = 25.4
/** the light over the screens: the first reading, the second and quicker one — start, step, the run of the line, the scroll */
const READ = [{ dark: 7, from: 7.6, step: 2.4, run: 1.35, roll: 0.8 }, { dark: 28.9, from: 29.4, step: 1.2, run: 0.72, roll: 0.42 }] as const
type Moves = readonly (readonly [number, number, number])[]
/** which screen each laptop shows: when, how long the page rolls, to which screen */
const ROLL: [Moves, Moves] = [
  [...[1, 2, 3].map((n) => [7.6 + 2.4 * (n - 1) + 1.45, 0.8, n] as const), [16.4, 0.9, 0], [37, 0.7, 1], [40.8, 0.6, 2], [44.4, 0.6, 3], [HOME, 0.9, 0]],
  [...[1, 2, 3].map((n) => [29.4 + 1.2 * (n - 1) + 0.75, 0.42, n] as const), [37, 0.7, 1], [40.8, 0.6, 2], [44.4, 0.6, 3]],
]
const where = (m: Moves, t: number) => { let at = 0; for (const [a, long, to] of m) at = mix(at, to, go(t, a, long)); return at }

export function mount(box: HTMLElement, L: RivalsFilmWords) {
  box.innerHTML = drawing(L)
  const all = <E extends Element = HTMLElement>(s: string, r: Element = box) => [...r.querySelectorAll(s)] as unknown as E[], one = <E extends Element = HTMLElement>(s: string, r: Element = box) => r.querySelector(s) as unknown as E
  const laps = all(".r-lap").map((e, i) => ({ e, glow: one(".r-glow", e), rolls: all(".r-roll", e), dark: all(".r-dark u", e), line: one(".r-fit > s", e), marks: all(i ? ".r-hot" : ".r-was", e) })), fresh = one(".r-new"), dusk = one(".r-dusk")
  const clock = one<SVGElement>(".r-clock"), hour = one<SVGElement>(".r-hour"), minute = one<SVGElement>(".r-minute"), trail = one<SVGElement>(".r-trail"), phone = one(".r-phone"), bubs = all(".r-bub"), pushes = all(".r-push")
  const calls = [".r-one", ".r-two-c"].map((s) => { const g = one<SVGElement>(s); return { g, dot: one<SVGElement>("circle", g), path: one<SVGElement>("path", g), text: one<SVGElement>("text", g) } })
  const show = (e: HTMLElement | SVGElement, o: number) => { e.style.opacity = o.toFixed(3); e.style.visibility = o > 0.002 ? "visible" : "hidden" }
  const COME = SAY.map(([a]) => a as number); COME.splice(2, 0, DAY)
  let high: number[] = []
  const measure = () => { high = bubs.map((b) => b.offsetHeight + 7); for (const c of calls) c.path.setAttribute("d", c.path.getAttribute("d")!.replace(/H.*/, `H${(+c.text.getAttribute("x")! + (c.text as unknown as SVGTextElement).getComputedTextLength() + 4).toFixed(1)}`)) }

  function seek(time: number) {
    const t = clamp(time, 0, T)
    // the laptops: a large one, up and smaller, two of them, and one large again
    const less = go(t, 2.4, 1.5) * (1 - go(t, HOME + 0.7, 1.6)), apart = calm((t - 20.8) / 1.4) * (1 - go(t, HOME + 0.3, 1.2)), pair = t > 20.8 ? 1 - go(t, HOME - 0.3, 0.6) : 0, w = mix(872, 436, less), y = mix(196, 112, less)
    const glow = [Math.max(0.85 * (1 - go(t, 2.4, 1)), lit(t, 6.9, 17), 0.85 * go(t, HOME + 1.4, 1.2)), Math.max(lit(t, 28.8, 34.2), lit(t, 37.4, HOME - 0.6))]
    laps.forEach((l, i) => {
      const x = 450 + (i ? 229 : -229) * apart; l.e.style.transform = `translate(${(x - w / 2).toFixed(2)}px,${y.toFixed(2)}px) scale(${(w / LAP_W).toFixed(5)})`; show(l.e, i ? pair : 1); show(l.glow, glow[i]!)
      const at = where(ROLL[i as 0 | 1], t); for (const r of l.rolls) r.style.transform = `translateY(${(-PAGE * at).toFixed(2)}px)`
      // the screens go dark, a line of light opens each from top to bottom
      const R = READ[i as 0 | 1], dim = go(t, R.dark, 0.45); let run = -1
      l.dark.forEach((u, k) => { const a = R.from + k * R.step, open = clamp((t - a) / R.run); show(u, open < 1 ? dim : 0); u.style.clipPath = `inset(${(100 * open).toFixed(2)}% 0 0 0)`; if (open > 0 && open < 1) run = open })
      l.line.style.transform = `translateY(${(PAGE * run).toFixed(1)}px)`; show(l.line, run >= 0 ? Math.min(1, run * 12, (1 - run) * 12) : 0)
      l.marks.forEach((m, k) => { const from = SAY[4 + k]?.[0] ?? 99, on = lit(t, from, k === 2 ? HOME - 0.6 : from + 3.1, 0.5, 0.4); show(m, on); m.style.transform = `scale(${mix(0.86, 1, out((t - from) / 0.5)).toFixed(3)})` })
    })
    show(fresh, go(t, 23.4, 1.7)); dusk.style.opacity = (0.55 + 0.45 * less).toFixed(3)
    // the clock: three turns, faster and slower again
    const tick = lit(t, 21.7, HOME - 0.5), spun = 3 * calm((t - 22.3) / 3.6), speed = Math.min(1, 1.6 * Math.max(0, calm((t + 0.09 - 22.3) / 3.6) - calm((t - 0.09 - 22.3) / 3.6)) * 10), arc = 150 * speed, a0 = ((360 * spun - 60 - arc) * Math.PI) / 180, a1 = ((360 * spun - 60) * Math.PI) / 180, p = (a: number) => `${(50 + 41 * Math.cos(a)).toFixed(2)} ${(50 + 41 * Math.sin(a)).toFixed(2)}`
    show(clock, tick); clock.style.transform = `scale(${(mix(0.6, 1, out((t - 21.7) / 0.5)) * (1 + 0.1 * speed)).toFixed(3)})`; minute.setAttribute("transform", `rotate(${(30 + 360 * spun).toFixed(2)} 50 50)`); hour.setAttribute("transform", `rotate(${(212.5 + 30 * spun).toFixed(2)} 50 50)`); trail.setAttribute("d", `M50 50L${p(a0)}A41 41 0 0 1 ${p(a1)}z`); trail.style.opacity = (0.3 * speed).toFixed(3)
    // the phone and its chat: a new message moves the others up
    const up = go(t, 2.8, 1.1) * (1 - go(t, HOME - 0.1, 0.8)); show(phone, up); phone.style.transform = `translateY(${(150 * (1 - up)).toFixed(1)}px)`
    let under = 0; for (let i = bubs.length - 1; i >= 0; i--) { const k = out((t - COME[i]!) / 0.45); bubs[i]!.style.transform = `translateY(${(-under + 16 * (1 - k)).toFixed(2)}px)`; show(bubs[i]!, k); under += high[i]! * k }
    // the same words large on the right: they come out of the phone, stay to be read, rise and melt away
    pushes.forEach((e, i) => { const [a, long] = SAY[i]!, x = out((t - a - 0.12) / 0.5), off = go(t, a + long - 0.95, 0.95); show(e, x * (1 - off)); e.style.transform = `translate(${(-90 * (1 - x)).toFixed(1)}px,${(-150 * off).toFixed(1)}px) scale(${mix(0.72, 1, x).toFixed(4)})` })
    calls.forEach((c, i) => { const a = 4 + 0.35 * i, gone = 1 - go(t, HOME - 0.5, 0.5), d = go(t, a + 0.1, 0.8); show(c.dot, go(t, a, 0.2) * gone); c.path.style.strokeDashoffset = (1 - d).toFixed(3); show(c.path, d > 0 ? gone : 0); show(c.text, go(t, a + 0.5, 0.5) * gone); if (!i) c.g.setAttribute("transform", `translate(${(229 * (1 - apart)).toFixed(2)} 0)`) })
  }
  measure(); seek(0); document.fonts.ready.then(measure)
  return { seek, T, LOOP: 0, measure }
}
