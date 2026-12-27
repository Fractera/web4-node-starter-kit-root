// @local — the network of Web4 (Roma to the core, Telegram 2635, 2649, 2658, 2662, 2666): three super-nodes, ten nodes, thirty phones; the deals begin one by one, gather speed and never stop.
// Behind it the night Earth (2691, 2694): the video cannot be seen through, so it carries the very same picture inside, and the page lays it by the units of the stage. It stands on the home (`network`) and on the first screen of «Web4-A2A». The still is a moment of its middle (2664): it is what a phone gets.
import Image from "next/image"
import { pictureAlt } from "@/lib/picture-alt"
import { NO_PICTURE } from "../back"
import type { ControlWords } from "../words"
import { FilmRelay } from "./relay.client"
import p from "./player.module.css"
import v from "./relay.module.css"

export function NetworkScene({ lang, heading, control, first = false }: { lang: string; heading: string; control: ControlWords; first?: boolean }) {
  const spoken = lang === "ru" ? "ru" : "en"
  return (
    <FilmRelay start={`/home/network/earth-start-${spoken}.mp4`} round={`/home/network/earth-round-${spoken}.mp4`} control={control}>
      <picture>
        <source media="(max-width: 68rem)" srcSet={NO_PICTURE} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/back/earth-film.avif" alt="" loading={first ? "eager" : "lazy"} fetchPriority="low" decoding="async" className={v.hall} />
      </picture>
      <div data-block="bu022" className={v.still}><Image src={`/home/network/still-${spoken}.webp`} alt={pictureAlt(heading)} width={1245} height={1440} priority={first} sizes="(max-width: 44rem) 92vw, (max-width: 68rem) 86vw, 44vw" className={p.picture} /></div>
    </FilmRelay>
  )
}

/** The band of a screen with it: the common one of a picture at the right, `backBand("r")`, and the soft ends of the Earth. */
export const networkBand = v.band
