// @local — the foot of the pages Projects, Geochron and Design (Roma to the core, Telegram 1715): a card for the home and for each of the other two, and the page's place in the site
// for search engines (BreadcrumbList). Static, whole without JavaScript.
import "@fontsource-variable/geologica/wght.css"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { H2, H3, P } from "@/components/ui/typography"
import { ARCHITECTURE, architectureHref, BUILDING, buildingHref, launchHref, ownPageHref, ownPageLang, startersHref, type OwnPage } from "@/lib/menu/own-pages"
import { cn } from "@/lib/utils"
import { urlFor } from "@/lib/seo/alternates"
import { nextCards, nextWords, type NextCard } from "./words"
import s from "./next-pages.module.css"

/** The arrow never stands alone on a line: it goes with the last word. */
function Titled({ text }: { text: string }) {
  const at = text.lastIndexOf(" ") + 1
  return <>{text.slice(0, at)}<span data-block="np012" className={s.last}>{text.slice(at)}<ArrowRight aria-hidden /></span></>
}

/** Where a card leads. */
const cardHref = (x: NextCard, lang: string) => (x === "launch" ? launchHref(lang) : x === "start" ? `/${lang}` : x === "building" ? buildingHref(lang) : x === "architecture" ? architectureHref(lang) : x === "starters" ? startersHref(lang) : ownPageHref(x, lang))

/** The card «Launch» stands first and takes a row of its own: it is the start on the last screen of a page (Roma to the core, 2362, 2373). */
export function NextPages({ lang, current }: { lang: string; current: Exclude<NextCard, "start"> }) {
  const l = ownPageLang(lang), w = nextWords(l)
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: w.home, item: urlFor(l, "") },
    { "@type": "ListItem", position: 2, name: w.cards[current].name, item: urlFor(l, `/${current === "architecture" ? ARCHITECTURE : current === "building" ? BUILDING : current}`) },
  ] })
  const cards = nextCards(current)
  return (
    <nav data-block="np001" aria-labelledby="next-pages" className={s.band}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <div data-block="np002" className={s.inner}>
        <H2 data-block="np003" id="next-pages" className={s.title}>{w.title}</H2>
        <P data-block="np004" className={s.sub}>{w.sub}</P>
        <ul data-block="np005" className={s.cards}>
          {cards.map((x, i) => (
            <li data-block="np006" key={x} className={cn(s.card, i === 0 && cards.length % 3 === 1 && s.wide)}>
              <p data-block="np007" className={s.name}>{w.cards[x].name}</p>
              <H3 data-block="np008" className={s.cardTitle}><Link data-block="np009" href={cardHref(x, lang)}><Titled text={w.cards[x].title} /></Link></H3>
              <P data-block="np010" className={s.text}>{w.cards[x].text}</P>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
