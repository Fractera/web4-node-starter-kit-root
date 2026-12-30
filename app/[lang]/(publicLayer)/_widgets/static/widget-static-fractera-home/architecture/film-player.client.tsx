"use client"
// @local — the player of the motherboard's film (Roma to the core, Telegram 1464, 1473). A computer with a mouse whose person allows motion: the bare
// board, the first frame of the film as a picture, stands there until the film moves on from it (1645); it begins when the board is before the eyes and the page rests, stands still out of
// the eyes, in a hidden tab and under the visitor's own pause, goes on from the same second and stops on its last frame, the finished board. Nothing
// is fetched before the section is one window away; a paused film keeps its file, or it would blink on the way back. Once the film is over and two
// windows away, the same finished board as a picture takes its place and the file goes. A film that cannot come or play gives its place to the picture.
// Everybody else gets the picture from the server and none of this runs. The place itself, the picture and the fades: `board-film.module.css`.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whenLoaded } from "../late/when-loaded"
import type { ControlWords } from "../words"
import f from "./board-film.module.css"

/** The same line as in the styles: they hide the picture before this script is even here. */
const GATE = "(hover: hover) and (pointer: fine) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

/** `wait` — the film has not begun, `done` — it stands on its last frame. */
type Mode = "wait" | "play" | "pause" | "done"

export function FilmPlayer({ lang, words, children }: { lang: string; words: ControlWords; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const press = useRef(() => {})
  const [alive, setAlive] = useState(false)
  const [broken, setBroken] = useState(false)
  const [still, setStill] = useState(false)
  const [mode, setMode] = useState<Mode>("wait")

  useEffect(() => {
    const gate = window.matchMedia(GATE)
    const look = () => setAlive(gate.matches)
    const off = whenLoaded(look) // the text of the page first (3210)
    gate.addEventListener("change", look)
    return () => { off(); gate.removeEventListener("change", look) }
  }, [])

  useEffect(() => {
    const box = stage.current
    const v = film.current
    if (!alive || !box || !v) return
    // `held` — the visitor's own pause, `done` — the film is over, `rolling` — the page moves
    let [focus, held, done, rolling, bare] = [false, false, false, false, true]
    let [rest, leave, patience] = [0, 0, 0]

    const attach = () => { if (!v.getAttribute("src")) { v.preload = "metadata"; v.src = `/home/board/${lang}.mp4` } }
    const drop = () => { delete v.dataset.on; v.removeAttribute("src"); v.load() }
    /** The film cannot come: the finished board stands in its place, without the hands of a film. */
    const fail = () => { window.clearTimeout(patience); if (!v.getAttribute("src")) return; done = true; setBroken(true); setStill(true); drop() }
    const play = () => {
      attach()
      if (bare) { window.clearTimeout(patience); patience = window.setTimeout(fail, 9000) }
      v.play().catch((e: DOMException) => {
        if (e.name !== "NotAllowedError") return
        // the browser saves power and starts nothing by itself: the board stands, the button begins the film
        window.clearTimeout(patience)
        held = true
        bare = false
        setStill(true)
        setMode("wait")
      })
    }
    const sync = () => {
      if (!focus || document.hidden || held) { if (!v.paused) v.pause() }
      else if (v.paused && !done && !rolling) play()
    }
    /** From the bare board: what stands there gives way to it softly first. */
    const begin = () => {
      held = done = false
      window.clearTimeout(leave)
      if (!bare) box.dataset.leave = ""
      leave = window.setTimeout(() => {
        delete box.dataset.leave
        delete v.dataset.on
        setStill(false)
        bare = true
        attach()
        v.currentTime = 0
        play()
      }, bare ? 0 : 420)
    }

    press.current = () => {
      if (!v.paused) { held = true; v.pause() }
      else if (done || v.dataset.on === undefined) begin()
      else { held = false; play() }
    }

    /** A frame is ready: only now the film is seen. */
    const onFrame = () => { if (v.seeking) return; window.clearTimeout(patience); bare = false; v.dataset.on = ""; setStill(false) }
    const onPlay = () => setMode("play")
    const onPause = () => setMode(v.ended ? "done" : "pause")
    const onEnd = () => { done = true; setMode("done") }
    v.addEventListener("playing", onFrame)
    v.addEventListener("seeked", onFrame)
    v.addEventListener("play", onPlay)
    v.addEventListener("pause", onPause)
    v.addEventListener("ended", onEnd)
    v.addEventListener("error", fail)

    const roll = () => { rolling = true; window.clearTimeout(rest); rest = window.setTimeout(() => { rolling = false; sync() }, 200) }
    const near = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return window.removeEventListener("scroll", roll)
      if (!done) attach()
      window.addEventListener("scroll", roll, { passive: true })
    }, { rootMargin: "100% 0px" })
    // six tenths of the board, or of the window when the window is smaller, begin it; under four tenths it stands
    const eyes = new IntersectionObserver((list) => {
      const e = list.at(-1)
      if (!e) return
      const part = e.intersectionRect.height / Math.min(e.boundingClientRect.height, e.rootBounds?.height ?? window.innerHeight)
      if (part >= 0.6) focus = true
      else if (part < 0.4) focus = false
      sync()
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) })
    let away = false
    const far = new IntersectionObserver(([e]) => {
      away = !e?.isIntersecting
      const picture = box.querySelector<HTMLImageElement>("[data-board-still] img")
      if (!away || !done || !picture || !v.getAttribute("src")) return
      picture.loading = "eager"
      picture.decode().then(() => { if (away && done && v.getAttribute("src")) { setStill(true); drop() } }, () => {})
    }, { rootMargin: "200% 0px" })
    near.observe(box)
    eyes.observe(box)
    far.observe(box)
    document.addEventListener("visibilitychange", sync)
    return () => {
      for (const o of [near, eyes, far]) o.disconnect()
      for (const t of [rest, leave, patience]) window.clearTimeout(t)
      window.removeEventListener("scroll", roll)
      document.removeEventListener("visibilitychange", sync)
      v.removeEventListener("playing", onFrame)
      v.removeEventListener("seeked", onFrame)
      v.removeEventListener("play", onPlay)
      v.removeEventListener("pause", onPause)
      v.removeEventListener("ended", onEnd)
      v.removeEventListener("error", fail)
      v.pause()
      drop()
      setStill(false)
      setMode("wait")
    }
  }, [alive, lang])

  const Icon = mode === "play" ? Pause : mode === "done" ? RotateCcw : Play
  return (
    <div data-block="s36jx" ref={stage} className={f.stage} data-still={still ? "" : undefined}>
      {children}
      {alive && <video ref={film} muted playsInline disablePictureInPicture disableRemotePlayback preload="none" tabIndex={-1} aria-hidden className={f.film} />}
      {alive && !broken && <Button variant="bare" size="bare" className={f.key} onClick={() => press.current()} aria-label={mode === "play" ? words.pause : mode === "done" ? words.again : words.play}><Icon aria-hidden /></Button>}
    </div>
  )
}
