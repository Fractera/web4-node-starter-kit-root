// @local — that scene on the first screen of «Launch» without a ground (Roma to the core, Telegram 2552, 2565). On a computer it plays once and stands, the button begins it anew; a phone, a touch
// screen and «reduce motion» get its still picture with three callouts. The film with a ground (team-film.tsx) stays on the home.
import Image from "next/image"
import { pictureAlt } from "@/lib/picture-alt"
import { FilmPlayer } from "../film-stage/player.client"
import p from "../film-stage/player.module.css"
import type { ControlWords } from "../words"
import s from "./stage.module.css"
import { teamSceneWords } from "./words"

const SIZES = "(max-width: 68rem) 92vw, 62vw"

export function TeamScene({ lang, heading, control }: { lang: string; heading: string; control: ControlWords }) {
  const words = teamSceneWords(lang)
  const still = (name: string, alt: string) => <Image src={`/home/team/scene/${name}-${words.lang}.webp`} alt={alt} width={1620} height={1335} sizes={SIZES} loading="eager" className={s.picture} />
  return (
    <div data-block="lc230" className={s.place}>
      <FilmPlayer film="team" words={words} control={control} once wide={1080}>
        <div data-block="lc231" className={p.first}>{still("first", "")}</div>
        <div data-block="lc232" className={p.whole}>{still("whole", pictureAlt(heading))}</div>
      </FilmPlayer>
    </div>
  )
}
