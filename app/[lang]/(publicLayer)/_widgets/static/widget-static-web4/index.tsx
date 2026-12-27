// @local — the page «Web4-A2A», /<lang>/web4-a2a (Roma to the core, Telegram 2618, 2622, 2026-12-27): Lagrix, the concept of a network of agents, as a layer above the nodes of Fractera.
// Built of the home's own parts: its bands, type, buttons, step screens and the film of the network (2662); the six drawings are Roma's (2677-2682, `public/web4/melt-<screen>.webp`; no blurred preview, for they are transparent; sent as they are, 90-145 KB: one size of one of them hung in the image service for good on 2026-12-27). Whole without JavaScript.
import "@fontsource-variable/geologica/wght.css"
import "@fontsource-variable/shantell-sans/wght.css"
import { ArrowUpRight, Check, FileCheck2, Layers2, type LucideIcon, Network, Radar, Route, Scale, Send, Star, Waypoints } from "lucide-react"
import Image from "next/image"
import { StaticImage } from "@/components/media/static-image.server"
import { buttonVariants } from "@/components/ui/button"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { pictureAlt } from "@/lib/picture-alt"
import { cn } from "@/lib/utils"
import { Buttons } from "../widget-static-architecture"
import a from "../widget-static-architecture/architecture.module.css"
import { backBand, type BackName } from "../widget-static-fractera-home/back"
import { NetworkScene, networkBand } from "../widget-static-fractera-home/film-stage/network"
import { GoldLine } from "../widget-static-fractera-home/gold-line"
import home from "../widget-static-fractera-home/home.module.css"
import screen from "../widget-static-fractera-home/screens.module.css"
import { StepScreen } from "../widget-static-fractera-home/screens"
import { Whole } from "../widget-static-fractera-home/whole"
import { homeWords } from "../widget-static-fractera-home/words"
import h from "../widget-static-launch/hub.module.css"
import l from "../widget-static-launch/launch.module.css"
import { lagrixHref, sponsorChat, web4Words, type Web4Words } from "./words"
import s from "./web4.module.css"

const bare = buttonVariants({ variant: "bare", size: "bare" })
const LOOK: Record<string, { icon: LucideIcon; back: BackName }> = {
  layers: { icon: Layers2, back: "crawl" },
  discovery: { icon: Radar, back: "servers" },
  reputation: { icon: Star, back: "flow" },
  payments: { icon: FileCheck2, back: "banks" },
  network: { icon: Network, back: "city" },
  migration: { icon: Route, back: "airport" },
  equal: { icon: Scale, back: "liberty" },
}

/** The proof beside «equal terms» (Roma, 2625): the condition the contracts must meet, word for word, and the links that open it at its line. */
function Proof({ p }: { p: Web4Words["equal"]["proof"] }) {
  return (
    <figure data-block="w4a43" className={cn(screen.sceneStage, h.facts, s.proof)}>
      <figcaption data-block="w4a44">{p.label}</figcaption>
      <blockquote data-block="w4a45"><b data-block="w4a46">{p.head}</b> {p.quote}</blockquote>
      <p data-block="w4a47">{p.how}</p>
      <ul data-block="w4a48">{p.links.map(([name, href]) => <li data-block="w4a49" key={href}><a data-block="w4a62" href={href} target="_blank" rel="noopener">{name}<ArrowUpRight aria-hidden /></a></li>)}</ul>
    </figure>
  )
}

function Screen({ x, at, proof }: { x: Web4Words["screens"][number]; at: number; proof?: Web4Words["equal"]["proof"] }) {
  const { icon: Icon, back } = LOOK[x.id], side = at % 2 ? "l" : "r"
  const shot = proof ? <Proof p={proof} /> : <div data-block="w4a30" className={cn(screen.sceneStage, h.picture)}><div data-block="w4a29"><Image src={`/web4/melt-${x.id}.webp`} alt={pictureAlt(x.title)} width={1280} height={720} unoptimized className={s.drawing} /></div></div>
  return (
    <StepScreen id={x.id} addr={["w4a31", "w4a32"]} band={cn(home.sec, backBand(side), h.fall, h.short)} side={side} back={back}>
      {side === "l" ? shot : null}
      <div data-block="w4a33" className={screen.copy}>
        <p data-block="w4a34" className={screen.kicker}><span data-block="w4a35" aria-hidden className={screen.tile}><Icon /></span>{x.kicker}</p>
        <H2 data-block="w4a36" className={cn("font-sans", screen.h3)}><Whole text={x.title} /></H2>
        <GoldLine text={x.gold} />
        <P data-block="w4a37" className={screen.body}>{x.text}</P>
        <ul data-block="w4a38" className={a.rows}>
          {x.facts.map(([name, text]) => <li data-block="w4a39" key={name}><Check aria-hidden /><div data-block="w4a40"><H3 data-block="w4a41" className={a.rowName}>{name}</H3><p data-block="w4a42">{text}</p></div></li>)}
        </ul>
      </div>
      {side === "r" ? shot : null}
    </StepScreen>
  )
}

export function Web4({ lang }: { lang: string }) {
  const w = web4Words(lang)
  return (
    <div data-block="w4a50" className={cn("dark", home.page)}>
      <section data-block="w4a51" id="top" className={cn(home.sec, backBand("r"), networkBand, screen.screen, h.first)}>
        <div data-block="w4a52" className={cn(home.inner, l.halves)}>
          <div data-block="w4a53">
            <div data-block="w4a54" className={home.brandRow}><span data-block="w4a55" className={home.brand}><i aria-hidden><Waypoints /></i>{w.brand}</span></div>
            <H1 data-block="w4a56" className={cn(home.h1, a.h1)}><Whole text={w.h1} /></H1>
            <p data-block="w4a57" className={home.sub}>{w.gold}</p>
            <P data-block="w4a58" className={cn(screen.body, a.lead)}>{w.lead}</P>
            <Buttons lang={lang} get={w.get} code={w.code} second={{ label: w.jump, href: "#layers" }} />
            <ul data-block="w4a59" className={home.facts}>{w.facts.map((f) => <li data-block="w4a60" key={f}><Check aria-hidden />{f}</li>)}</ul>
          </div>
          <div data-block="w4a61" className={s.opening}><NetworkScene lang={lang} heading={w.h1} control={homeWords(lang).architecture.board.control} first /></div>
        </div>
      </section>
      {w.screens.map((x, at) => <Screen key={x.id} x={x} at={at} />)}
      <Screen x={w.equal} at={w.screens.length} proof={w.equal.proof} />
      <section data-block="w4a70" id="sponsors" className={cn(home.sec, h.fall)}>
        <div data-block="w4a71" className={cn(home.inner, s.sheet)}>
          <div data-block="w4a72">
            <H2 data-block="w4a73" className={cn("font-sans", s.sheetTitle)}>{w.sponsors.title}</H2>
            <p data-block="w4a74" className={s.sheetGold}>{w.sponsors.gold}</p>
            <P data-block="w4a75" className={s.sheetText}>{w.sponsors.text}</P>
          </div>
          <a data-block="w4a76" href={sponsorChat(lang)} target="_blank" rel="noopener noreferrer" className={cn(bare, home.btn, home.btnP)}><Send aria-hidden />{w.sponsors.button}</a>
        </div>
      </section>
      <section data-block="w4a80" id="lagrix" className={cn(home.sec, h.glow, home.final, home.center)}>
        <div data-block="w4a81" className={cn(home.inner, home.narrow)}>
          <H2 data-block="w4a82" className={home.finalH}>{w.final.title}</H2>
          <P data-block="w4a83" className={cn(screen.body, a.finalText)}>{w.final.text}</P>
          <div data-block="w4a84" className={cn(home.btns, home.btnsCenter)}><a data-block="w4a85" href={lagrixHref(lang)} target="_blank" rel="noopener" className={cn(bare, home.btn, home.btnP)}>{w.final.button}<ArrowUpRight aria-hidden /></a></div>
          <div data-block="w4a86" className={s.founder}>
            <StaticImage src="/web4/roma-armstrong.webp" alt={pictureAlt(w.final.title, w.founder.name)} sizes="9rem" />
            <div data-block="w4a87"><p data-block="w4a88" className={s.note}>{w.founder.note}</p><p data-block="w4a89"><b data-block="w4a90">{w.founder.name}</b><span data-block="w4a91">{w.founder.role}</span></p></div>
          </div>
        </div>
      </section>
    </div>
  )
}
