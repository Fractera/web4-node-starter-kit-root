// @local — one line that leads from a screen of the home to the page that tells the same at length (Roma to the core, Telegram 1715).
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ownPageHref, ownPageLang, type OwnPage } from "@/lib/menu/own-pages"
import { linkWords } from "./words"
import s from "./next-pages.module.css"

/** `about` — the words of the link when they are not the page's own line; `hash` — a screen of that page. */
export function MoreLink({ lang, page, about, hash = "" }: { lang: string; page: OwnPage; about?: "duet"; hash?: string }) {
  return (
    <Link data-block="np020" href={`${ownPageHref(page, lang)}${hash}`} hrefLang={ownPageLang(lang)} className={s.more}>
      {linkWords(lang)[about ?? page]}<ArrowRight aria-hidden />
    </Link>
  )
}
