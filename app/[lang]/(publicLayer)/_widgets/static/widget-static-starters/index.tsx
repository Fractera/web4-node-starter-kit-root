// @local — the page «Starters», /<lang>/starters (Roma to the core, Telegram 1977, 1979, 2026-12-24): the router of the starters (their number is never named: 2723). The first screen is that of «Architecture» with the same
// motherboard, then why there are so many of them, the Personal HQ, and one low band with one chip for each of the others. The starters of the store stand at the end (`store`). Whole without JavaScript.
import type { CSSProperties, ReactNode } from "react"
import "@fontsource-variable/geologica/wght.css"
import Link from "next/link"
import { ArrowRight, Bot, Github } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { H2, H3, P } from "@/components/ui/typography"
import { brand } from "@/lib/brand"
import { pictureAlt } from "@/lib/picture-alt"
import { cn } from "@/lib/utils"
import { Buttons, First } from "../widget-static-architecture"
import home from "../widget-static-fractera-home/home.module.css"
import { Chip, ChipDefs } from "./chip"
import { GIT, PARTS, partHref, type Part } from "./parts"
import { hubWords, quoted, type StartersHubWords } from "./words"
import s from "./starters.module.css"
import { secondWord } from "../widget-static-next-pages/words"

/** The menu of the page, right under the first screen (Roma, 2722). */
function List({ w }: { w: StartersHubWords }) {
  return (
    <section data-block="su008" className={cn(home.sec, home.bgNight, s.menu)}>
      <nav data-block="su016" aria-labelledby="starters-list" className={home.inner}>
        <H2 data-block="su017" id="starters-list" className={s.listName}>{w.why.list}</H2>
        <ol data-block="su018" className={s.list}>
          {PARTS.map((p) => <li data-block="su019" key={p.id}><a data-block="su020" href={`#${p.id}`} style={{ "--hue": p.hue } as CSSProperties}><i aria-hidden />{w.parts[p.id].name}</a></li>)}
        </ol>
        <Label data-block="su021" className={s.still}><Switch data-block="su022" />{w.why.still}</Label>
      </nav>
    </section>
  )
}

function Why({ w }: { w: StartersHubWords }) {
  return (
    <section data-block="su010" id="why" className={cn(home.sec, home.bgNight)}>
      <div data-block="su011" className={cn(home.inner, s.why)}>
        <div data-block="su012" className={s.reasons}>
          <H2 data-block="su013" className={cn("font-sans", home.h2)}>{w.why.title}</H2>
          {w.why.reasons.map(([head, ...lines]) => (
            <div data-block="su014" key={head} className={s.reason}>
              <H3 data-block="su015" className={s.reasonName}>{head}</H3>
              {lines[0].startsWith("• ")
                ? <ul data-block="su023" className={s.points}>{lines.map((t) => <li data-block="su024" key={t}>{t.slice(2)}</li>)}</ul>
                : lines.map((t) => <P data-block="su025" key={t} className={s.body}>{t}</P>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Starter({ lang, w, p, n }: { lang: string; w: StartersHubWords; p: Part; n: number }) {
  const t = w.parts[p.id], right = n % 2 === 0
  return (
    <section data-block="su030" id={p.id} className={cn(home.sec, right ? home.bgNight : home.bgViolet, s.part, n === 1 && s.first)}>
      <div data-block="su031" className={cn(s.pair, right && s.right)}>
        <div data-block="su043" className={s.chip}><Chip id={p.id} name={t.name} hue={p.hue} label={pictureAlt(t.title)} flip={!right} slot={"slot" in t ? t.slot : undefined} /></div>
        <div data-block="su032">
          <p data-block="su033" className={s.kicker}><span data-block="su034" aria-hidden className={s.num}>{n}</span>{w.groups[p.group]}</p>
          <H2 data-block="su035" className={cn("font-sans", s.title)}>{t.title}</H2>
          <p data-block="su036" className={home.goldLine}>{t.gold}</p>
          {t.text.map((x) => <P data-block="su037" key={x} className={s.body}>{x}</P>)}
          <p data-block="su041" className={s.inside}><Bot aria-hidden /><span data-block="su042"><strong>{w.labels.inside}</strong> {quoted(lang, t.ask)}</span></p>
          <div data-block="su038" className={s.ways}>
            <Link data-block="su039" href={partHref(p, lang)} aria-label={`${w.labels.more}: ${t.name}`}>{w.labels.more}<ArrowRight aria-hidden /></Link>
            {p.repo ? <a data-block="su040" href={GIT + p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${w.labels.code}: ${p.repo}`} className={s.code}><Github aria-hidden />{w.labels.code}</a> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

export function StartersHub({ lang, store }: { lang: string; store?: ReactNode }) {
  const w = hubWords(lang)
  const list = { "@context": "https://schema.org", "@type": "ItemList", name: w.hero.h1, numberOfItems: PARTS.length, itemListElement: PARTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${brand().siteUrl}${partHref(p, lang)}`, item: { "@type": "SoftwareSourceCode", url: `${brand().siteUrl}${partHref(p, lang)}`, name: w.parts[p.id].name, description: w.parts[p.id].gold, ...(p.repo ? { codeRepository: GIT + p.repo } : {}), license: "https://opensource.org/license/mit" } })) }
  return (
    <div data-block="su001" className={cn("dark", home.page, s.page)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
      <ChipDefs />
      <First lang={lang} w={w.hero} second={{ label: secondWord("choose", lang), href: "#starters-list" }} />
      <List w={w} />
      <Why w={w} />
      {PARTS.map((p, i) => <Starter key={p.id} lang={lang} w={w} p={p} n={i + 1} />)}
      {store ? (
        <section data-block="su050" id="store" className={cn(home.sec, home.bgNight, s.store)}>
          <div data-block="su051" className={cn(home.inner, home.narrow)}>
            <H2 data-block="su052" className={cn("font-sans", home.h2)}>{w.store.title}</H2>
            <p data-block="su053" className={home.goldLine}>{w.store.gold}</p>
            {store}
          </div>
        </section>
      ) : null}
      <section data-block="su060" id="get" className={cn(home.sec, home.bgHero, home.final, home.center)}>
        <div data-block="su061" className={cn(home.inner, home.narrow)}>
          <H2 data-block="su062" className={home.finalH}>{w.final.title}</H2>
          <P data-block="su063" className={cn(s.body, s.finalText)}>{w.final.text}</P>
          <div data-block="su064" className={s.finalBtns}><Buttons lang={lang} get={w.final.get} code={w.final.code} /></div>
        </div>
      </section>
    </div>
  )
}
