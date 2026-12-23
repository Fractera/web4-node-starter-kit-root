"use client"
// @local — the two scenes of Projects' landing on the home (Roma, Telegram 1106: «Из чего состоит дело … целиком как есть без изменений»;
// 1110: «анимацию из этого экрана Каждому делу своя модель»): the tool `phone-film`'s scenes taken as they are, with Projects' own feeding
// (Fractera/fractera-projects d64508e, scenes.client.tsx) — their words in ru or en (every other language watches the English scene) and
// their pictures from public/film/. A scene starts when it comes before the eyes and takes its narrow layout by itself.
import { useMemo } from "react"
import FilmAnatomy, { type AnatomyScenario } from "@/_tools/phone-film/client/anatomy.client"
import FilmFork from "@/_tools/phone-film/client/fork.client"
import type { RoutingScenario } from "@/_tools/phone-film/client/routing.client"
import anatomyEn from "@/_tools/phone-film/scenarios/fractera-anatomy/anatomy.en.json"
import anatomyRu from "@/_tools/phone-film/scenarios/fractera-anatomy/anatomy.json"
import routingEn from "@/_tools/phone-film/scenarios/fractera-routing/routing.en.json"
import routingRu from "@/_tools/phone-film/scenarios/fractera-routing/routing.json"

/** A scenario names its pictures by file; here they are served from /public/film/<folder>/. */
function withPictures<T>(scenario: unknown, folder: string): T {
  return JSON.parse(JSON.stringify(scenario), (key, value) => ((key === "picture" || key === "backdrop") && typeof value === "string" && !value.startsWith("/") ? `/film/${folder}/${value}` : value)) as T
}

/** «What a matter is made of»: the card turns, opens into its layers, its two buttons open the artifact and the matter's own chat. */
export function AnatomyScene({ lang }: { lang: string }) {
  // the flat Sagrada behind the cards gave its place to the street behind the whole screen (Roma to the core, 1638: `back="street"`)
  const scenario = useMemo(() => ({ ...withPictures<AnatomyScenario>(lang === "ru" ? anatomyRu : anatomyEn, "fractera-anatomy"), backdrop: undefined }), [lang])
  return <FilmAnatomy scenario={scenario} />
}

/** «Each matter gets its own model»: one message's matters travel a track to Haiku, Sonnet and Opus, each at its own effort. */
export function ForkScene({ lang }: { lang: string }) {
  const scenario = useMemo(() => withPictures<RoutingScenario>(lang === "ru" ? routingRu : routingEn, "fractera-routing"), [lang])
  return <FilmFork scenario={scenario} />
}
