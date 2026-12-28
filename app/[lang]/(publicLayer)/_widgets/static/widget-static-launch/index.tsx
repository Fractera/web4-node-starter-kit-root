// @local — the page «Launch», /<lang>/launch (Roma to the core, Telegram 2179-2285, 2025; made anew by 2596, 2026-12-27: «человек должен зайти и суметь тезисно просмотреть какой из вариантов ему лучше подходит»):
// a map of the eight ways, a short screen for each in the look of the home, the comparison, the questions, a helper that chooses. Everything at length stands on the page of the way (way-page.tsx).
import "@fontsource-variable/geologica/wght.css"
import { ArrowRight, Check, Rocket } from "lucide-react"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { Buttons } from "../widget-static-architecture"
import a from "../widget-static-architecture/architecture.module.css"
import { backBand } from "../widget-static-fractera-home/back"
import { GoldLine } from "../widget-static-fractera-home/gold-line"
import home from "../widget-static-fractera-home/home.module.css"
import screen from "../widget-static-fractera-home/screens.module.css"
import { Recipe, StepScreen } from "../widget-static-fractera-home/screens"
import { TeamScene } from "../widget-static-fractera-home/team-scene"
import { Whole } from "../widget-static-fractera-home/whole"
import { homeWords } from "../widget-static-fractera-home/words"
import { PartnerSection } from "../widget-static-partners/partner-section"
import { PlainLink } from "../widget-static-next-pages/more-link"
import { Chooser } from "./chooser.client"
import { Shot } from "./steps"
import { WAY_ICON } from "./way-icons"
import { lineOf, wayHref, WAYS, type Way } from "./ways"
import { launchWords, priced, type LaunchWords } from "./words"
import s from "./launch.module.css"
import h from "./hub.module.css"

/** The name of a way and its line of the comparison, by its place in the list. */
const rowOf = (w: LaunchWords, x: Way) => w.compare.rows[WAYS.indexOf(x)]

/** The eight ways on one screen, in three columns by whose hands do the work; each leads down to its short screen. */
function WayMap({ lang, w }: { lang: string; w: LaunchWords }) {
  return (
    <section data-block="lh010" id="ways" className={cn(home.sec, h.fall, h.map)}>
      <nav data-block="lh011" aria-labelledby="ways-title" className={home.inner}>
        <H2 data-block="lh012" id="ways-title" className={cn("font-sans", home.h2)}>{w.hub.map.title}</H2>
        <GoldLine text={w.hub.map.gold} />
        <div data-block="lh013" className={h.groups}>
          {w.hub.groups.map((name, g) => (
            <div data-block="lh014" key={name} className={h.group}>
              <H3 data-block="lh015" className={h.groupName}>{name}</H3>
              <ul data-block="lh016">
                {WAYS.filter((x) => x.group === g).map((x) => {
                  const Icon = WAY_ICON[x.id], [title, who] = rowOf(w, x)
                  return (
                    <li data-block="lh017" key={x.id} className={cn(h.entry, x.id === "hq" && h.pick)}>
                      <span data-block="lh018" aria-hidden className={screen.tile}><Icon /></span>
                      <span data-block="lh019" className={h.entryText}>
                        <a data-block="lh020" href={`#${x.id}`}>{title}</a>
                        <span data-block="lh021">{lineOf(w, x) ?? who}</span>
                        <b data-block="lh022">{priced(w.hub.ways[x.id].price, lang)}</b>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </section>
  )
}

/** A way in short: what happens, an example, the price, who pays for the intelligence, and the door to its page. */
function Short({ lang, w, x, at }: { lang: string; w: LaunchWords; x: Way; at: number }) {
  const t = w.hub.ways[x.id], side = at % 2 ? "l" : "r", Icon = WAY_ICON[x.id], [name, , , , ai] = rowOf(w, x)
  const shot = <div data-block="lh030" className={cn(screen.sceneStage, h.picture)}><Shot heading={t.h} shot={x.shot} sizes="(max-width: 68rem) 92vw, 46vw" /></div>
  return (
    <StepScreen id={x.id} addr={["lh031", "lh032"]} band={cn(home.sec, backBand(side), h.fall, h.short)} side={side} back={x.back}>
      {side === "l" ? shot : null}
      <div data-block="lh033" className={screen.copy}>
        <p data-block="lh034" className={screen.kicker}><span data-block="lh035" aria-hidden className={screen.tile}><Icon /></span>{name}</p>
        <H2 data-block="lh036" className={cn("font-sans", screen.h3)}><Whole text={t.h} /></H2>
        <GoldLine text={t.gold} />
        <P data-block="lh037" className={screen.body}>{t.text}</P>
        <p data-block="lh038" className={h.price}><b data-block="lh039">{priced(t.price, lang)}</b><span data-block="lh040">{w.compare.head[4]}: {ai.charAt(0).toLowerCase() + ai.slice(1)}</span></p>
        <Recipe label={homeWords(lang).screens.example} text={t.example} />
        <Link data-block="lh041" href={wayHref(lang, x.id)} aria-label={`${w.hub.more}: ${name}`} className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnG, h.door)}>{w.hub.more}<ArrowRight aria-hidden /></Link>
      </div>
      {side === "r" ? shot : null}
    </StepScreen>
  )
}

function Compare({ lang, w }: { lang: string; w: LaunchWords }) {
  return (
    <section data-block="lc080" id="compare" className={cn(home.sec, h.fall, screen.screen)}>
      <div data-block="lc081" className={home.inner}>
        <span data-block="lh050" id="prices" className={h.anchor} />
        <H2 data-block="lc082" className={cn("font-sans", home.h2)}>{w.compare.title}</H2>
        <p data-block="lc083" className={home.goldLine}>{w.compare.gold}</p>
        <div data-block="lc084" className={cn(s.striped, h.slim)} role="table" aria-label={w.compare.title}>
          <div data-block="lc085" role="row" className={s.compareTop}>{w.compare.head.map((x) => <span data-block="lc086" role="columnheader" key={x}>{x}</span>)}</div>
          {w.compare.rows.map((r, n) => <div data-block="lc087" role="row" key={r[0]} className={cn(WAYS[n].id === "hq" && h.pickRow)}>{r.map((c, i) => <span data-block="lc088" role={i ? "cell" : "rowheader"} data-name={w.compare.head[i]} key={w.compare.head[i]}>{i ? c : <Link data-block="lh051" href={wayHref(lang, WAYS[n].id)}>{c}</Link>}</span>)}</div>)}
        </div>
        <span data-block="lh052" id="person" className={h.anchor} />
        <PlainLink href={wayHref(lang, "person")} label={w.hub.addPerson} />
      </div>
    </section>
  )
}

export function Launch({ lang }: { lang: string }) {
  const w = launchWords(lang)
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: w.faq.items.map(([q, text]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text } })) }
  const cards = WAYS.map((x) => ({ id: x.id, name: rowOf(w, x)[0], who: rowOf(w, x)[1], price: priced(w.hub.ways[x.id].price, lang), href: wayHref(lang, x.id), why: w.hub.choose.why[x.id] }))
  return (
    <div data-block="lc050" className={cn("dark", home.page)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <section data-block="lc051" id="top" className={cn(home.sec, h.glow, screen.screen, h.first)}>
        <div data-block="lc052" className={cn(home.inner, s.halves)}>
          <div data-block="lc053">
            <div data-block="lc054" className={home.brandRow}><span data-block="lc055" className={home.brand}><i aria-hidden><Rocket /></i>{w.hero.brand}</span></div>
            <H1 data-block="lc056" className={cn(home.h1, a.h1)}><Whole text={w.hero.h1} /></H1>
            <p data-block="lc057" className={home.sub}>{w.hero.gold}</p>
            <P data-block="lc058" className={cn(screen.body, a.lead)}>{w.hero.lead}</P>
            <Buttons lang={lang} get={w.hero.get} code={w.hero.code} to={wayHref(lang, "computer")} second={{ label: w.hero.jump, href: "#choose" }} />
            <ul data-block="lc059" className={home.facts}>{w.hero.facts.map((f) => <li data-block="lc060" key={f}><Check aria-hidden />{f}</li>)}</ul>
          </div>
          <TeamScene lang={lang} heading={w.hero.h1} control={homeWords(lang).architecture.board.control} />
        </div>
      </section>
      <WayMap lang={lang} w={w} />
      {WAYS.map((x, at) => <Short key={x.id} lang={lang} w={w} x={x} at={at} />)}
      <Compare lang={lang} w={w} />
      <PartnerSection lang={lang} />
      <section data-block="lc090" id="faq" className={cn(home.sec, h.fall)}>
        <div data-block="lc091" className={cn(home.inner, home.narrow)}>
          <H2 data-block="lc092" className={cn("font-sans", home.h2)}>{w.faq.title}</H2>
          <p data-block="lc093" className={home.goldLine}>{w.faq.gold}</p>
          <dl data-block="lc094" className={a.lines}>{w.faq.items.map(([q, text]) => <div data-block="lc095" key={q}><dt data-block="lc096">{q}</dt><dd data-block="lc097">{text}</dd></div>)}</dl>
        </div>
      </section>
      <section data-block="lh060" id="choose" className={cn(home.sec, h.fall)}>
        <div data-block="lh061" className={home.inner}>
          <H2 data-block="lh062" className={cn("font-sans", home.h2)}>{w.hub.choose.title}</H2>
          <GoldLine text={w.hub.choose.gold} />
          <Chooser words={w.hub.choose} cards={cards} />
        </div>
      </section>
      <section data-block="lc098" id="get" className={cn(home.sec, h.glow, home.final, home.center)}>
        <div data-block="lc099" className={cn(home.inner, home.narrow)}><H2 data-block="lc100" className={home.finalH}>{w.final.title}</H2><P data-block="lc140" className={cn(screen.body, a.finalText)}>{w.final.text}</P><div data-block="lc141" className={a.finalBtns}><Buttons lang={lang} get={w.final.get} code={w.final.code} to={wayHref(lang, "computer")} /></div></div>
      </section>
    </div>
  )
}
