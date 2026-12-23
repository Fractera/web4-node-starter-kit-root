"use client"
// @local — the hands of the film: it starts once when the page has come to rest and the board is in view, can be paused, seen again and jumped through by
// steps, stops off the screen, and does nothing at all on a phone or with «reduce motion» (LAW — the phone is still): there the whole board simply
// stands. The motion itself is CSS (`board.module.css`, `laptop.module.css`, `world.module.css`); this file moves its clock and draws the globe.
import { useCallback, useEffect, useRef, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ARCS, PLACES, arc, dots, onSphere } from "./globe"
import { World } from "./world"
import c from "./film.module.css"

const GATE = "(hover: hover) and (pointer: fine) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

export type ControlWords = { pause: string; play: string; again: string; label: string; steps: Record<string, string> }
type Mode = "still" | "play" | "pause" | "done"

const clamp = (n: number) => Math.max(0, Math.min(1, n))
const smooth = (n: number) => { const x = clamp(n); return x * x * (3 - 2 * x) }

/** The field of far laptops as dots; it bends into the Earth and turns. `t` is the second of the film. */
function globe(canvas: HTMLCanvasElement, t: number, far: number, bend: number, pts: ReturnType<typeof dots>) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const box = canvas.getBoundingClientRect()
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const [w, h] = [Math.round(box.width * ratio), Math.round(box.height * ratio)]
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  ctx.clearRect(0, 0, w, h)
  const show = smooth((t - far - 0.3) / 1.1)
  if (show <= 0) return
  const m = smooth((t - bend) / 2.4)
  const turn = -34 + (t - far) * 7
  const R = h * 0.42
  const [cx, cy] = [w / 2, h / 2]
  const unit = h / 640
  if (m > 0) {
    const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R * 1.04)
    body.addColorStop(0, `rgb(52 60 170 / ${0.9 * m})`); body.addColorStop(0.62, `rgb(16 20 82 / ${0.96 * m})`); body.addColorStop(1, `rgb(4 6 26 / ${0.98 * m})`)
    const halo = ctx.createRadialGradient(cx, cy, R * 0.94, cx, cy, R * 1.2)
    halo.addColorStop(0, `rgb(140 150 255 / ${0.5 * m})`); halo.addColorStop(1, "rgb(140 150 255 / 0)")
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, 7); ctx.fill()
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill()
  }
  for (const d of pts) {
    const [sx, sy, sz] = onSphere(d.lat, d.lon, turn)
    const v = (d.lat + 58) / 142
    const s = 1.5 - v * 1.02
    const px = (d.lon / 180) * 1.5 * s
    const py = 0.86 - 1.42 * Math.pow(v, 0.8)
    const [x, y] = [cx + (px + (sx - px) * m) * R, cy + (py + (sy - py) * m) * R]
    const front = sz > 0 ? 0.28 + sz * 0.72 : 0
    const a = show * ((1 - m) * (0.3 + s * 0.4) + m * front)
    if (a < 0.02) continue
    ctx.globalAlpha = Math.min(1, a)
    ctx.fillStyle = d.warm ? "#ffd9a4" : "#8fd0ff"
    ctx.beginPath(); ctx.arc(x, y, unit * ((1 - m) * 1.5 * s + m * (0.9 + Math.max(0, sz) * 1.5)) * (d.warm ? 1.7 : 1.15), 0, 7); ctx.fill()
  }
  const net = smooth((t - bend - 1.6) / 1.4)
  if (net > 0) {
    ctx.lineCap = "round"
    ARCS.forEach(([p, q], i) => {
      const line = arc(p, q, turn).filter((k) => k[2] > 0.04)
      if (line.length < 3) return
      const path = () => { ctx.beginPath(); line.forEach((k, n) => (n ? ctx.lineTo(cx + k[0] * R, cy + k[1] * R) : ctx.moveTo(cx + k[0] * R, cy + k[1] * R))) }
      ctx.globalAlpha = net * 0.85; ctx.strokeStyle = ["#b58cff", "#ff8fd0", "#58e6b0", "#ffd9a4"][i % 4]; ctx.lineWidth = unit * 2; ctx.setLineDash([]); path(); ctx.stroke()
      ctx.globalAlpha = net; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = unit * 2.6; ctx.setLineDash([unit * 16, unit * 84]); ctx.lineDashOffset = -(t * 60 + i * 23) * unit; path(); ctx.stroke()
    })
    ctx.setLineDash([])
    for (const [lat, lon] of PLACES) {
      const [x, y, z] = onSphere(lat, lon, turn)
      if (z < 0.06) continue
      ctx.globalAlpha = net; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx + x * R, cy + y * R, unit * 3, 0, 7); ctx.fill()
    }
  }
  ctx.globalAlpha = 1
}

export function FilmControl({ words, steps, end, far, bend }: { words: ControlWords; steps: { id: string; at: number }[]; end: number; far: number; bend: number }) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const film = useRef({ at: 0, raf: 0, own: false, list: [] as Animation[], pts: null as ReturnType<typeof dots> | null })
  const [ready, setReady] = useState(false)
  const [mode, setMode] = useState<Mode>("still")
  const [step, setStep] = useState(0)
  const stage = () => root.current?.closest<HTMLElement>("[data-stage]") ?? null

  const paint = useCallback((t: number) => {
    const f = film.current
    if (canvas.current && t >= far) globe(canvas.current, t, far, bend, (f.pts ??= dots(2.6)))
    let n = 0
    steps.forEach((s, i) => { if (t >= s.at - 0.01) n = i })
    setStep(n)
  }, [steps, far, bend])

  const halt = useCallback(() => { cancelAnimationFrame(film.current.raf); film.current.list.forEach((a) => a.pause()) }, [])

  const finish = useCallback(() => {
    const el = stage()
    halt()
    setMode("done")
    if (!el) return
    el.dataset.fade = "1"
    window.setTimeout(() => { delete el.dataset.film; delete el.dataset.fade; film.current.list = [] }, 460)
  }, [halt])

  const run = useCallback(() => {
    const f = film.current
    f.list.forEach((a) => a.play())
    const clock = f.list.find((a) => (a as CSSAnimation).animationName === "board-rig")
    setMode("play")
    const beat = () => {
      f.at = Number(clock?.currentTime ?? 0) / 1000
      paint(f.at)
      if (f.at >= end) finish()
      else f.raf = requestAnimationFrame(beat)
    }
    f.raf = requestAnimationFrame(beat)
  }, [end, finish, paint])

  const go = useCallback((t: number, play: boolean) => {
    const el = stage()
    const f = film.current
    if (!el) return
    halt()
    el.dataset.film = "on"
    f.list = el.getAnimations({ subtree: true })
    f.at = t
    f.list.forEach((a) => { a.pause(); a.currentTime = t * 1000 })
    paint(t)
    if (play) run()
    else setMode("pause")
  }, [halt, paint, run])

  /** The still gives way softly, then the empty scene begins. */
  const begin = useCallback(() => {
    const el = stage()
    if (!el) return
    el.dataset.fade = "1"
    window.setTimeout(() => { delete el.dataset.fade; go(0, true) }, 440)
  }, [go])

  const hold = useCallback(() => { halt(); setMode("pause") }, [halt])

  useEffect(() => {
    const el = stage()
    const f = film.current
    if (!el || !window.matchMedia(GATE).matches) return
    setReady(true)
    let seen = false
    let started = false
    let rest = 0
    const maybe = () => {
      window.clearTimeout(rest)
      rest = window.setTimeout(() => { if (seen && !started) { started = true; begin() } }, 900)
    }
    const eye = new IntersectionObserver(([e]) => {
      seen = e.intersectionRatio > 0.5
      if (seen) { if (!started) maybe(); else if (f.own) { f.own = false; run() } }
      else if (el.dataset.film === "on" && f.list.some((a) => a.playState === "running")) { f.own = true; hold() }
    }, { threshold: [0, 0.5, 0.75] })
    eye.observe(el)
    const roll = () => { if (!started) maybe() }
    const tab = () => { if (document.hidden && f.list.some((a) => a.playState === "running")) { f.own = true; hold() } else if (!document.hidden && f.own && seen) { f.own = false; run() } }
    window.addEventListener("scroll", roll, { passive: true })
    document.addEventListener("visibilitychange", tab)
    return () => { eye.disconnect(); window.removeEventListener("scroll", roll); document.removeEventListener("visibilitychange", tab); window.clearTimeout(rest); cancelAnimationFrame(f.raf); delete el.dataset.film }
  }, [begin, hold, run])

  const Icon = mode === "play" ? Pause : mode === "done" ? RotateCcw : Play
  const press = () => (mode === "play" ? hold() : mode === "pause" ? run() : begin())
  return (
    <div data-block="zlh0i" ref={root}>
      {ready && <World />}
      <canvas ref={canvas} aria-hidden className={c.globe} />
      {ready && (
        <div data-block="i4ewt" className={c.bar} role="group" aria-label={words.label}>
          <Button variant="bare" size="bare" className={c.main} onClick={press} aria-label={mode === "play" ? words.pause : mode === "done" ? words.again : words.play}><Icon aria-hidden /></Button>
          {steps.map((s, i) => (
            <Button key={s.id} variant="bare" size="bare" className={c.step} data-on={mode !== "still" && mode !== "done" && i <= step ? "" : undefined} aria-current={i === step && mode !== "still" ? "step" : undefined} onClick={() => go(s.at, mode !== "pause")} aria-label={words.steps[s.id]}><span /></Button>
          ))}
        </div>
      )}
    </div>
  )
}
