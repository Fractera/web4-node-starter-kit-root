"use client"
// @local — the player of the home's live films (films.ts; Roma to the core, Telegram 1469, 1519, 1540). Only a computer with a mouse whose person allows motion: the
// film's code, look and pictures are asked for when the section is one window away; the film takes the place of the still picture at the same moment, plays
// while it is before the eyes, stands out of them, in a hidden tab and under the visitor's own pause, and goes on from the same second. Everybody else keeps
// the picture from the server and none of this runs. A film that did not come leaves the picture in its place.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whenLoaded } from "../late/when-loaded"
import type { ControlWords } from "../words"
import { FILMS, type Film, type FilmWords } from "./films"
import p from "./player.module.css"

/** The same line as in the styles. */
const GATE = "(hover: hover) and (pointer: fine) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

/** `once` — the film plays one time and stands on its last moment, the button begins it anew; `wide` — the units across its stage. */
type Props<K extends keyof FilmWords> = { film: K; words: FilmWords[K]; control: ControlWords; once?: boolean; wide?: number; children: ReactNode }

export function FilmPlayer<K extends keyof FilmWords>({ film: name, words, control, once = false, wide = 750, children }: Props<K>) {
  const stage = useRef<HTMLDivElement>(null)
  const place = useRef<HTMLDivElement>(null)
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
    const room = place.current
    if (!alive || !box || !room) return
    let [gone, focus, stopped, asked] = [false, false, false, false]
    let [frame, was, t] = [0, 0, 0]
    let film: Film | null = null

    const tick = (now: number) => {
      if (!film) return
      t += Math.min(0.1, (now - was) / 1000)
      was = now
      if (t > film.T && once) { film.seek(film.T); t = 0; frame = 0; stopped = true; setHeld(true); return }
      if (t > film.T) t = film.LOOP + (t - film.T)
      film.seek(t)
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      const go = film !== null && focus && !document.hidden && !stopped
      if (go && !frame) { was = performance.now(); frame = requestAnimationFrame(tick) }
      if (!go && frame) { cancelAnimationFrame(frame); frame = 0 }
    }
    const load = async () => {
      if (asked) return
      asked = true
      const { mount, PICTURES } = await FILMS[name]()
      await Promise.all([document.fonts.ready, ...(typeof PICTURES === "function" ? PICTURES(words) : PICTURES).map((src) => { const i = new Image(); i.src = src; return i.decode() })])
      if (gone) return
      film = mount(room, words)
      box.dataset.on = ""
      setReady(true)
      sync()
    }
    press.current = () => { stopped = !stopped; setHeld(stopped); sync() }

    const size = new ResizeObserver(() => { room.style.transform = `scale(${(box.clientWidth / wide).toFixed(5)})` })
    const near = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { near.disconnect(); load().catch(() => {}) } }, { rootMargin: "100% 0px" })
    const eyes = new IntersectionObserver((list) => { focus = (list.at(-1)?.intersectionRatio ?? 0) >= 0.35; sync() }, { threshold: [0, 0.35, 0.7] })
    size.observe(box)
    near.observe(box)
    eyes.observe(box)
    document.addEventListener("visibilitychange", sync)
    return () => {
      gone = true
      cancelAnimationFrame(frame)
      for (const o of [size, near, eyes]) o.disconnect()
      document.removeEventListener("visibilitychange", sync)
      room.replaceChildren()
      delete box.dataset.on
      setReady(false)
      setHeld(false)
    }
  }, [alive, name, words, once, wide])

  return (
    <div data-block="bu010" ref={stage} className={p.stage}>
      {children}
      {alive && <div data-block="bu011" ref={place} aria-hidden className={p.film} />}
      {ready && <Button variant="bare" size="bare" className={p.key} onClick={() => press.current()} aria-label={held ? control.play : control.pause}>{held ? <Play aria-hidden /> : <Pause aria-hidden />}</Button>}
    </div>
  )
}
