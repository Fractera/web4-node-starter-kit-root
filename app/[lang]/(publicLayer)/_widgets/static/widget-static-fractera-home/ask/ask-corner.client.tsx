"use client"
// @local — the round AI chat icon in the lower right corner of every public page and its window, drawn by the root layout (Roma to the core, Telegram 3089, 3091; the familiar icon in place of a button with words: 3115; 2026-12-29). The button stands after the first screen (at once on a page shorter than two), never over the section «Ask Google» itself and never
// beside a strip at the bottom (cookies, «follow us», the starter of the day). The window has two faces: the question box, and «is it clearer now?», which meets the visitor once after each question he took to Google.
// Nothing of it is in the HTML of the page. No style of the home is imported here: this file goes to every page.
import "@fontsource-variable/geologica/wght.css"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { isPublicPath } from "@/app/[lang]/_components/follow-banner/follow-rule"
import { launchHref } from "@/lib/menu/own-pages"
import { cn } from "@/lib/utils"
import type { AskWords } from "../words"
import { AskForm } from "./ask-form.client"
import { AskTitle } from "./ask-title"
import { googleHref, LEFT } from "./google"
import s from "./ask.module.css"

const STRIPS = "[data-cookie-strip], [data-follow-strip], [data-daily-strip][data-open]"

export function AskCorner({ lang, w, close }: { lang: string; w: AskWords; close: string }) {
  const [shown, setShown] = useState(false)
  const [lift, setLift] = useState(0)
  const [open, setOpen] = useState(false)
  const [face, setFace] = useState<"ask" | "own" | "back">("ask")
  const [asked, setAsked] = useState<string[]>([])
  const button = useRef<HTMLButtonElement>(null)
  const path = usePathname()

  useEffect(() => {
    let frame = 0, late = 0
    const look = () => {
      frame = 0
      const box = document.getElementById("ask")?.getBoundingClientRect()
      const over = box !== undefined && box.top < window.innerHeight && box.bottom > 0
      // over the footer it would cover the menu and the languages, so it rises together with the footer's upper edge
      const foot = document.querySelector("[data-project-footer]")?.getBoundingClientRect().top
      setLift(foot === undefined ? 0 : Math.max(0, Math.round(window.innerHeight - foot)))
      const short = document.documentElement.scrollHeight < window.innerHeight * 2
      setShown((short || window.scrollY > window.innerHeight * 0.9) && !over && document.querySelector(STRIPS) === null)
    }
    // a strip opens and closes a moment after the scroll or the press that moved it, so there is a second look
    const ask = () => { frame ||= requestAnimationFrame(look); window.clearTimeout(late); late = window.setTimeout(look, 350) }
    const events = ["scroll", "resize", "follow-strip", "click"]
    ask()
    events.forEach((e) => window.addEventListener(e, ask, { passive: true }))
    return () => { cancelAnimationFrame(frame); window.clearTimeout(late); events.forEach((e) => window.removeEventListener(e, ask)) }
  }, [path])

  useEffect(() => {
    const met = new Set<string>()
    let gone = ""
    const left = (e: Event) => { gone = (e as CustomEvent<string>).detail }
    const back = () => {
      if (document.visibilityState !== "visible" || !gone) return
      const question = gone
      gone = ""
      if (met.has(question)) return
      met.add(question)
      setAsked([...met])
      setFace("back")
      setOpen(true)
    }
    window.addEventListener(LEFT, left)
    document.addEventListener("visibilitychange", back)
    return () => { window.removeEventListener(LEFT, left); document.removeEventListener("visibilitychange", back) }
  }, [])

  const next = w.items.filter((item) => !asked.includes(item)).slice(-3)
  const isBack = face === "back"
  if (!isPublicPath(path)) return null
  return (
    <>
      {shown && (
        <TooltipProvider delayDuration={150}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" variant="bare" size="bare" data-ask-corner ref={button} className={s.corner} style={{ translate: `0 ${-lift}px` }} aria-label={w.corner} aria-haspopup="dialog" onClick={() => { setFace("ask"); setOpen(true) }}>
                {/* a speech bubble with the sparkle of AI: what people know as «a chat with AI» */}
                <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M16 3.5C8.5 3.5 2.6 8.500 2.600 14.900c0 3.600 1.900 6.800 4.900 8.900.2 1.600-.4 3.300-1.700 4.700-.4.4-.1 1 .5 1 2.700-.1 5-1 6.700-2.400 1 .2 2 .3 3 .3 7.500 0 13.400-5.600 13.400-12.500S23.500 3.500 16 3.500Zm-1.200 5.300c.8 3.700 2 4.900 5.700 5.700.6.1.6.9 0 1-3.700.8-4.900 2-5.700 5.700-.1.6-.9.6-1 0-.8-3.700-2-4.900-5.700-5.700-.6-.1-.6-.9 0-1 3.700-.8 4.900-2 5.700-5.700.1-.6.9-.6 1 0Zm7.300-.6c.3 1.300.8 1.800 2.100 2.100.4.1.4.6 0 .7-1.300.3-1.800.8-2.100 2.100-.1.4-.6.4-.7 0-.3-1.300-.8-1.800-2.100-2.100-.4-.1-.4-.6 0-.7 1.300-.3 1.800-.8 2.100-2.100.1-.4.6-.4.7 0Z" />
                </svg>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left" sideOffset={10} className={s.tip}>{w.corner}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom" showCloseButton={false} className={s.sheet} data-ask-window={face}
          onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus() }}
          onCloseAutoFocus={(e) => { e.preventDefault(); button.current?.focus({ preventScroll: true }) }}
        >
          <SheetTitle className={s.sheetTitle}>{isBack ? w.back.title : <AskTitle text={w.title} />}</SheetTitle>
          <SheetDescription className={s.sheetText}>{isBack ? w.back.text : w.sub}</SheetDescription>
          {isBack ? (
            <>
              <ul data-block="ag022" className={s.next}>
                {next.map((item) => (
                  <li data-block="ag023" key={item}>
                    <a data-block="ag024" href={googleHref(w.prefix, item)} target="_blank" rel="noopener noreferrer nofollow" className={s.nextLink} onClick={() => window.dispatchEvent(new CustomEvent(LEFT, { detail: item }))}>
                      {item}<ArrowUpRight aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
              <Link data-block="ag025" data-launch href={launchHref(lang)} className={cn(buttonVariants({ variant: "bare", size: "bare" }), s.go)} onClick={() => setOpen(false)}>{w.back.get}</Link>
              <Button type="button" variant="bare" size="bare" className={s.own} onClick={() => setFace("own")}>{w.back.own}</Button>
            </>
          ) : <AskForm key={face} w={w} start={face === "own" ? "" : (w.items[0] ?? "")} />}
          <SheetClose asChild>
            <Button type="button" variant="bare" size="bare" className={s.close} aria-label={close}><X aria-hidden /></Button>
          </SheetClose>
        </SheetContent>
      </Sheet>
    </>
  )
}
