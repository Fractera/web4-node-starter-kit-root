// @local — the tile at the foot of the page of a way (Roma to the core, 2596: «Поэтому там были навигация не между рубриками а только тоже тарифами»): the other ways only, in the look of the site's own tile
// (widget-static-next-pages), with the price in the place of the name; and the page's place in the site for search engines.
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { H2, H3, P } from "@/components/ui/typography"
import { LAUNCH, launchHref } from "@/lib/menu/own-pages"
import { urlFor } from "@/lib/seo/alternates"
import { cn } from "@/lib/utils"
import n from "../widget-static-next-pages/next-pages.module.css"
import { PlainLink } from "../widget-static-next-pages/more-link"
import { lineOf, slugOf, wayHref, WAYS, type PageId } from "./ways"
import { launchWords, priced } from "./words"
import h from "./hub.module.css"

export function OtherWays({ lang, current }: { lang: string; current: PageId }) {
  const w = launchWords(lang), others = WAYS.filter((x) => x.id !== current)
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Fractera", item: urlFor(lang, "") },
    { "@type": "ListItem", position: 2, name: w.hero.brand, item: urlFor(lang, `/${LAUNCH}`) },
    { "@type": "ListItem", position: 3, name: w[current].kicker, item: urlFor(lang, `/${LAUNCH}/${slugOf(current)}`) },
  ] })
  return (
    <nav data-block="lo001" aria-labelledby="other-ways" className={n.band}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <div data-block="lo002" className={cn(n.inner, h.others)}>
        <H2 data-block="lo003" id="other-ways" className={n.title}>{w.hub.others.title}</H2>
        <P data-block="lo004" className={n.sub}>{w.hub.others.gold}</P>
        <ul data-block="lo005" className={cn(n.cards, others.length === 8 && h.eight)}>
          {others.map((x, i) => {
            const [name, who] = w.compare.rows[WAYS.indexOf(x)]
            return (
              <li data-block="lo006" key={x.id} className={cn(n.card, i === 0 && others.length % 3 === 1 && n.wide)}>
                <p data-block="lo007" className={n.name}>{priced(w.hub.ways[x.id].price, lang)}</p>
                <H3 data-block="lo008" className={n.cardTitle}><Link data-block="lo009" href={wayHref(lang, x.id)}>{name}<ArrowRight aria-hidden /></Link></H3>
                <P data-block="lo010" className={n.text}>{lineOf(w, x) ?? who}</P>
              </li>
            )
          })}
        </ul>
        <PlainLink href={`${launchHref(lang)}#compare`} label={w.hero.jumpAll} />
      </div>
    </nav>
  )
}
