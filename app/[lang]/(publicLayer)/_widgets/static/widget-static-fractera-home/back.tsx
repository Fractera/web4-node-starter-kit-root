// @local — what stands behind the picture of a screen of the home: Roma's own pictures; `flow`, a drawing in their colours, stands for `sales` where the page is not Russian: the words in that picture are (to the core, Telegram 1609, 1629, 1635, 1648, 1651–1658): a decoration of the computer only, `public/home/back/<name>.avif`. In one column there is none: the ground is one flat colour (1709), and the picture is not even asked for.
import { cn } from "@/lib/utils"
import s from "./back.module.css"

/** Stands in place of a background where none is shown, so a phone downloads nothing. */
export const NO_PICTURE = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="

export type BackName = "line" | "flow" | "studio" | "crawl" | "street" | "city" | "start" | "sales" | "servers" | "banks" | "liberty" | "team" | "airport" | "parcels" | "podcast" | "race" | "class" | "robots"

/** The band of the screen: `side` — where its picture stands. */
export const backBand = (side: "l" | "r") => (side === "l" ? s.left : s.right)

/** `first` — on the first screen: asked for at once, but after everything the headline needs. */
export function Back({ name, first = false }: { name: BackName; first?: boolean }) {
  return (
    <div data-block="bk001" className={cn(s.back, name === "street" && s.top)} data-back={name} aria-hidden>
      <picture>
        <source media="(max-width: 68rem)" srcSet={NO_PICTURE} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/home/back/${name}.avif`} alt="" loading={first ? "eager" : "lazy"} fetchPriority="low" decoding="async" />
      </picture>
    </div>
  )
}
