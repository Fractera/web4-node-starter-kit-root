"use client"
// @local — the strip «follow us, a gift for subscribers» at the bottom edge of every public page (Roma to the core, Telegram 2607, 2611, 2026-12-27).
// It waits until the cookie question is answered: two strips never stand on one another. When it comes back and when it goes for good — follow-rule.ts.
// Nothing of it is in the HTML of a page: a search engine reads the page, not the invitation.
import "@fontsource-variable/geologica/wght.css"
import "@fontsource-variable/shantell-sans/wght.css"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Gift, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { P } from "@/components/ui/typography"
import { telegramHref, X_HREF } from "@/lib/menu/own-socials"
import { readStored, writeStored } from "@/lib/safe-storage"
import { FOLLOW_KEY, isPublicPath, mayShow, readMemory } from "./follow-rule"
import type { FollowStrings } from "./follow-banner.i18n"
import s from "./follow-banner.module.css"

// Roma's own order for this strip (2607): its keys lead to the channel and not to the site.
const LOOK_AROUND_MS = 2500

export function FollowBanner({ lang, strings, afterConsent }: { lang: string; strings: FollowStrings; afterConsent: boolean }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()

  useEffect(() => {
    let timer = 0
    const plan = () => {
      window.clearTimeout(timer)
      if (afterConsent && !readStored("fractera-cookie-consent")) return
      if (mayShow(readMemory(readStored(FOLLOW_KEY)), Date.now())) timer = window.setTimeout(() => setOpen(true), LOOK_AROUND_MS)
    }
    const away = () => { window.clearTimeout(timer); setOpen(false) }
    plan()
    window.addEventListener("cookie-consent-decided", plan)
    window.addEventListener("open-cookie-settings", away)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("cookie-consent-decided", plan)
      window.removeEventListener("open-cookie-settings", away)
    }
  }, [afterConsent])

  // the strip of the home gives way to this one (daily-banner)
  useEffect(() => { window.dispatchEvent(new Event("follow-strip")) }, [open])

  if (!open || !isPublicPath(path)) return null

  const remember = (gone: boolean) => {
    const m = readMemory(readStored(FOLLOW_KEY))
    writeStored(FOLLOW_KEY, JSON.stringify({ closed: m.closed + (gone ? 0 : 1), at: Date.now(), gone }))
    setOpen(false)
  }

  return (
    <>
      {/* the same height in the flow: the last line of the footer can still be read above the strip */}
      <div aria-hidden className={s.room} />
      <aside className={s.strip} aria-label={strings.label} data-follow-strip>
        <div className={s.sheet}>
          <div className={s.robot} aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/follow/robot.webp" alt="" width={214} height={226} />
            <Gift strokeWidth={1.9} />
          </div>
          <div className={s.words}>
            <P className={s.hand}>{strings.hand}</P>
            <P className={s.title}>{strings.title}</P>
          </div>
          <div className={s.keys}>
            <a className={s.telegram} href={telegramHref(lang)} target="_blank" rel="noopener noreferrer" onClick={() => remember(true)}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.9-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.8c.9-.3 1.7.2 1.4 1.5z" /></svg>
              Telegram
            </a>
            <a className={s.x} href={X_HREF} target="_blank" rel="noopener noreferrer" onClick={() => remember(true)}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M18.2 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6L11 14.7l-5.9 6.8H1.8l7.7-8.8L1.3 2.5h6.8l4.7 6.2zm-1.2 17h1.8L7 4.4H5.1z" /></svg>
              {strings.x}
            </a>
          </div>
          <Button type="button" variant="bare" size="bare" className={s.close} aria-label={strings.close} onClick={() => remember(false)}>
            <X strokeWidth={2.4} />
          </Button>
        </div>
      </aside>
    </>
  )
}
