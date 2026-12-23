// @local — the drawing behind the picture of a screen of the home (Roma to the core, Telegram 1609, 1628, 1629, 1633, 1635, 1638): a decoration, `public/home/back/<name>.avif` on a computer and `<name>-phone.avif`, its middle, in one column.
import { cn } from "@/lib/utils"
import s from "./back.module.css"

export type BackName = "mall" | "line" | "flow" | "studio" | "crawl" | "street"

/** The band of the screen: `side` — where its picture stands. */
export const backBand = (side: "l" | "r") => (side === "l" ? s.left : s.right)

export function Back({ name }: { name: BackName }) {
  return (
    <div data-block="bk001" className={cn(s.back, (name === "street" || name === "line") && s.top)} aria-hidden>
      <picture>
        <source media="(max-width: 68rem)" srcSet={`/home/back/${name}-phone.avif`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/home/back/${name}.avif`} alt="" loading="lazy" decoding="async" />
      </picture>
    </div>
  )
}
