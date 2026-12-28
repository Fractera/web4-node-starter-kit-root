// @local — Roma's screens 2–6 of the home (Telegram 1106, 1108, 1110): 2 «What a matter is made of», Projects' screen whole with its
// scene; 3 your own site or Telegram app, with Design's scene «Вишня» — only the animated phone and its pages, the band and the words
// stay the home's own (Roma 1136, 1150, 1158); 4 content with AI, with the scene «Студия ролика» (Roma 1261); 5 sales and the talk with clients, with its own film
// (to the core, 1495); then the agent in the browser with its film (1529, 1540); 6 «talk the way you like» with Projects' scene «Each matter gets its own model». Projects' pattern on the
// home's bands: the picture and the words side by side, the sides alternating.
import { Clapperboard, FileText, Handshake, Mail as MailIcon, MousePointerClick, PenLine, Radar, Route, Waypoints, ShoppingBag, Smartphone, Store } from "lucide-react"
import { cn } from "@/lib/utils"
import { AppsDuo } from "./apps-duo"
import a from "./apps-duo.module.css"
import { AppsMotion } from "./apps-motion.client"
import { backBand } from "./back"
import { Cherry } from "./cherry"
import { NetworkScene, networkBand } from "./film-stage/network"
import { FilmScene, VideoScene, videoBand } from "./film-stage/scene"
import { AnatomyScene, ForkScene } from "./scenes.client"
import { Studio } from "./studio"
import { Copy, SceneStage, StepScreen } from "./screens"
import type { HomeWords } from "./words"
import { WEB4, WEB4_LANGS } from "@/lib/menu/own-pages"
import { BuildingLink, MoreLink, PlainLink, StarterLink } from "../widget-static-next-pages/more-link"
import h from "./home.module.css"

export function Matter({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="matter" addr={["hs200", "hs201"]} band={cn(h.sec, backBand("l"))} side="l" back="street">
      <SceneStage caption={w.matter.caption}><AnatomyScene lang={lang} /></SceneStage>
      <Copy labels={w.screens} step={w.matter} icon={<FileText />} more={<MoreLink lang={lang} page="projects" />} />
    </StepScreen>
  )
}

export function Site({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="your-product" addr={["hs300", "hs301"]} band={cn(h.sec, backBand("r"))} side="r" back="crawl">
      <Copy labels={w.screens} step={w.site} icon={<Store />} more={<><MoreLink lang={lang} page="design" /><BuildingLink lang={lang} /></>} />
      <SceneStage><Cherry lang={lang} /></SceneStage>
    </StepScreen>
  )
}

export function Content({ w }: { w: HomeWords }) {
  return (
    <StepScreen id="content" addr={["hs400", "hs401"]} band={cn(h.sec, backBand("l"))} side="l" back="studio">
      <SceneStage><Studio w={w.studio} /></SceneStage>
      <Copy labels={w.screens} step={w.content} icon={<Clapperboard />} />
    </StepScreen>
  )
}

/** Posts in the author's own voice, posting on schedule and the figures that come back (Roma to the core, Telegram 2804) with its film (2825, 2878): `social/`, one post after another from the node to three networks. */
export function Posts({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="social-media" addr={["hs410", "hs411"]} band={cn(h.sec, backBand("r"))} side="r" back="podcast">
      <Copy labels={w.screens} step={w.posts} icon={<PenLine />} more={<StarterLink lang={lang} slug="social-media" />} />
      <SceneStage fills caption={w.posts.caption}><FilmScene film="social" lang={lang === "ru" ? "ru" : "en"} words={w.socialFilm} heading={w.posts.title} control={w.architecture.board.control} /></SceneStage>
    </StepScreen>
  )
}

/** The watch over competitors: the server looks, the model reads only the difference (Roma to the core, Telegram 2804) with its film (2831, 2860): `rivals/`, the site of a cake shop at two visits. */
export function Rivals({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="competitors" addr={["hs420", "hs421"]} band={cn(h.sec, backBand("l"))} side="l" back="race">
      <SceneStage fills caption={w.rivals.caption}><FilmScene film="rivals" lang={lang === "ru" ? "ru" : "en"} words={w.rivalsFilm} heading={w.rivals.title} control={w.architecture.board.control} /></SceneStage>
      <Copy labels={w.screens} step={w.rivals} icon={<Radar />} more={<StarterLink lang={lang} slug="competitor-monitoring" />} />
    </StepScreen>
  )
}

/** Sales and the talk with clients (Roma to the core, Telegram 1476) with its film (1495, 1519): `clients/`. */
export function Proactive({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="proactive" addr={["hs500", "hs501"]} band={cn(h.sec, backBand("r"))} side="r" back={lang === "ru" ? "sales" : "flow"}>
      <Copy labels={w.screens} step={w.proactive} icon={<Handshake />} />
      <SceneStage fills caption={w.proactive.caption}><FilmScene film="clients" lang={lang} words={w.clientsFilm} heading={w.proactive.title} control={w.architecture.board.control} /></SceneStage>
    </StepScreen>
  )
}

/** The agent in the browser (Roma to the core, Telegram 1529) with its film (1540, 1571): `browser/`. */
export function Browser({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="browser-use" addr={["hs550", "hs551"]} band={cn(h.sec, backBand("l"))} side="l" back="line">
      <SceneStage fills caption={w.browser.caption}><FilmScene film="browser" lang={lang} words={w.browserFilm} heading={w.browser.title} control={w.architecture.board.control} /></SceneStage>
      <Copy labels={w.screens} step={w.browser} icon={<MousePointerClick />} more={<StarterLink lang={lang} slug="browser" />} />
    </StepScreen>
  )
}

/** The agent and the mail (Roma to the core, Telegram 2525) with its film (2527, 2541, 2546): `mail/`, folders and letters around a phone with the real screens; Russian and English inside. */
export function Mail({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="mail" addr={["hs560", "hs561"]} band={cn(h.sec, backBand("r"))} side="r" back="parcels">
      <Copy labels={w.screens} step={w.mail} icon={<MailIcon />} more={<StarterLink lang={lang} slug="mail" />} />
      <SceneStage fills caption={w.mail.caption}><FilmScene film="mail" lang={lang === "ru" ? "ru" : "en"} words={w.mailFilm} heading={w.mail.title} control={w.architecture.board.control} /></SceneStage>
    </StepScreen>
  )
}

/** The marketplace of ready products (Roma to the core, Telegram 1604) with its film (1609, 1615): `market/`. Behind it a shopping centre of five storeys under a glass vault, drawn as the streets of London behind «planning the day». */
export function Market({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="marketplace" addr={["hs570", "hs571"]} band={cn(h.sec, backBand("l"), videoBand)} side="l">
      <SceneStage fills caption={w.market.caption}><VideoScene film="market" lang={lang} heading={w.market.title} spoken={w.marketFilm.shots} hall="mall-film" control={w.architecture.board.control} /></SceneStage>
      <Copy labels={w.screens} step={w.market} icon={<ShoppingBag />} />
    </StepScreen>
  )
}

/** The network of Web4 (Roma to the core, Telegram 2635, 2666): agents of different people through super-nodes; the film — `film-stage/network.tsx`. */
export function Network({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="network" addr={["hs590", "hs591"]} band={cn(h.sec, backBand("r"), networkBand)} side="r">
      <Copy labels={w.screens} step={w.network} icon={<Waypoints />} more={WEB4_LANGS.includes(lang) ? <PlainLink href={`/${lang}/${WEB4}`} label={w.network.more} /> : null} />
      <SceneStage fills caption={w.network.caption}><NetworkScene lang={lang} heading={w.network.title} control={w.architecture.board.control} /></SceneStage>
    </StepScreen>
  )
}

export function Talk({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="talk" addr={["hs600", "hs601"]} band={cn(h.sec, backBand("l"))} side="l" back="banks">
      <SceneStage caption={w.talk.caption}><ForkScene lang={lang} /></SceneStage>
      <Copy labels={w.screens} step={w.talk} icon={<Route />} />
    </StepScreen>
  )
}

/** «Two apps» — Projects' second screen moved whole (Roma, Telegram 1228), after the benefits; its words tell what the Pult does beyond the
 *  server: it watches the Personal HQs of several people from the side, judges the work and finds cheaper AI requests. */
export function Apps({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <StepScreen id="two-apps" addr={["hs700", "hs701"]} band={cn(h.sec, backBand("l"), a.sky)} side="l" back="team">
      <AppsDuo lang={lang} w={w.apps} />
      <Copy labels={w.screens} step={w.apps} icon={<Smartphone />} />
      <AppsMotion id="two-apps" />
    </StepScreen>
  )
}
