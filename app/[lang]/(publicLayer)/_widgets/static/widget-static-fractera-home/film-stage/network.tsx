// @local — the network of Web4 (Roma to the core, Telegram 2635, 2649, 2658, 2662, 2666): three super-nodes, ten nodes, thirty phones; the deals begin one by one, gather speed and never stop.
// It stands on the home (`network`) and on the first screen of «Web4-A2A». The still is a moment of its middle (2664): it is what a phone gets.
import Image from "next/image"
import { pictureAlt } from "@/lib/picture-alt"
import type { ControlWords } from "../words"
import { FilmRelay } from "./relay.client"
import p from "./player.module.css"
import v from "./relay.module.css"

export function NetworkScene({ lang, heading, control, first = false }: { lang: string; heading: string; control: ControlWords; first?: boolean }) {
  const spoken = lang === "ru" ? "ru" : "en"
  return (
    <FilmRelay start={`/home/network/start-${spoken}.mp4`} round={`/home/network/round-${spoken}.mp4`} control={control}>
      <div data-block="bu022" className={v.still}><Image src={`/home/network/still-${spoken}.webp`} alt={pictureAlt(heading)} width={1245} height={1440} priority={first} sizes="(max-width: 44rem) 92vw, (max-width: 68rem) 86vw, 44vw" className={p.picture} /></div>
    </FilmRelay>
  )
}

/** The band of a screen with it: flat under the film, the glow under the words. */
export const networkBand = v.band
