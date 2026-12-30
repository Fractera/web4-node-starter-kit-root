"use client"
// @local — the player of a film of the home that is a video and goes round and round (Roma to the core, Telegram 1805: the live one held his computer back). Only a computer with a mouse whose person allows
// motion: the file is asked for when the section is one window away, and it plays while it is before the eyes; out of them, in a hidden tab and under the visitor's own pause it stands and
// goes on from the same second. The still picture from the server is the film's own first moment and gives way only to a ready frame. Everybody else, and a film that did not come, keeps the picture.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whenLoaded } from "../late/when-loaded"
import type { ControlWords } from "../words"
import p from "./player.module.css"
import v from "./video.module.css"

/** The same line as in the styles. */
const GATE = "(hover: hover) and (pointer: fine) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

/** `once` — the film plays one time and stands on its last picture, the button begins it anew (Roma to the core, Telegram 2436: «видео останавливается»); `fit` — the place of the film on the stage, when it is not the market's. */
export function FilmVideo({ src, control, once = false, fit = v.film, children }: { src: string; control: ControlWords; once?: boolean; fit?: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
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
    const m = film.current
    if (!alive || !box || !m) return
    let [focus, stopped] = [false, false]

    const sync = () => {
      const go = focus && !document.hidden && !stopped && m.hasAttribute("src")
      if (!go) return m.pause()
      if (!m.paused) return
      // the browser saves power and starts nothing by itself: the picture stands, the button begins the film
      m.play().catch((e: DOMException) => { if (e.name === "NotAllowedError") { stopped = true; setHeld(true); setReady(true) } })
    }
    const seen = () => { box.dataset.on = ""; setReady(true) }
    const over = () => { stopped = true; setHeld(true) }
    const fail = () => { delete box.dataset.on; setReady(false) }
    press.current = () => { stopped = !stopped; setHeld(stopped); sync() }

    const near = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { near.disconnect(); m.src = src; sync() } }, { rootMargin: "100% 0px" })
    const eyes = new IntersectionObserver((list) => { focus = (list.at(-1)?.intersectionRatio ?? 0) >= 0.35; sync() }, { threshold: [0, 0.35, 0.7] })
    near.observe(box)
    eyes.observe(box)
    m.addEventListener("playing", seen)
    m.addEventListener("error", fail)
    m.addEventListener("ended", over)
    document.addEventListener("visibilitychange", sync)
    return () => {
      near.disconnect()
      eyes.disconnect()
      m.removeEventListener("playing", seen)
      m.removeEventListener("error", fail)
      m.removeEventListener("ended", over)
      document.removeEventListener("visibilitychange", sync)
      m.pause()
      m.removeAttribute("src")
      m.load()
      fail()
      setHeld(false)
    }
  }, [alive, src])

  return (
    <div data-block="bu020" ref={stage} className={p.stage}>
      {children}
      {alive && <video ref={film} loop={!once} muted playsInline disablePictureInPicture disableRemotePlayback preload="metadata" tabIndex={-1} aria-hidden className={fit} />}
      {ready && <Button variant="bare" size="bare" className={p.key} onClick={() => press.current()} aria-label={held ? control.play : control.pause}>{held ? <Play aria-hidden /> : <Pause aria-hidden />}</Button>}
    </div>
  )
}
