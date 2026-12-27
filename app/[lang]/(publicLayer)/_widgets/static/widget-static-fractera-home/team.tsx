// @local — the screen «A team or a family on one server» (Roma to the core, Telegram 2418, 2426, 2444, 2026-12-26), right after «Architecture»: one server for everybody, an agent of
// one's own for each, and a service bought once serves them all. Its film is his scene (2425, 2436): the core, the Pult on a tablet joined to it by a cord, fifteen phones; a press in the
// Pult lifts a phone and names its Personal HQ. It plays once and stands. The words inside it are Russian on the Russian home and English on every other one, only the alt is translated.
import { Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { backBand } from "./back"
import { LaunchLink } from "../widget-static-next-pages/more-link"
import h from "./home.module.css"
import { Copy, SceneStage, StepScreen } from "./screens"
import { TeamFilm } from "./team-film"
import type { HomeWords } from "./words"

export function Team({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="team" addr={["hs580", "hs581"]} band={cn(h.sec, backBand("l"))} side="l" back="class">
      <SceneStage fills caption={w.team.caption}>
        <TeamFilm lang={lang} heading={w.team.title} control={w.architecture.board.control} sizes="(max-width: 44rem) 100vw, (max-width: 68rem) 86vw, 50vw" />
      </SceneStage>
      <Copy labels={w.screens} step={w.team} icon={<Users />} more={<LaunchLink lang={lang} hash="#person" />} />
    </StepScreen>
  )
}
