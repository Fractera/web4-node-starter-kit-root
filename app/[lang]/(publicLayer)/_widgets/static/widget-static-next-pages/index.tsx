// @local — the foot of the pages Projects, Geochron and Design (Roma to the core, Telegram 1715): a card for the home and for each of the other two, and the page's place in the site
// for search engines (BreadcrumbList). Static, whole without JavaScript.
import "@fontsource-variable/geologica/wght.css"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { H2, H3, P } from "@/components/ui/typography"
import { ARCHITECTURE, architectureHref, BUILDING, buildingHref, ownPageHref, ownPageLang, startersHref, type OwnPage } from "@/lib/menu/own-pages"
import { urlFor } from "@/lib/seo/alternates"
import { NEXT_CARDS, nextWords, type NextCard } from "./words"
import s from "./next-pages.module.css"

/** Where a card leads; «Building» and the architecture are English and Russian, so in the other languages their cards open the English page. */
const cardHref = (x: NextCard, lang: string) => (x === "start" ? `/${lang}` : x === "building" ? buildingHref(lang) : x === "architecture" ? architectureHref(lang) : x === "starters" ? startersHref(lang) : ownPageHref(x, lang))

export function NextPages({ lang, current }: { lang: string; current: OwnPage | "building" | "architecture" | "starters" }) {
  const l = ownPageLang(lang), w = nextWords(l)
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: w.home, item: urlFor(l, "") },
    { "@type": "ListItem", position: 2, name: w.cards[current].name, item: urlFor(l, `/${current === "architecture" ? ARCHITECTURE : current === "building" ? BUILDING : current}`) },
  ] })
  const cards = NEXT_CARDS.filter((x) => x !== current)
  return (
    <nav data-block="np001" aria-labelledby="next-pages" className={s.band}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <div data-block="np002" className={s.inner}>
        <H2 data-block="np003" id="next-pages" className={s.title}>{w.title}</H2>
        <P data-block="np004" className={s.sub}>{w.sub}</P>
        <ul data-block="np005" className={s.cards}>
          {cards.map((x) => (
            <li data-block="np006" key={x} className={s.card}>
              <p data-block="np007" className={s.name}>{w.cards[x].name}</p>
              <H3 data-block="np008" className={s.cardTitle}><Link data-block="np009" href={cardHref(x, lang)}>{w.cards[x].title}{"\u00a0"}<ArrowRight aria-hidden /></Link></H3>
              <P data-block="np010" className={s.text}>{w.cards[x].text}</P>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
