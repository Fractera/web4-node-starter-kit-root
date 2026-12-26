// @local — the screen «A team or a family on one server» (Roma to the core, Telegram 2418, 2426, 2444, 2026-12-26), right after «Architecture»: one server for everybody, an agent of
// one's own for each, and a service bought once serves them all. Its film is his scene (2425, 2436): the core, the Pult on a tablet joined to it by a cord, fifteen phones; a press in the
// Pult lifts a phone and names its Personal HQ. It plays once and stands. The words inside it are Russian on the Russian home and English on every other one, only the alt is translated.
import Image from "next/image"
import { Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { pictureAlt } from "@/lib/picture-alt"
import { LaunchLink } from "../widget-static-next-pages/more-link"
import { FilmVideo } from "./film-stage/video.client"
import p from "./film-stage/player.module.css"
import h from "./home.module.css"
import { Copy, SceneStage, StepScreen } from "./screens"
import t from "./team.module.css"
import type { HomeWords } from "./words"

const SIZES = "(max-width: 44rem) 100vw, (max-width: 68rem) 86vw, 50vw"

export function Team({ lang, w }: { lang: string; w: HomeWords }) {
  const spoken = lang === "ru" ? "ru" : "en"
  return (
    <StepScreen id="team" addr={["hs580", "hs581"]} band={cn(h.sec, t.band)} side="l">
      <SceneStage fills caption={w.team.caption}>
        <div data-block="hs582" className={t.stage}>
          <FilmVideo src={`/home/team/${spoken}.mp4`} control={w.architecture.board.control} once fit={t.film}>
            <div data-block="hs583" className={p.first}><Image src={`/home/team/first-${spoken}.webp`} alt="" width={1080} height={1000} sizes={SIZES} className={t.picture} /></div>
            <div data-block="hs584" className={p.whole}><Image src={`/home/team/whole-${spoken}.webp`} alt={pictureAlt(w.team.title)} width={1080} height={1000} sizes={SIZES} className={t.picture} /></div>
          </FilmVideo>
        </div>
      </SceneStage>
      <Copy labels={w.screens} step={w.team} icon={<Users />} more={<LaunchLink lang={lang} hash="#person" />} />
    </StepScreen>
  )
}
