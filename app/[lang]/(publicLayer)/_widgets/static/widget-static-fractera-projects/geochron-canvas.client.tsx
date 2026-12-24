"use client"
// @local — the Geochron canvas's own switch (Roma, Telegram 951–978): on a computer (hover, wide, no reduced motion) it turns the still last frame into
// the long canvas and starts the loop when the canvas comes into view — at load too; it pauses when out of view. It needs nothing from StageMotion:
// without it, or without JavaScript, the HTML stays the still last frame.
import { useEffect, useRef, type ReactNode } from "react"
import s from "./landing.module.css"

const GATE = "(hover: hover) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

export function GeochronCanvas({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia(GATE).matches || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].isIntersecting
      if (seen) { el.dataset.play = "1"; el.dataset.view = "1" } else if (el.dataset.play) el.dataset.view = "0"
    }, { threshold: 0.25 })
    io.observe(el)
    return () => { io.disconnect(); delete el.dataset.play; delete el.dataset.view }
  }, [])
  return <div ref={ref} data-block="fp710" role="img" aria-label={label} className={s.geoCanvas}>{children}</div>
}
