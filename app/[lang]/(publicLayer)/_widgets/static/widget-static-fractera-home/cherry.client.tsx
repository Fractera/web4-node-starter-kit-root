"use client"
// @local — the life of the scenes «Вишня» (cherry.tsx) and «Студия ролика» (studio.tsx), Design's own island for one scene (Fractera/fractera-design 1b2170c,
// home-island.client.tsx; Roma on Design, 594: «анимация срабатывает только тогда когда курсор мыши попадает на изображение»; 611, 613:
// what goes with the phone flies in on the first hover and stays). On a computer: while the pointer is over the picture the scene is
// `live` (the phone leans to it, the button is pressed) and, once and for good, `fly`; while the page scrolls `.dp` carries `roll` and
// nothing starts. On a phone or a tablet — the home's own exception, not Design's (Roma, Telegram 1164 and his card's «Да сделать
// исключение»): the three pages fly out of the phone once, when the screen comes before the eyes. A calm setting or no script: cherry.css
// hides nothing and everything simply stands in its place.
import { useEffect } from "react"

const DESK = "(hover: hover) and (min-width: 68.01rem)"

/** A phone or a tablet: the pages wait hidden (`arm`) only while the screen is still below, and fly out once when it comes (`fly`). */
function flyWhenSeen(s: HTMLElement, v: HTMLElement): () => void {
  const r = v.getBoundingClientRect()
  // already before the eyes when the page wakes: it stays as it came, nothing is hidden under a reader
  if (r.top < innerHeight && r.bottom > 0) return () => {}
  s.classList.add("arm")
  const seen = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    s.classList.add("fly")
    seen.disconnect()
  }, { threshold: 0.35 })
  seen.observe(v)
  return () => { seen.disconnect(); s.classList.remove("arm", "fly") }
}

/** `root` — the scene's own wrapper; `still` — a phone and a tablet get the finished picture and nothing moves there (Roma, 2026-12-12), and
 *  on a computer whatever runs without an end stands while the scene is off the screen (`rest`). */
export function SceneLife({ root: selector, still = false }: { root: string; still?: boolean }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(selector)
    const s = root?.querySelector<HTMLElement>(".s")
    const v = s?.querySelector<HTMLElement>(".v")
    if (!root || !s || !v) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!matchMedia(DESK).matches) return still ? undefined : flyWhenSeen(s, v)
    const seen = still ? new IntersectionObserver(([e]) => s.classList.toggle("rest", !e?.isIntersecting)) : null
    seen?.observe(v)
    let rest = 0
    let scrolling = false
    let at: [number, number] | null = null
    const wake = () => s.classList.add("live", "fly")
    const calmDown = () => { s.classList.remove("live"); s.style.setProperty("--mx", "0"); s.style.setProperty("--my", "0") }
    // the picture under the last place of the pointer, not `:hover` — it is stale when the page moved under a still pointer
    const settle = () => {
      clearTimeout(rest)
      scrolling = false
      root.classList.remove("roll")
      const under = at && document.elementFromPoint(at[0], at[1])?.closest(".v")
      if (under === v) wake()
      else calmDown()
    }
    const onScroll = () => {
      if (!scrolling) { root.classList.add("roll"); s.classList.remove("live") }
      scrolling = true
      clearTimeout(rest)
      rest = window.setTimeout(settle, 150)
    }
    const onWhere = (e: PointerEvent) => { at = [e.clientX, e.clientY] }
    const onEnter = () => { if (!scrolling) wake() }
    const onLeave = () => { if (!scrolling) calmDown() }
    // The lean is counted as on Design, where this picture stands on the left half of the window: the same angles under the same place
    // of the pointer over the picture (its middle gives −592 / the window's width, −0.41 at 1440). Counted from the window's middle as
    // there, the phone on this right-hand side would turn the other way and carry its pages to the window's edge.
    const onMove = (e: PointerEvent) => {
      if (scrolling) return
      wake()
      const r = v.getBoundingClientRect()
      s.style.setProperty("--mx", ((2 * (e.clientX - (r.left + r.width / 2)) - 592) / innerWidth).toFixed(3))
      s.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * 2).toFixed(3))
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("scrollend", settle)
    window.addEventListener("pointermove", onWhere, { passive: true })
    v.addEventListener("pointerenter", onEnter)
    v.addEventListener("pointerleave", onLeave)
    v.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      clearTimeout(rest)
      seen?.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("scrollend", settle)
      window.removeEventListener("pointermove", onWhere)
      v.removeEventListener("pointerenter", onEnter)
      v.removeEventListener("pointerleave", onLeave)
      v.removeEventListener("pointermove", onMove)
      root.classList.remove("roll")
      s.classList.remove("live")
      s.style.removeProperty("--mx")
      s.style.removeProperty("--my")
    }
  }, [selector, still])
  return null
}
