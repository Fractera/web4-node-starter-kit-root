// @local — the scene «the core, the Pult, fifteen phones» (Roma to the core, Telegram 2425, 2436) in the home's section «A team or a family on one server»: the same scene without a ground as on the first screen of
// «Launch» (team-scene/), since his picture of a class stands behind it (2707). On a computer it plays once and stands; on a phone, a touch screen and with «reduce motion» — its still picture with three callouts.
import Image from "next/image"
import { pictureAlt } from "@/lib/picture-alt"
import { FilmPlayer } from "./film-stage/player.client"
import p from "./film-stage/player.module.css"
import t from "./team.module.css"
import { teamSceneWords } from "./team-scene/words"
import type { ControlWords } from "./words"

/** The words inside are Russian on a Russian page and English on every other one. */
export function TeamFilm({ lang, heading, control, sizes }: { lang: string; heading: string; control: ControlWords; sizes: string }) {
  const words = teamSceneWords(lang)
  const still = (name: string, alt: string) => <Image src={`/home/team/scene/${name}-${words.lang}.webp`} alt={alt} width={1620} height={1335} sizes={sizes} loading="lazy" className={t.picture} />
  return (
    <div data-block="hs582" className={t.stage}>
      <FilmPlayer film="team" words={words} control={control} once wide={1080}>
        <div data-block="hs583" className={p.first}>{still("first", "")}</div>
        <div data-block="hs584" className={p.whole}>{still("whole", pictureAlt(heading))}</div>
      </FilmPlayer>
    </div>
  )
}
