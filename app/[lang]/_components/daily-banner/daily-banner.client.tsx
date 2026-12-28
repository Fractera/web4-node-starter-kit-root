"use client"
// @local — the strip «a new starter every day» of the home (Roma to the core, Telegram 2885, 2899, 2026-12-28): the cream sheet of «follow us» with three chips of «Starters» instead of the robot. It rises where «Sales» ends and
// goes down at the marketplace, on the way back the other way round; when it is silent — zone-rule.ts. It never stands beside the cookie question or the strip «follow us». Nothing of it is in the HTML of the page.
import "@fontsource-variable/geologica/wght.css"
import "@fontsource-variable/shantell-sans/wght.css"
import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { startersHref } from "@/lib/menu/own-pages"
import { telegramHref } from "@/lib/menu/own-socials"
import type { DailyStrings } from "./daily-banner.i18n"
import { placeOf, stands, START, turn } from "./zone-rule"
import s from "./daily-banner.module.css"

/** `after`, `before` — the ids of the sections it stands between. */
export function DailyBanner({ lang, strings, after, before }: { lang: string; strings: DailyStrings; after: string; before: string }) {
  const [zone, setZone] = useState(START)
  const [busy, setBusy] = useState(false)
  const [near, setNear] = useState(false)
  const open = stands(zone) && !busy

  useEffect(() => {
    let frame = 0
    const look = () => {
      frame = 0
      const last = document.getElementById(after), next = document.getElementById(before)
      if (!last || !next) return
      // the chips are fetched two windows ahead, so the strip never rises without them
      if (last.getBoundingClientRect().bottom < window.innerHeight * 3) setNear(true)
      const place = placeOf(last.getBoundingClientRect().bottom, next.getBoundingClientRect().top, window.innerHeight)
      const other = document.querySelector("[data-follow-strip], [data-cookie-strip]") !== null
      setBusy(other)
      // whoever has just closed another strip is not met by this one at once: it counts as closed here
      setZone((z) => { const now = turn(z, place); return other && place === "in" ? { ...now, closed: true } : now })
    }
    const ask = () => { frame ||= requestAnimationFrame(look) }
    ask()
    window.addEventListener("scroll", ask, { passive: true })
    window.addEventListener("resize", ask)
    window.addEventListener("follow-strip", ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", ask)
      window.removeEventListener("resize", ask)
      window.removeEventListener("follow-strip", ask)
    }
  }, [after, before])

  if (!near) return null
  return (
    <aside className={s.strip} aria-label={strings.label} data-open={open || undefined} data-daily-strip>
      <div className={s.sheet}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.chips} src={`/follow/chips-${lang === "ru" ? "ru" : "en"}.webp`} alt="" width={240} height={264} />
        <div className={s.words}>
          <P className={s.hand}>{strings.hand}</P>
          <P className={s.title}>{strings.title}</P>
          <P className={s.text}>{strings.text}</P>
        </div>
        <div className={s.keys}>
          <a className={s.go} href={telegramHref(lang)} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.9-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.8c.9-.3 1.7.2 1.4 1.5z" /></svg>
            {strings.go}
          </a>
          <Link className={s.more} href={startersHref(lang)}>{strings.more}</Link>
        </div>
        <Button type="button" variant="bare" size="bare" className={s.close} aria-label={strings.close} onClick={() => setZone((z) => ({ ...z, closed: true }))}>
          <X strokeWidth={2.4} />
        </Button>
      </div>
    </aside>
  )
}
