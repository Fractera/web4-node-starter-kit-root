// @local — the page «Building», /<lang>/ai-agents-for-websites-and-apps (Roma to the core, Telegram 2079, 2026-12-25): what an owner of a business gets when agents build
// the site and the apps. The look and the tone of the page «Architecture»: its bands, type, buttons and rows are taken from there and from the home. The first screen is a
// still picture, two phones with one product, a drawing callout over each as on the home (Roma, 2117). Whole without JavaScript.
import { pictureAlt } from "@/lib/picture-alt"
import "@fontsource-variable/geologica/wght.css"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { ArrowRight, Check, CircleAlert, Clock, Github, Hammer, Image as ImageIcon, TrendingUp } from "lucide-react"
import { StaticImage } from "@/components/media/static-image.server"
import { buttonVariants } from "@/components/ui/button"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { BUILDING, docLang } from "@/lib/menu/own-pages"
import { branchChild } from "@/lib/page-tree"
import { cn } from "@/lib/utils"
import { Buttons } from "../widget-static-architecture"
import a from "../widget-static-architecture/architecture.module.css"
import { REPO } from "../widget-static-architecture/parts"
import { AppsCallout } from "../widget-static-fractera-home/apps-callout.client"
import duo from "../widget-static-fractera-home/apps-duo.module.css"
import home from "../widget-static-fractera-home/home.module.css"
import { RealPhone } from "../widget-static-fractera-home/real-phone"
import screen from "../widget-static-fractera-home/screens.module.css"
import { Whole } from "../widget-static-fractera-home/whole"
import appEn from "./app-en.webp"
import appRu from "./app-ru.webp"
import { PARTS } from "./parts"
import pictures from "./pictures.json"
import siteEn from "./site-en.webp"
import siteRu from "./site-ru.webp"
import { buildWords, type BuildWords } from "./words"
import s from "./building.module.css"
import { secondWord } from "../widget-static-next-pages/words"

export const BUILD_BRANCH = ["(publicLayer)", BUILDING]

/** «Coming soon» in the place of a button (Roma, 2079): the Mini Apps for customers and the phone apps. */
export function Soon({ lang, paper }: { lang: string; /** on the paper of a document */ paper?: boolean }) {
  return <span data-block="bd001" className={cn(s.soon, paper && s.paper)}><Clock aria-hidden />{buildWords(lang).labels.soon}</span>
}

function Screen({ src, alt }: { src: StaticImageData; alt: string }) {
  return <Image src={src} alt={alt} placeholder="blur" priority sizes="(max-width: 44rem) 184px, (max-width: 68rem) 232px, 304px" className={duo.full} />
}

function First({ lang, w }: { lang: string; w: BuildWords["hero"] }) {
  const ru = lang === "ru"
  return (
    <section data-block="bd010" id="top" className={s.first}>
      <div data-block="bd011" className={cn(home.inner, s.halves)}>
        <div data-block="bd012">
          <div data-block="bd013" className={home.brandRow}>
            <span data-block="bd014" className={home.brand}><i aria-hidden><Hammer /></i>{w.brand}</span>
            <a data-block="bd015" href={REPO} target="_blank" rel="noopener noreferrer" className={home.badge}><Github aria-hidden />{w.open}</a>
          </div>
          <H1 data-block="bd016" className={cn(home.h1, a.h1)}><Whole text={w.h1} /></H1>
          <p data-block="bd017" className={home.sub}>{w.gold}</p>
          <P data-block="bd018" className={cn(screen.body, a.lead)}>{w.lead}</P>
          <Buttons lang={lang} get={w.get} code={w.code} second={{ label: secondWord("ready", lang), href: `#${PARTS[0].id}` }} />
          <ul data-block="bd019" className={home.facts}>{w.facts.map((f) => <li data-block="bd020" key={f}><Check aria-hidden />{f}</li>)}</ul>
        </div>
        <div data-block="bd021" className={s.phones}>
          <div data-block="bd022" className={cn(duo.duo, s.duo)}>
            <RealPhone side="l" glass="#fbf1e8" className={cn(duo.stage, duo.left)}><Screen src={ru ? siteRu : siteEn} alt={pictureAlt(w.h1, w.site)} /></RealPhone>
            <RealPhone side="r" glass="#efeff4" className={cn(duo.stage, duo.right)}><Screen src={ru ? appRu : appEn} alt={pictureAlt(w.h1, w.app)} /></RealPhone>
            <AppsCallout text={w.left} side="l" delay={0.3} className={cn(duo.calloutL, s.call)} />
            <AppsCallout text={w.right} side="r" delay={1.5} className={cn(duo.calloutR, s.call)} />
          </div>
          <p data-block="bd026" className={cn(s.caption, home.center)}>{w.note}</p>
        </div>
      </div>
    </section>
  )
}

/** The picture of a part, 4:3; until Roma's drawing comes, the same quiet place as on «Architecture» (1784). */
function Picture({ heading, id }: { heading: string; id: string }) {
  const src = (pictures as Record<string, string>)[id], alt = pictureAlt(heading)
  if (src) return <div data-block="bd030" className={screen.sceneStage}><StaticImage src={src} alt={alt} sizes="(max-width: 68rem) 92vw, 44vw" className={a.drawn} /></div>
  return <div data-block="bd031" role="img" aria-label={alt} className={cn(screen.sceneStage, a.picture)}><ImageIcon aria-hidden /></div>
}

function Part({ lang, w, at }: { lang: string; w: BuildWords; at: number }) {
  const part = PARTS[at], t = w.sections[part.id], L = w.labels, right = at % 2 === 0
  const page = branchChild(BUILD_BRANCH, part.slug)
  return (
    <section data-block="bd040" id={part.id} className={cn(home.sec, right ? home.bgNight : cn(home.bgViolet, a.dusk), screen.screen, right ? screen.sr : screen.sl)}>
      <div data-block="bd041" className={screen.inner}>
        {right ? null : <Picture heading={t.title} id={part.id} />}
        <div data-block="bd042" className={screen.copy}>
          <p data-block="bd043" className={screen.kicker}><span data-block="bd044" aria-hidden className={cn(screen.tile, a.num)}>{at + 1}</span>{t.kicker}</p>
          <H2 data-block="bd045" className={cn("font-sans", screen.h3)}><Whole text={t.title} /></H2>
          <p data-block="bd046" className={home.goldLine}>{t.gold}</p>
          <H3 data-block="bd047" className={screen.h4}>{L.how}</H3>
          <P data-block="bd048" className={screen.body}>{t.how}</P>
          <ul data-block="bd049" className={a.rows}>
            <li data-block="bd050"><TrendingUp aria-hidden /><div data-block="bd051"><H3 data-block="bd052" className={a.rowName}>{L.gives}</H3><p data-block="bd053">{t.gives}</p></div></li>
            <li data-block="bd054"><CircleAlert aria-hidden /><div data-block="bd055"><H3 data-block="bd056" className={a.rowName}>{L.limit}</H3><p data-block="bd057">{t.limit}</p></div></li>
          </ul>
          <div data-block="bd058" className={s.foot}>
            {part.soon ? <Soon lang={lang} /> : null}
            {page ? <Link data-block="bd059" href={`/${docLang(lang)}/${BUILDING}/${part.slug}`} hrefLang={docLang(lang)} aria-label={`${L.more}: ${t.title}`} className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnG)}>{L.more}<ArrowRight aria-hidden /></Link> : null}
          </div>
        </div>
        {right ? <Picture heading={t.title} id={part.id} /> : null}
      </div>
    </section>
  )
}

export function Building({ lang }: { lang: string }) {
  const w = buildWords(lang)
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: w.faq.items.map(([q, text]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text } })) }
  return (
    <div data-block="bd060" className={cn("dark", home.page)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <First lang={lang} w={w.hero} />
      {PARTS.map((p, i) => <Part key={p.id} lang={lang} w={w} at={i} />)}
      <section data-block="bd070" id="faq" className={cn(home.sec, home.bgViolet)}>
        <div data-block="bd071" className={cn(home.inner, home.narrow)}>
          <H2 data-block="bd072" className={cn("font-sans", home.h2)}>{w.faq.title}</H2>
          <p data-block="bd073" className={home.goldLine}>{w.faq.gold}</p>
          <dl data-block="bd074" className={a.lines}>
            {w.faq.items.map(([q, text]) => <div data-block="bd075" key={q}><dt data-block="bd076">{q}</dt><dd data-block="bd077">{text}</dd></div>)}
          </dl>
        </div>
      </section>
      <section data-block="bd080" id="get" className={cn(home.sec, home.bgHero, home.final, home.center)}>
        <div data-block="bd081" className={cn(home.inner, home.narrow)}>
          <H2 data-block="bd082" className={home.finalH}>{w.final.title}</H2>
          <P data-block="bd083" className={cn(screen.body, a.finalText)}>{w.final.text}</P>
          <div data-block="bd084" className={a.finalBtns}><Buttons lang={lang} get={w.final.get} code={w.final.code} /></div>
        </div>
      </section>
    </div>
  )
}
