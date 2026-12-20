// @local — Geochron's callout (its architect's 2566; Fractera/fractera-geochron 3d7d24c, today.tsx): a gold dot on the bezel → a line rising at
// an angle → the turn → the shelf → the words. Drawn whole without JavaScript; the first screen's living film draws it in on a computer.
import { cn } from "@/lib/utils"
import s from "./duo.module.css"

export function Callout({ side, words, n }: { side: "l" | "r"; words: readonly [string, string]; n: 1 | 2 }) {
  const l = side === "l"
  const w = l ? 216 : 184
  return (
    <div data-block="hm110" aria-hidden className={cn(s.call, l ? s.cl : s.cr, n === 1 ? s.c1 : s.c2)}>
      <svg viewBox={`0 0 ${w} 116`} preserveAspectRatio="none" className={s.callSvg}>
        <polyline className={s.up} points={l ? "216,116 149,0" : "0,116 67,0"} pathLength={1} vectorEffect="non-scaling-stroke" />
        <polyline className={s.shelf} points={l ? "149,0 0,0" : "67,0 184,0"} pathLength={1} vectorEffect="non-scaling-stroke" />
      </svg>
      <i className={s.dot} />
      <p data-block="hm111" className={s.txt}><b>{words[0]}</b>{words[1] ? <small>{words[1]}</small> : null}</p>
    </div>
  )
}
