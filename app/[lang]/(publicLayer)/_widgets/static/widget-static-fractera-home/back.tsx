// @local — what stands behind the picture of a screen of the home: Roma's own pictures; `flow`, a drawing in their colours, stands for `sales` where the page is not Russian: the words in that picture are (to the core, Telegram 1609, 1629, 1635, 1648, 1651–1658): a decoration of the computer only, `public/home/back/<name>.avif`. In one column there is none: the ground is one flat colour (1709), and the picture is not even asked for. It comes blurred in the HTML and turns real when the page stands (3210, `late/`).
import { cn } from "@/lib/utils"
import { LatePicture } from "./late/late-picture"
import s from "./back.module.css"

export type BackName = "line" | "flow" | "studio" | "crawl" | "street" | "city" | "start" | "sales" | "servers" | "banks" | "liberty" | "team" | "airport" | "parcels" | "podcast" | "race" | "class" | "robots"

/** The band of the screen: `side` — where its picture stands. */
export const backBand = (side: "l" | "r") => (side === "l" ? s.left : s.right)

/** `first` — on the first screen. */
export function Back({ name, first = false }: { name: BackName; first?: boolean }) {
  return (
    <div data-block="bk001" className={cn(s.back, name === "street" && s.top)} data-back={name} aria-hidden>
      <LatePicture name={name} first={first} />
    </div>
  )
}
