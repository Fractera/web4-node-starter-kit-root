// @local — the clock of that scene (Roma to the core, Telegram 2425, 2436, 2552): no library, `seek` draws any second. The order and the times are those of the film of the home: the tablet's
// list runs to a name, its button turns orange, the phone jumps and gets its callout; the next press puts it down. Once, then it stands on the calm scene.
import type { Film } from "../film-stage/films"
import type { TeamSceneWords } from "./words"
import { GEO } from "./geo"
import { CALLS, drawing, LIST } from "./markup"
import "./film.css"

export { PICTURES } from "./markup"
const JUMPS = [2, 5, 9, 14], PRESS = JUMPS.map((_, i) => 4.3 + i * 3.3), OUT = PRESS[3]! + 3, T = OUT + 3.4
const DROP = JUMPS.map((_, i) => PRESS[i + 1] ?? OUT + 2.2)
const clamp = (x: number) => Math.min(1, Math.max(0, x)), soft = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k) }
/** up with a small swing over the top */
const swing = (x: number) => { const t = clamp(x) - 1; return 1 + 2.35 * t * t * t + 1.35 * t * t }
const AT: Record<string, number> = { core: 0.5, pult: 2, p2: PRESS[0]! + 0.72, p5: PRESS[1]! + 0.72, p9: PRESS[2]! + 0.72, p14: PRESS[3]! + 0.72 }
const OFF: Record<string, number> = { p2: PRESS[1]! - 0.05, p5: PRESS[2]! - 0.05, p9: PRESS[3]! - 0.05 }

export function mount(box: HTMLElement, L: TeamSceneWords): Film {
  box.innerHTML = drawing(L)
  const $ = (s: string, r: Element = box) => r.querySelector(s) as HTMLElement & SVGElement
  const phones = JUMPS.map((n) => ({ ...GEO.jump[n]!, body: $(`[data-p="p-${n}"]`), under: $(`[data-p="under-${n}"]`) }))
  phones.forEach((p, i) => { const [x, y] = GEO.rect[`p-${JUMPS[i]}`]!; p.body.style.transformOrigin = `${p.mid[0] - x}px ${p.mid[1] - y}px` })
  const list = $(".l-list"), keys = JUMPS.map((n) => box.querySelectorAll(".l-row")[n - 1] as HTMLElement)
  const calls = CALLS.map(({ key }) => { const g = $(`[data-c="${key}"]`); return { key, g, up: $(".l-up", g), shelf: $(".l-shelf", g), dot: $("circle", g), text: $("text", g) } })
  const max = LIST.rows * LIST.row - (LIST.h - LIST.head), stops = JUMPS.map((n) => Math.min(max, Math.max(0, (n - 1) * LIST.row - (LIST.h - LIST.head - LIST.row) * 0.42)))

  function seek(t: number) {
    let y = 0
    JUMPS.forEach((_, i) => { const b = PRESS[i]! - 0.35, a = b - 1.15, from = i ? stops[i - 1]! : 0; if (t >= a) y = from + (stops[i]! - from) * soft((t - a) / (b - a)) })
    list.style.transform = `translate3d(0,${(-y).toFixed(2)}px,0)`
    keys.forEach((k, i) => { k.style.setProperty("--on", (clamp((t - PRESS[i]!) / 0.1) * clamp((PRESS[i]! + 1.1 - t) / 0.2)).toFixed(3)) })
    phones.forEach((p, i) => {
      const down = (t - DROP[i]! - 0.12) / 0.433, up = t < PRESS[i]! + 0.15 ? 0 : down > 0 ? 1 - soft(down) : swing((t - PRESS[i]! - 0.15) / 0.533)
      p.body.style.transform = `translate3d(${(p.by[0] * up).toFixed(2)}px,${(p.by[1] * up).toFixed(2)}px,0) scale(${(1 + (p.grow - 1) * up).toFixed(4)})`
      p.under.style.transform = `translate3d(0,${(46 * up).toFixed(2)}px,0)`
      p.under.style.opacity = (1 - 0.72 * clamp(up)).toFixed(3)
    })
    for (const c of calls) {
      const s = t - AT[c.key]!, off = OFF[c.key], o = Math.min(off === undefined ? 1 : clamp((off - t) / 0.3), t > OUT ? 1 - clamp((t - OUT) / 3) : 1)
      c.g.style.opacity = s <= 0 ? "0" : o.toFixed(3)
      c.dot.style.opacity = clamp(s / 0.2).toFixed(3)
      const a = soft((s - 0.2) / 0.34), b = soft((s - 0.54) / 0.41)
      c.up.style.strokeDashoffset = (1 - a).toFixed(4); c.up.style.visibility = a > 0 ? "visible" : "hidden"
      c.shelf.style.strokeDashoffset = (1 - b).toFixed(4); c.shelf.style.visibility = b > 0 ? "visible" : "hidden"
      c.text.style.opacity = soft((s - 0.85) / 0.4).toFixed(3)
    }
  }
  seek(0)
  return { seek, T, LOOP: 0 }
}
