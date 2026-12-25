// @local — one line that leads from a screen of the home to the page that tells the same at length (Roma to the core, Telegram 1715).
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ARCHITECTURE, architectureHref, buildingHref, launchHref, ownPageHref, ownPageLang, startersHref, type OwnPage } from "@/lib/menu/own-pages"
import { architectureWords, buildingLine, LAUNCH_LINE, linkWords, startersLine } from "./words"
import s from "./next-pages.module.css"

/** `about` — the words of the link when they are not the page's own line; `hash` — a screen of that page. */
export function MoreLink({ lang, page, about, hash = "" }: { lang: string; page: OwnPage; about?: "duet"; hash?: string }) {
  return (
    <Link data-block="np020" href={`${ownPageHref(page, lang)}${hash}`} hrefLang={ownPageLang(lang)} className={s.more}>
      {linkWords(lang)[about ?? page]}<ArrowRight aria-hidden />
    </Link>
  )
}

/** The same line under the home's screen «Architecture» (Roma to the core, Telegram 1751). */
export function ArchitectureLink({ lang }: { lang: string }) {
  return <Link data-block="np021" href={architectureHref(lang)} hrefLang={ownPageLang(lang)} className={s.more}>{architectureWords(lang).link}<ArrowRight aria-hidden /></Link>
}

/** And the line to the starters under it (Roma to the core, Telegram 2004, 2005): the board of that screen is made of them. */
export function StartersLink({ lang }: { lang: string }) {
  return <Link data-block="np022" href={startersHref(lang)} hrefLang={ownPageLang(lang)} className={s.more}>{startersLine(lang)}<ArrowRight aria-hidden /></Link>
}

/** The line to «Building» under the screen about a site or a Telegram app (Roma to the core, Telegram 2167). */
export function BuildingLink({ lang }: { lang: string }) {
  return <Link data-block="np023" href={buildingHref(lang)} hrefLang={ownPageLang(lang)} className={s.more}>{buildingLine(lang)}<ArrowRight aria-hidden /></Link>
}

/** The line to «Launch» under the screens about the home computer and the server (Roma to the core, Telegram 2354). The page is Russian only so far: the other languages get no line. */
export function LaunchLink({ lang, hash = "" }: { lang: string; hash?: string }) {
  return lang === "ru" ? <Link data-block="np024" href={`${launchHref()}${hash}`} hrefLang="ru" className={s.more}>{LAUNCH_LINE}<ArrowRight aria-hidden /></Link> : null
}

/** From «Launch» to the document that compares a home computer with a server. */
export function PlaceLink() {
  return <Link data-block="np025" href={`/ru/${ARCHITECTURE}/home-server-vs-vps`} hrefLang="ru" className={s.more}>Домашний компьютер или сервер: что выбрать<ArrowRight aria-hidden /></Link>
}
