"use client"
// @local — a background of a screen: the HTML brings it blurred, 24 pixels wide, and the real picture, which waits behind every other file, comes out of the blur when the page is alive (Roma to the core, Telegram
// 3210). One column has no picture (1709): there neither is shown, and the file is not asked for.
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import l from "./late.module.css"

/** Stands in place of a background where none is shown, so a phone downloads nothing. */
const NO_PICTURE = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="

type Props = {
  src: string
  blur?: string
  /** Stretched over its place as it is: a film lies on it with the same picture inside. */
  fill?: boolean
  /** On the first screen: asked for at once, after everything the words need. */
  first?: boolean
  className?: string
}

export function LateImage({ src, blur, fill = false, first = false, className }: Props) {
  const real = useRef<HTMLImageElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const img = real.current
    if (!img) return
    let gone = false
    const show = () => { img.decode().catch(() => undefined).then(() => { if (!gone) setOn(true) }) }
    // it may be here before the script is
    if (img.complete && img.naturalWidth > 1) show()
    else img.addEventListener("load", show, { once: true })
    return () => { gone = true; img.removeEventListener("load", show) }
  }, [])
  return (
    <div data-block="bk002" className={cn(l.late, className)} data-fill={fill ? "" : undefined} data-on={on ? "" : undefined} aria-hidden>
      {blur ? <i className={l.soft} style={{ backgroundImage: `url(${blur})` }} /> : null}
      <picture>
        <source media="(max-width: 68rem)" srcSet={NO_PICTURE} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={real} src={src} alt="" loading={first ? "eager" : "lazy"} fetchPriority="low" decoding="async" className={l.real} />
      </picture>
    </div>
  )
}
