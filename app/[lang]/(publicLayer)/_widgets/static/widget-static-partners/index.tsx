// @local — the page of the partner programme, /<lang>/ai-agent-affiliate-program (Roma to the core, Telegram 2607, 2627, 2026-12-27): what a partner gets, the road to it, an example of the sum, whom it suits, the questions.
// Built of the parts of the home and of «Launch». Whole without JavaScript; the only island is the window with the door to the chat.
import "@fontsource-variable/geologica/wght.css"
import Link from "next/link"
import { ArrowDown, ArrowRight, GraduationCap, Handshake, type LucideIcon, Megaphone, UsersRound } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import a from "../widget-static-architecture/architecture.module.css"
import { GoldLine } from "../widget-static-fractera-home/gold-line"
import home from "../widget-static-fractera-home/home.module.css"
import screen from "../widget-static-fractera-home/screens.module.css"
import { Whole } from "../widget-static-fractera-home/whole"
import h from "../widget-static-launch/hub.module.css"
import l from "../widget-static-launch/launch.module.css"
import { wayHref, type WayId } from "../widget-static-launch/ways"
import { PartnerAsk } from "./ask.client"
import s from "./partners.module.css"
import { partnerChat, partnerWords } from "./words"

const WHO: LucideIcon[] = [Megaphone, GraduationCap, UsersRound]

export function Partners({ lang }: { lang: string }) {
  const w = partnerWords(lang), ask = <PartnerAsk label={w.ask} chat={partnerChat(lang)} words={w.window} ui={appDialogUi(lang)} />
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: w.faq.items.map(([q, text]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text } })) }
  return (
    <div data-block="pn001" className={cn("dark", home.page)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <section data-block="pn002" id="top" className={cn(home.sec, h.glow, screen.screen, h.first)}>
        <div data-block="pn003" className={cn(home.inner, h.opening)}>
          <div data-block="pn004">
            <div data-block="pn005" className={home.brandRow}><span data-block="pn006" className={home.brand}><i aria-hidden><Handshake /></i>{w.brand}</span></div>
            <H1 data-block="pn007" className={cn(home.h1, a.h1)}><Whole text={w.h1} /></H1>
            <p data-block="pn008" className={home.sub}>{w.gold}</p>
            <P data-block="pn009" className={cn(screen.body, h.lead)}>{w.lead}</P>
            <div data-block="pn010" className={home.btns}>{ask}<a data-block="pn011" href="#steps" className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnG)}>{w.how}<ArrowDown aria-hidden /></a></div>
          </div>
          <div data-block="pn012" className={h.facts}>
            <p data-block="pn013" className={s.ratesTitle}>{w.rates.title}</p>
            {w.rates.rows.map(([sum, name, text, more, way]) => (
              <div data-block="pn014" key={way} className={s.rate}>
                <b data-block="pn015">{sum}</b>
                <div data-block="pn016"><H2 data-block="pn017" className={cn("font-sans", s.rateName)}>{name}</H2><p data-block="pn018">{text}</p><Link data-block="pn019" href={wayHref(lang, way as WayId)}>{more}<ArrowRight aria-hidden /></Link></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section data-block="pn020" id="steps" className={cn(home.sec, h.fall)}>
        <div data-block="pn021" className={home.inner}>
          <H2 data-block="pn022" className={cn("font-sans", home.h2)}>{w.steps.title}</H2>
          <GoldLine text={w.steps.gold} />
          <ol data-block="pn023" className={s.road}>
            {w.steps.items.map(([name, text], i) => <li data-block="pn024" key={name}><span data-block="pn025" aria-hidden className={home.num}>{i + 1}</span><div data-block="pn026"><H3 data-block="pn027" className={l.stepName}>{name}</H3><p data-block="pn028">{text}</p></div></li>)}
          </ol>
        </div>
      </section>
      <section data-block="pn030" id="sum" className={cn(home.sec, h.fall, screen.screen)}>
        <div data-block="pn031" className={home.inner}>
          <H2 data-block="pn032" className={cn("font-sans", home.h2)}>{w.sum.title}</H2>
          <GoldLine text={w.sum.gold} />
          <div data-block="pn033" className={s.sums} role="table" aria-label={w.sum.title}>
            <div data-block="pn034" role="row" className={s.sumsHead}>{w.sum.head.map((x) => <span data-block="pn035" role="columnheader" key={x}>{x}</span>)}</div>
            {w.sum.rows.map((r) => <div data-block="pn036" role="row" key={r[0]}>{r.map((c, i) => <span data-block="pn037" role={i ? "cell" : "rowheader"} data-name={w.sum.head[i]} key={w.sum.head[i]}>{c}</span>)}</div>)}
          </div>
        </div>
      </section>
      <section data-block="pn040" id="who" className={cn(home.sec, h.fall)}>
        <div data-block="pn041" className={home.inner}>
          <H2 data-block="pn042" className={cn("font-sans", home.h2)}>{w.who.title}</H2>
          <GoldLine text={w.who.gold} />
          <div data-block="pn043" className={l.boxes}>{w.who.items.map(([name, text], i) => { const Icon = WHO[i]; return <div data-block="pn044" key={name}><H3 data-block="pn045" className={l.stepName}><Icon aria-hidden />{name}</H3><p data-block="pn046">{text}</p></div> })}</div>
        </div>
      </section>
      <section data-block="pn050" id="faq" className={cn(home.sec, h.fall)}>
        <div data-block="pn051" className={cn(home.inner, home.narrow)}>
          <H2 data-block="pn052" className={cn("font-sans", home.h2)}>{w.faq.title}</H2>
          <dl data-block="pn053" className={a.lines}>{w.faq.items.map(([q, text]) => <div data-block="pn054" key={q}><dt data-block="pn055">{q}</dt><dd data-block="pn056">{text}</dd></div>)}</dl>
        </div>
      </section>
      <section data-block="pn060" id="get" className={cn(home.sec, h.glow, home.final, home.center)}>
        <div data-block="pn061" className={cn(home.inner, home.narrow)}>
          <H2 data-block="pn062" className={home.finalH}>{w.final.title}</H2>
          <P data-block="pn063" className={cn(screen.body, a.finalText)}>{w.final.text}</P>
          <div data-block="pn064" className={cn(home.btns, home.btnsCenter)}>{ask}</div>
        </div>
      </section>
    </div>
  )
}
