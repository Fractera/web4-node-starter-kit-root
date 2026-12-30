"use client"
// @local — the player of a film in two videos (Roma to the core, Telegram 2666): the beginning plays once, and from its last frame the circle goes on for ever. `loop` of a browser and a change of
// `src` both stand still for a moment, so there are two places for a video: one plays, the other waits ready on its first frame, takes over at the last frame and gives the first one time to go
// back. Only a computer with a mouse whose person allows motion; asked for one window away, it plays while it is before the eyes and goes on from the same frame after an hour. Everybody else
// has the still picture from the server.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whenLoaded } from "../late/when-loaded"
import type { ControlWords } from "../words"
import p from "./player.module.css"
import v from "./relay.module.css"

/** The same line as in the styles. */
const GATE = "(hover: hover) and (pointer: fine) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"
/** a frame and a half before the end: the frame on the glass is the last one */
const LAST = 0.05
/** the circle is asked for so many seconds before it is needed */
const AHEAD = 40

export function FilmRelay({ start, round, control, children }: { start: string; round: string; control: ControlWords; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const one = useRef<HTMLVideoElement>(null)
  const two = useRef<HTMLVideoElement>(null)
  const press = useRef(() => {})
  const [alive, setAlive] = useState(false)
  const [ready, setReady] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const gate = window.matchMedia(GATE)
    const look = () => setAlive(gate.matches)
    const off = whenLoaded(look) // the text of the page first (3210)
    gate.addEventListener("change", look)
    return () => { off(); gate.removeEventListener("change", look) }
  }, [])

  useEffect(() => {
    const box = stage.current
    if (!alive || !box || !one.current || !two.current) return
    const both = [one.current, two.current]
    let [focus, stopped, turn, taking, frame, patience] = [false, false, 0, false, 0, 0]

    const top = (n: number) => both.forEach((m, i) => { m.dataset.top = i === n ? "yes" : "no" })
    /** the free place stands ready on the first frame of the circle */
    const wait = (m: HTMLVideoElement) => { m.pause(); if (m.getAttribute("src") === round) m.currentTime = 0; else { m.src = round; m.load() } }
    const watch = () => {
      frame = requestAnimationFrame(watch)
      const now = both[turn]!, next = both[1 - turn]!, left = now.duration - now.currentTime
      if (!(left >= 0)) return
      if (!next.hasAttribute("src") && left < AHEAD) wait(next)
      if (taking || !(left <= LAST || now.ended) || next.readyState < 3) return
      taking = true
      next.play().then(() => { turn = 1 - turn; top(turn); wait(now); taking = false; sync() }, () => { taking = false })
    }
    const sync = () => {
      const m = both[turn]!, go = focus && !document.hidden && !stopped && m.hasAttribute("src")
      cancelAnimationFrame(frame)
      if (!go) return both.forEach((x) => x.pause())
      frame = requestAnimationFrame(watch)
      if (!m.paused || m.ended) return
      // the browser saves power and starts nothing by itself: the picture stands, the button begins the film
      m.play().catch((e: DOMException) => { if (e.name === "NotAllowedError") { stopped = true; delete box.dataset.wait; setHeld(true); setReady(true) } })
    }
    const seen = () => { window.clearTimeout(patience); box.dataset.on = ""; setReady(true) }
    const fail = () => { delete box.dataset.on; delete box.dataset.wait; setReady(false) }
    press.current = () => { stopped = !stopped; setHeld(stopped); sync() }

    top(0)
    const near = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { near.disconnect(); box.dataset.wait = ""; both[0]!.src = start; sync() } }, { rootMargin: "100% 0px" })
    const eyes = new IntersectionObserver((list) => {
      focus = (list.at(-1)?.intersectionRatio ?? 0) >= 0.35
      // the film is late: the picture comes back and stays until the first frame
      if (focus && !patience) patience = window.setTimeout(() => { delete box.dataset.wait }, 5000)
      sync()
    }, { threshold: [0, 0.35, 0.7] })
    near.observe(box)
    eyes.observe(box)
    both[0]!.addEventListener("playing", seen)
    both[0]!.addEventListener("error", fail)
    document.addEventListener("visibilitychange", sync)
    return () => {
      near.disconnect()
      eyes.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(patience)
      both[0]!.removeEventListener("playing", seen)
      both[0]!.removeEventListener("error", fail)
      document.removeEventListener("visibilitychange", sync)
      both.forEach((m) => { m.pause(); m.removeAttribute("src"); m.load() })
      fail()
      setHeld(false)
    }
  }, [alive, start, round])

  const film = (ref: typeof one) => <video ref={ref} muted playsInline disablePictureInPicture disableRemotePlayback preload="auto" tabIndex={-1} aria-hidden className={v.film} />
  return (
    <div data-block="bu021" ref={stage} className={p.stage}>
      {children}
      {alive && <>{film(one)}{film(two)}</>}
      {ready && <Button variant="bare" size="bare" className={p.key} onClick={() => press.current()} aria-label={held ? control.play : control.pause}>{held ? <Play aria-hidden /> : <Pause aria-hidden />}</Button>}
    </div>
  )
}
