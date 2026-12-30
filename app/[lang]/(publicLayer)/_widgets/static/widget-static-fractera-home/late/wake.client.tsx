"use client"
// @local — the screens below the first one are asleep in the styles (`.rest`, late.module.css): the browser lays out what is before the eyes and shows the words at once. When the page stands, this wakes the rest one by one in quiet
// moments, so scrolling meets finished screens. Whoever goes to a place in the page by a link before that gets all of them at once, or the place would move. An address with a place in it (`#comparison`) wakes all of them in the styles. Without a script a screen wakes when it is scrolled to.
import { useEffect } from "react"
import { whenLoaded } from "./when-loaded"

/** `of` — the element whose children sleep. */
export function Wake({ of }: { of: string }) {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(of)
    if (!page) return
    const asleep = [...page.children].slice(1).filter((e): e is HTMLElement => e instanceof HTMLElement)
    let timer = 0
    const all = () => { for (const e of asleep.splice(0)) e.dataset.awake = "" }
    const next = () => {
      const e = asleep.shift()
      if (!e) return
      e.dataset.awake = ""
      timer = window.setTimeout(next, 90)
    }
    const toPlace = (e: MouseEvent) => { if (e.target instanceof Element && e.target.closest('a[href*="#"]')) all() }
    const off = whenLoaded(next)
    document.addEventListener("click", toPlace, true)
    return () => { off(); window.clearTimeout(timer); document.removeEventListener("click", toPlace, true) }
  }, [of])
  return null
}
