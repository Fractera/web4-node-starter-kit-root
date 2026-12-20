// @local — the drawn iPhone of the home's pictures: Geochron's `RealPhone` (Fractera/fractera-geochron 3d7d24c, real-phone.tsx, itself
// fractera-projects' `Phone`), 1:1 — ghost plate, tilted group, metal edge, bezel, glass, island, glare. The caller gives the stage its
// size and tilt (--ry, --rz) and may shrink the phone through --pw, --pr, --br, --bp, --gr, --ih, --it, --edge.
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import s from "./real-phone.module.css"

type Props = {
  /** the ghost plate's side: left of a phone turned right («l»), right of a phone turned left («r») */
  side: "l" | "r"
  /** the glass background behind the screen (the screen's top colour) */
  glass: string
  /** classes of the stage (its size, its tilt) and of the phone (its light) */
  className?: string
  phoneClass?: string
  children: ReactNode
}

export function RealPhone({ side, glass, className, phoneClass, children }: Props) {
  return (
    <div data-block="hm101" className={cn(s.stage, side === "l" ? s.l : s.r, className)}>
      <div data-block="hm102" aria-hidden className={s.plate} />
      <div data-block="hm103" className={s.group}>
        <div data-block="hm104" className={cn(s.phone, phoneClass)}>
          <div data-block="hm105" className={s.bezel}>
            <div data-block="hm106" className={s.screenGlass} style={{ background: glass }}>
              <span aria-hidden className={s.island} />
              {children}
              <span aria-hidden className={s.glare} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
