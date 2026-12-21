"use client"
// @local — the desktop motion of the screen «Two apps», Projects' StageMotion (Fractera/fractera-projects d64508e, stage-motion.client.tsx)
// narrowed to this one section: the phones turn a little after the pointer and rise once when the screen holds the middle of the window.
// Nothing runs on a phone, without a mouse, or with «reduce motion»; the page is finished without it.
import { useEffect } from "react"

const GATE = "(hover: hover) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

export function AppsMotion({ id }: { id: string }) {
  useEffect(() => {
    const el = document.getElementById(id)
    if (!el || !window.matchMedia(GATE).matches) return
    el.dataset.motion = "on"
    const settle = () => {
      const r = el.getBoundingClientRect()
      const mid = window.innerHeight / 2
      if (r.top <= mid && r.bottom >= mid) el.dataset.live = "1"
    }
    let timer = 0
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(settle, 160)
    }
    let frame = 0
    const onMove = (e: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        el.style.setProperty("--mx", String(((e.clientX / window.innerWidth) * 2 - 1).toFixed(3)))
        el.style.setProperty("--my", String(((e.clientY / window.innerHeight) * 2 - 1).toFixed(3)))
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onMove, { passive: true })
    settle()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onMove)
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      delete el.dataset.motion
      el.style.removeProperty("--mx")
      el.style.removeProperty("--my")
    }
  }, [id])
  return null
}
