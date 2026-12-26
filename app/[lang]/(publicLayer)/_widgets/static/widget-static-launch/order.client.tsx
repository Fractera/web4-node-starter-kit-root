"use client"
// @local — the order on the page «Launch» (Roma to the core, Telegram 2461, 2465, 2466, 2472): a raised key with a price or «Order» sinks a little under the pointer and deeper under the finger, and opens one
// window with the terms: what is paid now, what later, when it is ready. One window for all the keys of the page; the words come once, from the server. The payment is not open yet, and the window says so.
import { createContext, useContext, useRef, useState, type ReactNode } from "react"
import { CalendarClock } from "lucide-react"
import { AppDialog } from "@/components/dialog/app-dialog.client"
import type { AppDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { dollars, FIRST, PLANS, TOGETHER } from "./plans"
import s from "./launch.module.css"

export type OrderKind = "year" | "month" | "together" | "team"
type Kind = { name: string; line: string; per?: string; steps: string[][] }
type Words = { kinds: Record<OrderKind, Kind>; gb: string; backup: string; open: string; law: string[][] }
type Order = { kind: OrderKind; ram?: number; backup: boolean }

const Open = createContext<(kind: OrderKind, ram?: number) => void>(() => {})
const fill = (text: string, v: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "")

export function OrderWindow({ lang, words, ui, children }: { lang: string; words: Words; ui: AppDialogUi; children: ReactNode }) {
  const [order, setOrder] = useState<Order>({ kind: "year", backup: false }), [open, setOpen] = useState(false), from = useRef<HTMLElement | null>(null)
  // the switch of the prices is a checkbox without a script: it is read at the press
  const show = (kind: OrderKind, ram?: number) => {
    from.current = document.activeElement as HTMLElement | null
    setOrder({ kind, ram, backup: ram !== undefined && (document.getElementById("backup") as HTMLInputElement | null)?.checked === true })
    setOpen(true)
  }
  // the window has many keys and no trigger of its own: the focus goes back to the key that opened it, after the window has left
  const change = (o: boolean) => { setOpen(o); if (!o) setTimeout(() => from.current?.focus({ preventScroll: true }), 250) }
  const { kind, ram, backup } = order, k = words.kinds[kind], plan = PLANS.find((x) => x.ram === ram)
  const price = plan && (kind === "year" || kind === "month") ? plan[kind][backup ? 1 : 0] : kind === "together" ? TOGETHER : FIRST
  const sum = { first: dollars(FIRST, lang), rest: dollars(price - FIRST, lang), price: dollars(price, lang) }
  const title = kind === "team" ? k.name : [k.name, ram ? `${ram} ${words.gb}` : "", `${sum.price} ${k.per ?? ""}`.trim()].filter(Boolean).join(", ")
  return (
    <Open.Provider value={show}>
      {children}
      <AppDialog open={open} onOpenChange={change} title={title} description={backup ? `${k.line} ${words.backup}.` : k.line} ui={ui} footerClassName={s.termsOpen} footer={<p data-block="lc190"><CalendarClock aria-hidden />{words.open}</p>}>
        <ol data-block="lc191" className={s.terms}>
          {k.steps.map(([name, text], i) => (
            <li data-block="lc192" key={name}>
              <span data-block="lc193" aria-hidden>{i + 1}</span>
              <div data-block="lc194"><strong data-block="lc195">{fill(name, sum)}</strong><p data-block="lc196">{fill(text, sum)}</p></div>
            </li>
          ))}
        </ol>
        <p data-block="lc202" className={s.termsLaw}>{words.law.map(([name, slug]) => <a data-block="lc203" key={slug} href={`/${lang}/${slug}`} target="_blank" rel="noopener">{name}</a>)}</p>
      </AppDialog>
    </Open.Provider>
  )
}

export function OrderKey({ kind, ram, tone, children }: { kind: OrderKind; ram?: number; tone?: "grey" | "red"; children: ReactNode }) {
  const open = useContext(Open)
  return <Button data-block="lc197" data-order={kind} type="button" variant="bare" size="bare" aria-haspopup="dialog" className={cn(s.key, tone === "grey" && s.keyGrey, tone === "red" && s.keyRed)} onClick={() => open(kind, ram)}>{children}</Button>
}
