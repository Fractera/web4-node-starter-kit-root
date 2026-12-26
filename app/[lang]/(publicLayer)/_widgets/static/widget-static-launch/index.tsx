// @local — the page «Launch», /<lang>/launch (Roma to the core, Telegram 2179, 2181, 2183, 2185, 2193, 2198-2285, 2026-12-25): seven ways to launch Fractera, from one's own computer to an introduction in a company.
// The bands, the type and the buttons are the home's and the architecture's; every step has the picture Roma drew and a window for its video.
import "@fontsource-variable/geologica/wght.css"
import { ArrowDown, ArrowUpRight, Building2, Check, CircleAlert, Clock, Eye, Gift, Globe, Image as ImageIcon, Infinity as NoLimit, ListChecks, Monitor, Package, QrCode, Rocket, Server, Sparkles, UsersRound, type LucideIcon } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { StaticImage } from "@/components/media/static-image.server"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { pictureAlt } from "@/lib/picture-alt"
import { cn } from "@/lib/utils"
import { Buttons } from "../widget-static-architecture"
import a from "../widget-static-architecture/architecture.module.css"
import home from "../widget-static-fractera-home/home.module.css"
import screen from "../widget-static-fractera-home/screens.module.css"
import { TeamFilm } from "../widget-static-fractera-home/team-film"
import team from "../widget-static-fractera-home/team.module.css"
import { Whole } from "../widget-static-fractera-home/whole"
import { homeWords } from "../widget-static-fractera-home/words"
import { BuildingLink, MoreLink, PlaceLink, StartersLink } from "../widget-static-next-pages/more-link"
import { OrderKey, OrderWindow } from "./order.client"
import { Prices } from "./prices"
import { TelegramHelp } from "./telegram-help"
import { StepWindow } from "./step-window.client"
import pictures from "./pictures.json"
import { dollars, FIRST, launchWords, TOGETHER, type LaunchWords } from "./words"
import s from "./launch.module.css"

type Labels = LaunchWords["labels"]

/** The pictures of the steps in their order, by the name of the file (Roma drew them himself, 2246-2326). */
const SHOTS: Record<string, string[]> = { computer: ["claude", "fork", "link", "bot", "start"], server: ["rent", "password", "install"], domain: ["name", "records", "certificates"], person: ["voice", "phone", "agent"], together: ["hour", "screen", "first"], team: ["request", "talk", "plan"] }

function Square({ heading, big, shot }: { heading: string; big?: boolean; shot: string }) {
  return <div data-block="lc170" data-shot={shot} className={cn(s.shot, big && s.big)}><StaticImage src={(pictures as Record<string, string>)[shot]} alt={pictureAlt(heading)} sizes={big ? "(max-width: 68rem) 92vw, 60rem" : "(max-width: 44rem) 92vw, 17rem"} /></div>
}

function Head({ n, L, icon: Icon, t, soon }: { n?: number; L: Labels; icon: LucideIcon; t: { kicker: string; title: string; gold: string; text: string }; soon?: boolean }) {
  return (
    <div data-block="lc020" className={s.head}>
      <p data-block="lc021" className={screen.kicker}><span data-block="lc022" aria-hidden className={screen.tile}><Icon /></span>{n ? `${L.way} ${n} · ` : ""}{t.kicker}{soon ? <span data-block="lc023" className={s.soon}><Clock aria-hidden />{L.soon}</span> : null}</p>
      <H2 data-block="lc024" className={cn("font-sans", screen.h3)}><Whole text={t.title} /></H2>
      <p data-block="lc025" className={home.goldLine}>{t.gold}</p>
      <P data-block="lc026" className={screen.body}>{t.text}</P>
    </div>
  )
}

/** The addresses of a step: a partner's link is marked for search engines as paid, its words say so to people. */
export function Links({ items, inside }: { items: string[][]; inside?: boolean }) {
  if (!items.length) return null
  return <ul data-block="lc142" className={cn(s.links, inside && s.inside)}>{items.map(([name, href]) => <li data-block="lc143" key={href}><a data-block="lc144" href={href} target="_blank" rel={href.includes("anrdoezrs") ? "sponsored noopener noreferrer" : "noopener noreferrer"}>{name}<ArrowUpRight aria-hidden /></a></li>)}</ul>
}

// Roma, 2235: under every step a button «Video guide» that opens a window in the middle of the screen, with a control for the full width; a drawing of the way through the site will play there, a picture until then.
function Steps({ id, lang, steps, links, telegram = [] }: { id: string; lang: string; steps: string[][]; links: string[][][]; telegram?: number[] }) {
  const { guide: g } = launchWords(lang), ui = appDialogUi(lang)
  return (
    <ol data-block="lc030" className={s.steps}>
      {steps.map(([name, text], i) => (
        <li data-block="lc031" key={name}>
          <Square heading={name} shot={SHOTS[id][i]} />
          <div data-block="lc032">
            <H3 data-block="lc033" className={s.stepName}><span data-block="lc034" aria-hidden>{i + 1}</span>{name}</H3><p data-block="lc035">{text}</p>
            <Links items={links[i]} />
            <div data-block="lc145" className={s.actions}>
              <StepWindow button={g.button} label={`${g.button}: ${name}`} title={`${g.step} ${i + 1}. ${name}`} description={text} ui={ui} wide={g.wide} narrow={g.narrow} picture={<Square heading={name} big shot={SHOTS[id][i]} />}>
                <p data-block="lc146" className={s.guideNote}>{g.note}</p>
                <Links items={links[i]} inside />
              </StepWindow>
              {telegram.includes(i) ? <TelegramHelp lang={lang} /> : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

function Ends({ L, t }: { L: Labels; t: { need?: string; result: string; limit: string } }) {
  const rows: [LucideIcon, string, string | undefined][] = [[ListChecks, L.need, t.need], [Eye, L.result, t.result], [CircleAlert, L.limit, t.limit]]
  return <ul data-block="lc040" className={cn(a.rows, s.ends)}>{rows.map(([Icon, name, text]) => text ? <li data-block="lc041" key={name}><Icon aria-hidden /><div data-block="lc042"><H3 data-block="lc043" className={a.rowName}>{name}</H3><p data-block="lc044">{text}</p></div></li> : null)}</ul>
}

export function Launch({ lang }: { lang: string }) {
  const w = launchWords(lang), L = w.labels, way = (id: string, violet: boolean) => ({ id, className: cn(home.sec, violet ? home.bgViolet : home.bgNight, screen.screen) }), inner = cn(home.inner, s.column)
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: w.faq.items.map(([q, text]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text } })) }
  const guided = [{ id: "computer", icon: Monitor, t: w.computer, telegram: [3, 4] }, { id: "server", icon: Server, t: w.server }, { id: "domain", icon: Globe, t: w.domain }] as const
  const kinds = {
    year: { name: w.ready.kicker, line: w.ready.gold, per: w.prices.year, steps: w.order.year }, month: { name: w.all.kicker, line: w.all.gold, per: w.prices.month, steps: w.order.month },
    together: { name: w.together.kicker, line: w.together.gold, steps: w.order.together }, team: { name: w.team.kicker, line: w.team.gold, steps: w.order.team },
  }
  return (
    <OrderWindow lang={lang} words={{ kinds, gb: w.prices.gb, backup: w.prices.switch, open: w.order.open, law: w.order.law, pay: w.order.pay }} ui={appDialogUi(lang)}>
    <div data-block="lc050" className={cn("dark", home.page)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <section data-block="lc051" id="top" className={cn(home.sec, home.bgHero, screen.screen)}>
        <div data-block="lc052" className={cn(home.inner, s.halves)}>
          <div data-block="lc053">
            <div data-block="lc054" className={home.brandRow}><span data-block="lc055" className={home.brand}><i aria-hidden><Rocket /></i>{w.hero.brand}</span></div>
            <H1 data-block="lc056" className={cn(home.h1, a.h1)}><Whole text={w.hero.h1} /></H1>
            <p data-block="lc057" className={home.sub}>{w.hero.gold}</p>
            <P data-block="lc058" className={cn(screen.body, a.lead)}>{w.hero.lead}</P>
            <P data-block="lc171" className={cn(screen.body, a.lead)}>{w.hero.element}</P>
            <Buttons lang={lang} get={w.hero.get} code={w.hero.code} to="#computer" second={{ label: w.hero.jump, href: "#compare" }} />
            <ul data-block="lc059" className={home.facts}>{w.hero.facts.map((f) => <li data-block="lc060" key={f}><Check aria-hidden />{f}</li>)}</ul>
          </div>
          <TeamFilm lang={lang} heading={w.hero.h1} control={homeWords(lang).architecture.board.control} sizes="(max-width: 68rem) 92vw, 46vw" className={team.card} first />
        </div>
      </section>
      {guided.map(({ id, icon, t, ...more }, i) => (
        <section data-block="lc062" key={id} {...way(id, i % 2 === 1)}><div data-block="lc063" className={inner}><Head n={i + 1} L={L} icon={icon} t={t} /><Steps id={id} lang={lang} steps={t.steps} links={w.links[id]} telegram={"telegram" in more ? [...more.telegram] : []} /><Ends L={L} t={t} />{id === "computer" ? <MoreLink lang={lang} page="projects" /> : id === "server" ? <PlaceLink lang={lang} /> : null}</div></section>
      ))}
      <section data-block="lc172" {...way("person", true)}><div data-block="lc173" className={inner}><Head L={L} icon={QrCode} t={w.person} /><Steps id="person" lang={lang} steps={w.person.steps} links={w.links.person} /><Ends L={L} t={w.person} /></div></section>
      <section data-block="lc174" {...way("together", false)}><div data-block="lc175" className={inner}><Head n={4} L={L} icon={UsersRound} t={w.together} soon /><Steps id="together" lang={lang} steps={w.together.steps} links={w.links.together} /><Ends L={L} t={w.together} /><OrderKey kind="together" tone="red">{w.order.button.replace("{price}", dollars(TOGETHER, lang))}</OrderKey></div></section>
      <section data-block="lc064" {...way("ready", true)}><div data-block="lc065" className={inner}><Head n={5} L={L} icon={Package} t={w.ready} soon /><Ends L={L} t={w.ready} /><Prices lang={lang} /></div></section>
      <section data-block="lc066" {...way("all", false)}>
        <div data-block="lc067" className={inner}>
          <Head n={6} L={L} icon={Sparkles} t={w.all} soon />
          <div data-block="lc068" className={s.boxes}>
            {([[NoLimit, w.all.freeTitle, w.all.free], [Gift, w.all.startersTitle, w.all.starters], [Clock, w.all.paidTitle, w.all.paid]] as const).map(([Icon, name, text]) => <div data-block="lc069" key={name}><H3 data-block="lc070" className={s.stepName}><Icon aria-hidden />{name}</H3><p data-block="lc071">{text}</p></div>)}
          </div>
          <H3 data-block="lc072" className={screen.h4}>{w.all.modelTitle}</H3>
          <P data-block="lc073" className={cn(screen.body, s.wide)}>{w.all.model}</P>
          <Ends L={L} t={w.all} />
          <div data-block="lc176"><StartersLink lang={lang} /></div>
          <a data-block="lc074" href="#prices" className={cn(buttonVariants({ variant: "bare", size: "bare" }), s.jump)}>{w.prices.title}<ArrowDown aria-hidden className={s.up} /></a>
        </div>
      </section>
      <section data-block="lc075" {...way("team", true)}><div data-block="lc076" className={inner}><Head n={7} L={L} icon={Building2} t={w.team} soon /><Steps id="team" lang={lang} steps={w.team.steps} links={w.links.team} /><Ends L={L} t={w.team} /><OrderKey kind="team" tone="red">{w.order.teamButton.replace("{price}", dollars(FIRST, lang))}</OrderKey><BuildingLink lang={lang} /></div></section>
      <section data-block="lc080" {...way("compare", false)}>
        <div data-block="lc081" className={inner}>
          <H2 data-block="lc082" className={cn("font-sans", home.h2)}>{w.compare.title}</H2>
          <p data-block="lc083" className={home.goldLine}>{w.compare.gold}</p>
          <div data-block="lc084" className={s.striped} role="table" aria-label={w.compare.title}>
            <div data-block="lc085" role="row" className={s.compareTop}>{w.compare.head.map((h) => <span data-block="lc086" role="columnheader" key={h}>{h}</span>)}</div>
            {w.compare.rows.map((r) => <div data-block="lc087" role="row" key={r[0]}>{r.map((c, i) => <span data-block="lc088" role={i ? "cell" : "rowheader"} data-name={w.compare.head[i]} key={w.compare.head[i]}>{c}</span>)}</div>)}
          </div>
        </div>
      </section>
      <section data-block="lc090" id="faq" className={cn(home.sec, home.bgViolet)}>
        <div data-block="lc091" className={cn(home.inner, home.narrow)}>
          <H2 data-block="lc092" className={cn("font-sans", home.h2)}>{w.faq.title}</H2>
          <p data-block="lc093" className={home.goldLine}>{w.faq.gold}</p>
          <dl data-block="lc094" className={a.lines}>{w.faq.items.map(([q, text]) => <div data-block="lc095" key={q}><dt data-block="lc096">{q}</dt><dd data-block="lc097">{text}</dd></div>)}</dl>
        </div>
      </section>
      <section data-block="lc098" id="get" className={cn(home.sec, home.bgHero, home.final, home.center)}>
        <div data-block="lc099" className={cn(home.inner, home.narrow)}><H2 data-block="lc100" className={home.finalH}>{w.final.title}</H2><P data-block="lc140" className={cn(screen.body, a.finalText)}>{w.final.text}</P><div data-block="lc141" className={a.finalBtns}><Buttons lang={lang} get={w.final.get} code={w.final.code} to="#computer" /></div></div>
      </section>
    </div>
    </OrderWindow>
  )
}
