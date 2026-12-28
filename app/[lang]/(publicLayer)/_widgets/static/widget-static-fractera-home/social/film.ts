// @local — the clock of the film «content and social networks» (Roma to the core, Telegram 2825): no library, `seek` draws any second. A network asks for a post, the light runs through the node to the publisher (the skeleton),
// to the generator (the picture appears from top to bottom), back to the publisher (the picture takes its place) and to the phone (the post in the place of the logo). LinkedIn, YouTube, Instagram, and again; when a post
// appears, the oldest one gives its place back to the logo. Three calm posts, then a circle of fifteen that never stops: the calm three are the last three of the circle, so its end is its beginning.
import { CX, CY, drawing, SHOTS, T1, T2, type SocialFilmWords } from "./markup"
import "./film.css"

export { PICTURES } from "./markup"
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), soft = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k) }, out = (x: number) => 1 - (1 - clamp(x)) ** 3, mix = (a: number, b: number, k: number) => a + (b - a) * k, part = (t: number, from: number, long: number) => clamp((t - from) / long)
const INTRO = 3, CALM = 9, FAST = 6, N = 15
/** the phones stand LinkedIn, Instagram, YouTube; the turns go LinkedIn, YouTube, Instagram */
const TURN = [0, 2, 1]
/** where the runner stands across each photograph (0…1): a place that shows only a part of it keeps him in the middle; `RATIO` — of the photographs */
const AIM = [0.52, 0.5, 0.58, 0.51, 0.5, 0.52, 0.47, 0.5, 0.5, 0.66, 0.47, 0.54, 0.68, 0.5, 0.5], RATIO = 1.47
type Post = { at: number; D: number; phone: number; shot: number }
const POSTS: Post[] = Array.from({ length: 3 + N + 1 }, (_, i) => ({ at: i < 3 ? INTRO + i * CALM : INTRO + 3 * CALM + (i - 3) * FAST, D: i < 3 ? CALM : FAST, phone: TURN[i % 3]!, shot: (i + N - 3) % N }))
const LOOP = INTRO + 3 * CALM, T = LOOP + N * FAST
/** the life of one post in the seconds of the calm pace: the trips of the light — when, there, which wire (0 publisher, 1 generator, 2 the phone), whether it runs towards the node */
const TRIPS = [[0.6, 1.1, 2, 1], [1.25, 1.75, 0, 0], [2.65, 3.1, 0, 1], [3.2, 3.7, 1, 0], [5.3, 5.7, 1, 1], [5.8, 6.2, 0, 0], [6.9, 7.3, 0, 1], [7.4, 7.9, 2, 0]] as const
const ARRIVE = [1.1, 3.1, 5.7, 7.3], POST_AT = 7.9
type Keys = readonly (readonly [number, number])[]
const PHONE: Keys = [[0, 1], [0.6, 1.42], [1.7, 1.42], [2.6, 1.2], [7.2, 1.2], [7.8, 1.42], [8.4, 1.42], [9, 1]]
const run = (k: Keys, t: number) => { let i = 0; while (i < k.length && k[i]![0] <= t) i++; if (!i) return k[0]![1]; if (i === k.length) return k[i - 1]![1]; const [a, x] = k[i - 1]!, [b, y] = k[i]!; return mix(x, y, soft((t - a) / (b - a))) }
/** a flash: up at once, down slowly */
const flash = (t: number, at: number, up = 0.2, down = 1.1) => clamp((t - at) / up) * (1 - soft((t - at - up) / down))
/** lit from `a` to `b` */
const lit = (t: number, a: number, b: number) => soft(part(t, a, 0.3)) * (1 - soft(part(t, b, 0.5)))

export function mount(box: HTMLElement, L: SocialFilmWords) {
  box.innerHTML = drawing(L)
  const all = <E extends Element = HTMLElement>(s: string, r: Element = box) => [...r.querySelectorAll(s)] as unknown as E[], one = <E extends Element = HTMLElement>(s: string, r: Element = box) => r.querySelector(s) as unknown as E
  const wires = all<SVGPathElement>(".c-net > path"), mini = one(".c-mini"), pads = all(".c-pad"), phones = all(".c-phone"), glow = (e: Element) => one(".c-glow", e)
  const pulses = all<SVGGElement>(".c-pulse").map((g) => ({ g, after: one<SVGPathElement>(".c-after", g), tails: ([[".c-t3", 130], [".c-t2", 76], [".c-t1", 38]] as const).map(([s, l]) => ({ e: one<SVGPathElement>(s, g), l })), dots: all<SVGCircleElement>("circle", g) }))
  const paper = one(".c-paper"), hole = one(".c-hole"), slot = one<HTMLImageElement>(".c-hole img"), frame = one<SVGElement>(".c-frame"), bars = all(".c-white > .c-bar"), shot = one(".c-shot"), made = one<HTMLImageElement>(".c-shot img"), line = one(".c-make s")
  const screens = phones.map((p) => ({ logo: one(".c-logo", p), post: one(".c-post", p), pic: one<HTMLImageElement>(".c-pic img", p) })), call = { dot: one<SVGElement>(".c-call circle"), path: one<SVGElement>(".c-call path"), text: one<SVGElement>(".c-call text") }
  const show = (e: HTMLElement | SVGElement, o: number) => { e.style.opacity = o.toFixed(3); e.style.visibility = o > 0.002 ? "visible" : "hidden" }, put = (e: HTMLImageElement, i: number, ratio: number) => { if (e.dataset.i !== `${i}`) { const c = Math.min(0.99, ratio / RATIO); e.dataset.i = `${i}`; e.src = SHOTS[i]!; e.style.objectPosition = `${(100 * clamp((AIM[i]! - c / 2) / (1 - c))).toFixed(1)}% 50%` } }

  function seek(time: number) {
    const now = clamp(time, 0, T)
    let n = 0; while (n < POSTS.length - 1 && POSTS[n + 1]!.at <= now) n++
    const p = POSTS[n]!, t = now < INTRO ? -1 : ((now - p.at) / p.D) * CALM
    // the node
    const hit = Math.max(...ARRIVE.map((a) => flash(t, a - 0.04))), z = 1 + 0.11 * hit
    mini.style.transform = `scale(${z.toFixed(4)})`; glow(mini).style.opacity = (0.35 + 0.65 * hit).toFixed(3)
    // the publisher: the skeleton, the picture in its place, the finished post leaves
    const bone = soft(part(t, 1.75, 0.35)), gone = soft(part(t, 7, 0.5)), g1 = Math.max(lit(t, 1.7, 2.7), lit(t, 6.1, 6.9)), s1 = 1 + 0.045 * g1, g2 = lit(t, 3.6, 5.3), s2 = 1 + 0.045 * g2
    pads[0]!.style.transform = `scale(${s1.toFixed(4)})`; pads[1]!.style.transform = `scale(${s2.toFixed(4)})`; glow(pads[0]!).style.opacity = g1.toFixed(3); glow(pads[1]!).style.opacity = g2.toFixed(3)
    paper.style.opacity = (bone * (1 - gone)).toFixed(3); show(hole, bone * (1 - gone)); hole.style.transform = `translateY(${(-14 * (1 - bone) - 26 * gone).toFixed(1)}px)`; hole.style.backgroundPositionX = `${(100 - ((t * 60) % 100)).toFixed(1)}%`
    bars.forEach((b, i) => { const x = out(part(t, 2 + i * 0.09, 0.4)); show(b, x * (1 - gone)); b.style.transform = `translateY(${(-26 * gone).toFixed(1)}px) scaleX(${x.toFixed(3)})` })
    const land = out(part(t, 6.2, 0.5)); show(slot, land); slot.style.transform = `scale(${mix(1.18, 1, land).toFixed(4)})`; show(frame, 1 - land); if (t > 6) put(slot, p.shot, 1.43)
    // the generator: from top to bottom, a bright strip between what is ready and what is empty
    const pic = clamp((t - 3.75) / 1.45), leave = soft(part(t, 8.2, 0.6)), was = POSTS[Math.max(0, n - 1)]!
    put(made, t >= 0 ? p.shot : was.shot, 0.76); shot.style.clipPath = `inset(0 0 ${(100 - 100 * pic).toFixed(2)}% 0)`; show(shot, pic > 0 ? 1 - leave : 0); line.style.transform = `translateY(${(284 * pic).toFixed(1)}px)`; show(line, pic > 0 && pic < 1 ? 1 : 0)
    // the phones: the one at work grows and moves its neighbours aside
    const size = [1, 1, 1]; if (t >= 0) size[p.phone] = run(PHONE, t)
    const high = size.map((s) => 270 * s), gap = (1032 - high.reduce((a, b) => a + b, 0)) / 2; let top = 12
    const place = high.map((h, i) => { const y = top + h / 2; top += h + gap; return { x: 792 - 34 * (size[i]! - 1), y, w: 124.6 * size[i]!, h } })
    place.forEach((q, i) => {
      const e = phones[i]!, s = q.h / 416, me = i === p.phone && t >= 0
      e.style.transform = `translate(${(q.x - q.w / 2).toFixed(2)}px,${(q.y - q.h / 2).toFixed(2)}px) scale(${s.toFixed(4)})`; glow(e).style.opacity = me ? Math.max(lit(t, 0.1, 1.2), 0.42 * lit(t, 0.1, 7.6), lit(t, POST_AT - 0.1, 8.3)).toFixed(3) : "0"
      // the last post on this phone, until the second one after it has appeared
      let x = 0; for (let j = Math.min(n, POSTS.length - 1); j >= 0; j--) { const a = POSTS[j]!; if (a.phone !== i) continue; const on = a.at + (POST_AT / CALM) * a.D; if (now < on) continue; const next = POSTS[j + 2], off = next ? next.at + (POST_AT / CALM) * next.D : Infinity; x = out((now - on) / (0.5 * a.D / CALM)) * (1 - soft((now - off) / 0.4)); if (x > 0) put(screens[i]!.pic, a.shot, [1.18, 1, 1.6][i]!); break }
      show(screens[i]!.post, x); screens[i]!.post.style.transform = `translateY(${(26 * (1 - x)).toFixed(1)}px)`; show(screens[i]!.logo, 1)
    })
    // the wires follow the devices
    const ax = 138 + 118 * s1, bx = 138 + 118 * s2, side = 82 * z, q = place.map((v) => [v.x - v.w / 2, v.y] as const)
    const D = [`M${ax} ${T1 + 40}C${ax + 74} ${T1 + 40} ${CX - 130} ${CY - 8} ${CX - side} ${CY - 8}`, `M${bx} ${T2 - 40}C${bx + 74} ${T2 - 40} ${CX - 130} ${CY + 12} ${CX - side} ${CY + 12}`, ...q.map(([x, y], i) => { const to = CY + [-12, 2, 16][i]!; return `M${x.toFixed(1)} ${y.toFixed(1)}C${(x - 88).toFixed(1)} ${y.toFixed(1)} ${CX + 140} ${to} ${(CX + side).toFixed(1)} ${to}` })]
    const wake = soft(part(now, 0.3, 0.8)); wires.forEach((w, i) => { w.setAttribute("d", D[i]!); w.style.opacity = (0.6 * wake).toFixed(3) })
    // the light on the wires: the running one and the glow of the one before
    const live = TRIPS.filter(([a, b]) => t >= a && t < b + 0.55).slice(-2)
    pulses.forEach((u, i) => {
      const trip = live[i]; if (!trip) { u.g.style.opacity = "0"; return }
      const [a, b, wire, inward] = trip, d = D[wire === 2 ? 2 + p.phone : wire]!, x = soft((t - a) / (b - a)), left = 1 - clamp((t - b) / 0.12); u.g.style.opacity = "1"
      u.after.setAttribute("d", d); u.after.style.opacity = (0.8 * x * (1 - clamp((t - b) / 0.5))).toFixed(3)
      const len = u.after.getTotalLength(), head = (inward ? x : 1 - x) * len, at = u.after.getPointAtLength(head)
      for (const { e, l } of u.tails) { const cut = Math.min(l, x * len); e.setAttribute("d", d); e.style.strokeDasharray = `${cut.toFixed(1)} 9999`; e.style.strokeDashoffset = (-(inward ? head - cut : head)).toFixed(1); e.style.visibility = left > 0 && cut > 0.5 ? "visible" : "hidden" }
      for (const c of u.dots) { c.setAttribute("cx", at.x.toFixed(1)); c.setAttribute("cy", at.y.toFixed(1)); c.style.opacity = left.toFixed(2) }
    })
    const draw = soft(part(now, 0.7, 0.9)); show(call.dot, part(now, 0.6, 0.2)); call.path.style.strokeDashoffset = (1 - draw).toFixed(3); show(call.path, draw > 0 ? 1 : 0); show(call.text, soft(part(now, 1.3, 0.5)))
  }
  seek(0)
  return { seek, T, LOOP }
}
