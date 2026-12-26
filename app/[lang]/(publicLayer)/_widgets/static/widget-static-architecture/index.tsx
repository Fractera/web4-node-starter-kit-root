// @local — the page «Architecture», /<lang>/ai-workspace-architect (Roma to the core, Telegram 1751, 1771, 1773, 1780, 2026-12-24): a technical page for people who take it for
// a wrapper over a chat. In the look of the home: its bands, its type and its buttons are the home's own files. First the film with the laptop, the one of the home's
// #architecture, then sixteen parts: how it is built, where to check it, what to take, where it ends. No story and no invented person. Whole without JavaScript.
import { pictureAlt } from "@/lib/picture-alt"
import "@fontsource-variable/geologica/wght.css"
import Link from "next/link"
import { ArrowDown, ArrowRight, Check, CircleAlert, Github, Image as ImageIcon, PackageOpen, ScanSearch, Waypoints } from "lucide-react"
import { StaticImage } from "@/components/media/static-image.server"
import { buttonVariants } from "@/components/ui/button"
import { H1, H2, H3, P } from "@/components/ui/typography"
import { branchChild } from "@/lib/page-tree"
import { cn } from "@/lib/utils"
import { docLang } from "@/lib/menu/own-pages"
import { BoardFilm, mainNames } from "../widget-static-fractera-home/architecture/board-film"
import film from "../widget-static-fractera-home/architecture/hero.module.css"
import root from "../widget-static-fractera-home/architecture/landing.module.css"
import { NO_PICTURE } from "../widget-static-fractera-home/back"
import { LaunchButton } from "../widget-static-fractera-home/launch-button"
import home from "../widget-static-fractera-home/home.module.css"
import screen from "../widget-static-fractera-home/screens.module.css"
import { Whole } from "../widget-static-fractera-home/whole"
import { homeWords } from "../widget-static-fractera-home/words"
import { secondWord } from "../widget-static-next-pages/words"
import { LaunchLink, MoreLink } from "../widget-static-next-pages/more-link"
import { PARTS, placeLabel, REPO, type Place } from "./parts"
import pictures from "./pictures.json"
import { archWords, type ArchWords } from "./words"
import s from "./architecture.module.css"

export const ARCH_BRANCH = ["(publicLayer)", "ai-workspace-architect"]

function Places({ lang, list }: { lang: string; list: Place[] }) {
  return (
    <span data-block="ar031" className={s.places}>
      {list.map(([label, to]) => {
        const href = to.replace("{lang}", lang), out = href.startsWith("http")
        return <a data-block="ar032" key={href} href={href} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{placeLabel(label, lang)}</a>
      })}
    </span>
  )
}

/** The standard of the first screen (Roma to the core, 2372): the red «Launch», the button of the page itself, the repository of Fractera as its mark. `to` — where the red one leads when not to «Launch». */
export function Buttons({ lang, get, code, to, second }: { lang: string; get: string; code: string; to?: string; second?: { label: string; href: string } }) {
  const bare = buttonVariants({ variant: "bare", size: "bare" })
  return (
    <div data-block="ar014" className={cn(home.btns, second && home.three)}>
      <LaunchButton lang={lang} label={get} to={to} />
      {second ? <a data-block="ar016b" href={second.href} className={cn(bare, home.btn, home.btnG)}>{second.label}<ArrowDown aria-hidden /></a> : null}
      <a data-block="ar015" href={REPO} target="_blank" rel="noopener noreferrer" aria-label={code} className={cn(bare, home.btn, home.btnG, second && home.btnGit)}><Github aria-hidden />{second ? <span className={home.btnGitText}>{code}</span> : code}</a>
    </div>
  )
}

/** The first screen: the words on the left, the film of the motherboard and the laptop on the right (Roma, Telegram 1780). The page «Starters» opens with it too (1977). */
export function First({ lang, w, second }: { lang: string; w: ArchWords["hero"]; second: { label: string; href: string } }) {
  const board = homeWords(lang).architecture.board
  return (
    <div data-block="ar010" className={cn(root.root, "dark")}>
      <section data-block="ar011" id="top" className={cn(film.hero, s.first)}>
        <div data-block="ar012" className={film.ground} aria-hidden>
          <picture>
            <source media="(max-width: 68rem)" srcSet={NO_PICTURE} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/back/board.avif" alt="" decoding="async" />
          </picture>
        </div>
        <div data-block="ar013" className={film.halves}>
          <div data-block="ar016" className={film.words}>
            <div data-block="ar017" className={home.brandRow}>
              <span data-block="ar018" className={home.brand}><i aria-hidden><Waypoints /></i>{w.brand}</span>
              <a data-block="ar019" href={REPO} target="_blank" rel="noopener noreferrer" className={home.badge}><Github aria-hidden />{w.open}</a>
            </div>
            <H1 data-block="ar020" className={cn(home.h1, s.h1)}><Whole text={w.h1} /></H1>
            <p data-block="ar021" className={home.sub}>{w.gold}</p>
            <P data-block="ar022" className={cn(screen.body, s.lead)}>{w.lead}</P>
            <Buttons lang={lang} get={w.get} code={w.code} second={second} />
            <ul data-block="ar023" className={home.facts}>{w.facts.map((f) => <li data-block="ar024" key={f}><Check aria-hidden />{f}</li>)}</ul>
            <p data-block="ar025" className={film.caption}>{w.note}</p>
          </div>
          <div data-block="ar026" className={film.scene}><BoardFilm lang={lang} words={board} heading={w.h1} /></div>
        </div>
        <ul data-block="ar027" className={film.names}>{mainNames(board).map((n) => <li data-block="ar028" key={n}>{n}</li>)}</ul>
      </section>
    </div>
  )
}

function Part({ lang, w, at }: { lang: string; w: ArchWords; at: number }) {
  const part = PARTS[at], t = w.sections[part.id], L = w.labels, right = at % 2 === 0
  const page = branchChild(ARCH_BRANCH, part.slug)
  return (
    <section data-block="ar040" id={part.id} className={cn(home.sec, right ? home.bgNight : cn(home.bgViolet, s.dusk), screen.screen, right ? screen.sr : screen.sl)}>
      <div data-block="ar041" className={screen.inner}>
        {right ? null : <Picture heading={t.title} slug={part.slug} />}
        <div data-block="ar042" className={screen.copy}>
          <p data-block="ar043" className={screen.kicker}><span data-block="ar044" aria-hidden className={cn(screen.tile, s.num)}>{at + 1}</span>{t.kicker}</p>
          <H2 data-block="ar045" className={cn("font-sans", screen.h3)}><Whole text={t.title} /></H2>
          <p data-block="ar046" className={home.goldLine}>{t.gold}</p>
          <H3 data-block="ar047" className={screen.h4}>{L.how}</H3>
          <P data-block="ar048" className={screen.body}>{t.how}</P>
          {part.pages ? <div data-block="ar061" className={s.pages}>{part.pages.map((page) => <MoreLink key={page} lang={lang} page={page} />)}</div> : null}
          {part.id === "vps" ? <LaunchLink lang={lang} hash="#server" /> : null}
          <ul data-block="ar049" className={s.rows}>
            <li data-block="ar050"><ScanSearch aria-hidden /><div data-block="ar051"><H3 data-block="hxb5e" className={s.rowName}>{L.check}</H3><p data-block="ar052">{t.check}</p><Places lang={lang} list={part.check} /></div></li>
            <li data-block="ar053"><PackageOpen aria-hidden /><div data-block="ar054"><H3 data-block="m7p1v" className={s.rowName}>{L.take}</H3><p data-block="ar055">{t.take}</p><Places lang={lang} list={part.take} /></div></li>
            <li data-block="ar056"><CircleAlert aria-hidden /><div data-block="ar057"><H3 data-block="oech1" className={s.rowName}>{L.limit}</H3><p data-block="ar058">{t.limit}</p></div></li>
          </ul>
          {page ? <Link data-block="ar059" href={`/${docLang(lang)}/ai-workspace-architect/${part.slug}`} hrefLang={docLang(lang)} aria-label={`${L.more}: ${t.title}`} className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnG, s.more)}>{L.more}<ArrowRight aria-hidden /></Link> : null}
        </div>
        {right ? <Picture heading={t.title} slug={part.slug} /> : null}
      </div>
    </section>
  )
}

/** The picture of a part, 4:3. Until it comes, one and the same place in every section (Roma to the core, Telegram 1784); its alt is there too (1822). */
function Picture({ heading, slug }: { heading: string; slug: string }) {
  const src = (pictures as Record<string, string>)[slug], alt = pictureAlt(heading)
  if (src) return <div data-block="ar062" className={screen.sceneStage}><StaticImage src={src} alt={alt} sizes="(max-width: 68rem) 92vw, 44vw" className={s.drawn} /></div>
  return <div data-block="ar060" role="img" aria-label={alt} className={cn(screen.sceneStage, s.picture)}><ImageIcon aria-hidden /></div>
}

export function Architecture({ lang }: { lang: string }) {
  const w = archWords(lang)
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: w.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  return (
    <div data-block="ar001" className={cn("dark", home.page)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <First lang={lang} w={w.hero} second={{ label: secondWord("parts", lang), href: `#${PARTS[0].id}` }} />
      {PARTS.map((p, i) => <Part key={p.id} lang={lang} w={w} at={i} />)}
      <Lines id="limits" w={w.limits} band={home.bgNight} />
      <Lines id="faq" w={w.faq} band={home.bgViolet} />
      <section data-block="ar080" id="get" className={cn(home.sec, home.bgHero, home.final, home.center)}>
        <div data-block="ar081" className={cn(home.inner, home.narrow)}>
          <H2 data-block="ar082" className={home.finalH}>{w.final.title}</H2>
          <P data-block="ar083" className={cn(screen.body, s.finalText)}>{w.final.text}</P>
          <div data-block="ar084" className={s.finalBtns}><Buttons lang={lang} get={w.final.get} code={w.final.code} /></div>
        </div>
      </section>
    </div>
  )
}

/** The limits and the questions: a heading, a gold line and plain rows, all open. */
function Lines({ id, w, band }: { id: string; w: ArchWords["limits"]; band: string }) {
  return (
    <section data-block="ar070" id={id} className={cn(home.sec, band)}>
      <div data-block="ar071" className={cn(home.inner, home.narrow)}>
        <H2 data-block="ar072" className={cn("font-sans", home.h2)}>{w.title}</H2>
        <p data-block="ar073" className={home.goldLine}>{w.gold}</p>
        <dl data-block="ar074" className={s.lines}>
          {w.items.map(([name, text]) => <div data-block="ar075" key={name}><dt data-block="q6mm2">{name}</dt><dd data-block="ou18c">{text}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}
