// @local — the scene «the core, the Pult, fifteen phones» (Roma to the core, Telegram 2425, 2436) in the home's section «A team or a family on one server»;
// the first screen of «Launch» has it without a ground (team-scene/). On a computer it is a film that plays once and stands; on a phone, a touch screen and with «reduce motion» — its still picture with three callouts.
import Image from "next/image"
import { pictureAlt } from "@/lib/picture-alt"
import { FilmVideo } from "./film-stage/video.client"
import p from "./film-stage/player.module.css"
import t from "./team.module.css"
import type { ControlWords } from "./words"

/** The words inside are Russian on a Russian page and English on every other one. */
export function TeamFilm({ lang, heading, control, sizes }: { lang: string; heading: string; control: ControlWords; sizes: string }) {
  const spoken = lang === "ru" ? "ru" : "en"
  return (
    <div data-block="hs582" className={t.stage}>
      <FilmVideo src={`/home/team/${spoken}.mp4`} control={control} once fit={t.film}>
        <div data-block="hs583" className={p.first}><Image src={`/home/team/first-${spoken}.webp`} alt="" width={1080} height={1000} sizes={sizes} loading="lazy" className={t.picture} /></div>
        <div data-block="hs584" className={p.whole}><Image src={`/home/team/whole-${spoken}.webp`} alt={pictureAlt(heading)} width={1080} height={1000} sizes={sizes} loading="lazy" className={t.picture} /></div>
      </FilmVideo>
    </div>
  )
}
