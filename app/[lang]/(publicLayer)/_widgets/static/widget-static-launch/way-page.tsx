// @local — a page for one way to launch, /<lang>/launch/<slug> (Roma to the core, 2596: «для каждого из них мы создаем отдельную страницу где детально рассказываем только про этот варианты»). The words are the ones
// he read on «Launch» (2360): first screen with the facts of the comparison beside it, the steps, what is inside, the limits, its own grid of prices, at the foot the other ways only (other-ways.tsx).
import "@fontsource-variable/geologica/wght.css"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Clock, Gift, Infinity as NoLimit, Layers, OctagonX, Rocket, Wrench, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { launchHref } from "@/lib/menu/own-pages"
import { pictureAlt } from "@/lib/picture-alt"
import { cn } from "@/lib/utils"
import a from "../widget-static-architecture/architecture.module.css"
import home from "../widget-static-fractera-home/home.module.css"
import screen from "../widget-static-fractera-home/screens.module.css"
import { teamSceneWords } from "../widget-static-fractera-home/team-scene/words"
import { Whole } from "../widget-static-fractera-home/whole"
import { homeWords } from "../widget-static-fractera-home/words"
import { PartnerSection } from "../widget-static-partners/partner-section"
import { BuildingLink, MoreLink, PlaceLink, PlainLink, StartersLink } from "../widget-static-next-pages/more-link"
import { OrderKey, OrderWindow, type OrderKind } from "./order.client"
import { OtherWays } from "./other-ways"
import { Prices } from "./prices"
import { Ends, Steps } from "./steps"
import { WAY_ICON } from "./way-icons"
import { wayHref, WAYS, type PageId, type WayId } from "./ways"
import { launchWords, priced, type LaunchWords } from "./words"
import s from "./launch.module.css"
import h from "./hub.module.css"

/** What a way sells, by the key of its order. */
const ORDER: Partial<Record<PageId, OrderKind>> = { hq: "hq", ready: "year", all: "month", together: "together", team: "team" }

function Ordering({ lang, w, children }: { lang: string; w: LaunchWords; children: ReactNode }) {
  const kinds = {
    year: { name: w.ready.kicker, line: w.ready.gold, per: w.prices.year, steps: w.order.year }, month: { name: w.all.kicker, line: w.all.gold, per: w.prices.month, steps: w.order.month },
    together: { name: w.together.kicker, line: w.together.gold, steps: w.order.together }, team: { name: w.team.kicker, line: w.team.gold, steps: w.order.team },
    hq: { name: w.hq.kicker, line: priced(w.hq.gold, lang), per: w.prices.month, steps: w.order.hq },
  }
  return <OrderWindow lang={lang} words={{ kinds, gb: w.prices.gb, backup: w.prices.switch, law: w.order.law, ask: w.order.ask, pay: w.order.pay }} ui={appDialogUi(lang)}>{children}</OrderWindow>
}

/** The red key of the page: it opens the window of the order, or leads down to the grid or to the steps. */
function Main({ id, lang, w }: { id: PageId; lang: string; w: LaunchWords }) {
  const kind = ORDER[id], price = id === "person" ? "" : priced(w.hub.ways[id].price, lang)
  const bare = buttonVariants({ variant: "bare", size: "bare" })
  if (kind === "hq" || kind === "together" || kind === "team") return <OrderKey kind={kind} tone="red">{kind === "team" ? priced(w.order.teamButton.replace("{price}", "{first}"), lang) : w.order.button.replace("{price}", price)}</OrderKey>
  if (kind) return <a data-block="lw010" href="#prices" className={cn(bare, home.btn, home.btnP)}>{w.prices.title}<ArrowDown aria-hidden /></a>
  return <a data-block="lw011" href="#steps" className={cn(bare, home.btn, home.btnP)}>{homeWords(lang).screens.how}<ArrowDown aria-hidden /></a>
}

/** The way in five lines, the ones of the comparison, the price above them. */
function Facts({ id, lang, w }: { id: WayId; lang: string; w: LaunchWords }) {
  const [, who, does, , ai, minus] = w.compare.rows[WAYS.findIndex((x) => x.id === id)], names = w.compare.head
  const rows = [[names[1], who], [names[2], does], [names[4], ai], [names[5], minus]]
  return (
    <div data-block="lw020" className={h.facts}>
      <p data-block="lw021" className={h.factsPrice}><span data-block="lw022">{names[3]}</span><b data-block="lw023">{priced(w.hub.ways[id].price, lang)}</b></p>
      <dl data-block="lw024">{rows.map(([name, text]) => <div data-block="lw025" key={name}><dt data-block="lw026">{name}</dt><dd data-block="lw027">{text}</dd></div>)}</dl>
    </div>
  )
}

/** Three boxes: what is inside and what is not. */
function Boxes({ rows }: { rows: readonly (readonly [LucideIcon, string, string])[] }) {
  return <div data-block="lc068" className={s.boxes}>{rows.map(([Icon, name, text]) => <div data-block="lc069" key={name}><H3 data-block="lc070" className={s.stepName}><Icon aria-hidden />{name}</H3><p data-block="lc071">{text}</p></div>)}</div>
}

function More({ id, lang, w }: { id: PageId; lang: string; w: LaunchWords }) {
  const to = (x: PageId) => <PlainLink href={wayHref(lang, x)} label={x === "person" ? w.hub.addPerson : w[x].title} />
  if (id === "computer") return <>{to("server")}<MoreLink lang={lang} page="projects" /></>
  if (id === "server") return <>{to("computer")}{to("domain")}<PlaceLink lang={lang} /></>
  if (id === "domain" || id === "ready") return to("person")
  if (id === "hq" || id === "all") return <StartersLink lang={lang} />
  if (id === "team") return <BuildingLink lang={lang} />
  if (id === "person") return <>{to("domain")}{to("ready")}</>
  return to("computer")
}

export function WayPage({ lang, id }: { lang: string; id: PageId }) {
  const w = launchWords(lang), t = w[id], Icon = WAY_ICON[id], kind = ORDER[id], steps = "steps" in t ? t.steps : null, scene = teamSceneWords(lang).lang
  const boxes = id === "all" ? ([[NoLimit, w.all.freeTitle, w.all.free], [Gift, w.all.startersTitle, w.all.starters], [Clock, w.all.paidTitle, w.all.paid]] as const) : id === "hq" ? ([[Layers, ...w.hq.boxes[0]], [Wrench, ...w.hq.boxes[1]], [OctagonX, ...w.hq.boxes[2]]] as unknown as [LucideIcon, string, string][]) : null
  const page = (
    <div data-block="lw001" className={cn("dark", home.page)}>
      <section data-block="lw002" id="top" className={cn(home.sec, home.bgHero, screen.screen)}>
        <div data-block="lw003" className={cn(home.inner, h.opening)}>
          <div data-block="lw004">
            <p data-block="lw005" className={cn(home.brandRow, h.trail)}><Link data-block="lw006" href={launchHref(lang)} className={home.brand}><i aria-hidden><Rocket /></i>{w.hero.brand}</Link><span data-block="lw007" className={h.here}><Icon aria-hidden />{t.kicker}</span>{kind ? <span data-block="lc023" className={s.soon}><Clock aria-hidden />{w.labels.soon}</span> : null}</p>
            <H1 data-block="lw008" className={cn(home.h1, a.h1)}><Whole text={t.title} /></H1>
            <p data-block="lw009" className={home.sub}>{priced(t.gold, lang)}</p>
            <P data-block="lw012" className={cn(screen.body, h.lead)}>{t.text}</P>
            {id === "server" ? <P data-block="lc171" className={cn(screen.body, h.lead)}>{w.hero.element}</P> : null}
            <div data-block="lw013" className={cn(home.btns, h.keys)}>
              <Main id={id} lang={lang} w={w} />
              <Link data-block="lw014" href={launchHref(lang)} className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnG)}>{w.hub.allWays}</Link>
            </div>
          </div>
          {id === "person" ? <Image src={`/home/team/scene/whole-${scene}.webp`} alt={pictureAlt(t.title)} width={1620} height={1335} sizes="(max-width: 68rem) 92vw, 46vw" loading="eager" className={h.scene} /> : <Facts id={id} lang={lang} w={w} />}
        </div>
      </section>
      <section data-block="lw015" id="how" className={cn(home.sec, home.bgNight, screen.screen)}>
        <div data-block="lw016" className={home.inner}>
          <H2 data-block="lw017" className={cn("font-sans", home.h2)}>{homeWords(lang).screens.how}</H2>
          {steps ? <Steps id={id} lang={lang} steps={steps} /> : null}
          {boxes ? <Boxes rows={boxes} /> : null}
          {id === "all" ? <><H3 data-block="lc072" className={screen.h4}>{w.all.modelTitle}</H3><P data-block="lc073" className={cn(screen.body, s.wide)}>{w.all.model}</P></> : null}
          <Ends L={w.labels} t={t} />
          {kind === "hq" || kind === "together" || kind === "team" ? <Main id={id} lang={lang} w={w} /> : null}
          <div data-block="lw018"><More id={id} lang={lang} w={w} /></div>
        </div>
      </section>
      {kind === "year" || kind === "month" ? <section data-block="lw019" className={cn(home.sec, home.bgViolet)}><div data-block="lw030" className={home.inner}><Prices lang={lang} way={kind} /></div></section> : null}
      {id === "hq" || id === "together" || id === "team" ? <PartnerSection lang={lang} of={id} /> : null}
      <OtherWays lang={lang} current={id} />
    </div>
  )
  return kind ? <Ordering lang={lang} w={w}>{page}</Ordering> : page
}
