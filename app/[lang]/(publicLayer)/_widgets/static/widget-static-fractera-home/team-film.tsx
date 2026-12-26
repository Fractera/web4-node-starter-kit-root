// @local — the scene «the core, the Pult, fifteen phones» (Roma to the core, Telegram 2425, 2436) as one piece for two places: the home's section «A team or a family on one server» and the first
// screen of «Launch» (2458). On a computer it is a film that plays once and stands; on a phone, a touch screen and with «reduce motion» — its still picture with three callouts.
import Image from "next/image"
import { pictureAlt } from "@/lib/picture-alt"
import { FilmVideo } from "./film-stage/video.client"
import p from "./film-stage/player.module.css"
import t from "./team.module.css"
import type { ControlWords } from "./words"

/** `first` — on a first screen: the picture is asked for at once. The words inside are Russian on a Russian page and English on every other one. */
export function TeamFilm({ lang, heading, control, sizes, className = t.stage, first = false }: { lang: string; heading: string; control: ControlWords; sizes: string; className?: string; first?: boolean }) {
  const spoken = lang === "ru" ? "ru" : "en"
  const loading = first ? "eager" : "lazy"
  return (
    <div data-block="hs582" className={className}>
      <FilmVideo src={`/home/team/${spoken}.mp4`} control={control} once fit={t.film}>
        <div data-block="hs583" className={p.first}><Image src={`/home/team/first-${spoken}.webp`} alt="" width={1080} height={1000} sizes={sizes} loading={loading} className={t.picture} /></div>
        <div data-block="hs584" className={p.whole}><Image src={`/home/team/whole-${spoken}.webp`} alt={pictureAlt(heading)} width={1080} height={1000} sizes={sizes} loading={loading} className={t.picture} /></div>
      </FilmVideo>
    </div>
  )
}
