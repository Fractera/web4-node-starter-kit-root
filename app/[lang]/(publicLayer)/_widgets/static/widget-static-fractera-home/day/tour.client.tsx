"use client"
// @local — the life of the scene «one day, three buttons» (Roma to the core, Telegram 1599): it plays while it is before the eyes, stands out of them, in a hidden tab and under the visitor's own pause, and goes on
// from the same second; a button of a chapter brings the scene to it. The scene's code and its scenario are asked for when the section is one window away. «Reduce motion»: it stands on a clear moment with its
// callouts, and a button shows that chapter's moment. On a computer the phone leans a little to the pointer, as the builder drew it.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ControlWords } from "../words"
import type { Tour } from "./tour"

/** The same line as in the styles: one column, one callout at a time. */
const SMALL = "(hover: none), (max-width: 68rem)"
/** From the start of a chapter to the moment when all callouts of its first screen stand. */
const CLEAR = 8.6

/** `words` — the column of words; `keys` — the row of the chapters' buttons, by the phone. */
type Props = { className: string; sideClass: string; stageClass: string; keyClass: string; control: ControlWords; words: ReactNode; keys: ReactNode; children: ReactNode }

export function DayTour({ className, sideClass, stageClass, keyClass, control, words, keys, children }: Props) {
  const room = useRef<HTMLDivElement>(null)
  const press = useRef(() => {})
  const [ready, setReady] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const root = room.current
    const stage = root?.querySelector(".dt-stage")
    if (!root || !stage) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const small = window.matchMedia(SMALL)
    let [gone, focus, stopped] = [false, false, false]
    let [frame, was, clock] = [0, 0, calm ? CLEAR : 0]
    let tour: Tour | null = null
    let asked: Promise<void> | null = null

    const tick = (now: number) => {
      if (!tour) return
      clock = (clock + Math.min(0.1, (now - was) / 1000)) % tour.total
      was = now
      tour.render(clock)
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      const go = tour !== null && focus && !document.hidden && !stopped && !calm
      if (go && !frame) { was = performance.now(); frame = requestAnimationFrame(tick) }
      if (!go && frame) { cancelAnimationFrame(frame); frame = 0 }
    }
    const load = () => (asked ??= (async () => {
      const [{ mountTour }, { default: data }] = await Promise.all([import("./tour"), import("./tour.ru.json")])
      await document.fonts.ready
      if (gone) return
      tour = mountTour(root, data, () => small.matches)
      tour.render(clock)
      setReady(!calm)
      sync()
    })())
    press.current = () => { stopped = !stopped; setHeld(stopped); sync() }

    const onKey = (e: Event) => {
      const id = (e.target as Element).closest<HTMLElement>("[data-chapter]")?.dataset.chapter
      if (!id) return
      load().then(() => {
        if (!tour) return
        clock = tour.start(id) + (calm ? CLEAR : 0)
        stopped = false
        setHeld(false)
        tour.render(clock)
        sync()
      }).catch(() => {})
    }
    const onMove = (e: PointerEvent) => {
      if (calm || small.matches) return
      const r = root.getBoundingClientRect()
      root.classList.add("dt-live")
      root.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
      root.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
    }
    const again = () => tour?.render(clock)
    const near = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { near.disconnect(); load().catch(() => {}) } }, { rootMargin: "100% 0px" })
    const eyes = new IntersectionObserver((list) => { focus = (list.at(-1)?.intersectionRatio ?? 0) >= 0.35; sync() }, { threshold: [0, 0.35, 0.7] })
    const size = new ResizeObserver(again)
    near.observe(stage)
    eyes.observe(stage)
    size.observe(stage)
    root.addEventListener("click", onKey)
    root.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("visibilitychange", sync)
    return () => {
      gone = true
      cancelAnimationFrame(frame)
      for (const o of [near, eyes, size]) o.disconnect()
      root.removeEventListener("click", onKey)
      root.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  return (
    <div data-block="dy120" ref={room} className={cn("dt-room", className)}>
      {words}
      <div data-block="dy123" className={sideClass}>
        <div data-block="dy121" className={stageClass}>
          <div data-block="dy122" className="dt-stage">{children}</div>
          {ready && <Button variant="bare" size="bare" className={keyClass} onClick={() => press.current()} aria-label={held ? control.play : control.pause}>{held ? <Play aria-hidden /> : <Pause aria-hidden />}</Button>}
        </div>
        {keys}
      </div>
    </div>
  )
}
