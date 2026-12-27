"use client"
// @local — the order on the page «Launch» (Roma to the core, Telegram 2461, 2465, 2466, 2472): a raised key with a price or «Order» sinks a little under the pointer and deeper under the finger, and opens one
// window with the terms: what is paid now, what later, when it is ready. One window for all the keys of the page; the words come once, from the server. Under the terms a visitor leaves a mail and two confirmations
// (2504); a Personal HQ is paid whole, so the drawer of the first payment is not for it (2596); the owner gets a letter, the visitor reads when the payment opens. The drawer with Stripe's form waits for that day: the architect opens it by the address ?pay=test.
import dynamic from "next/dynamic"
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { CircleCheck } from "lucide-react"
import { AppDialog } from "@/components/dialog/app-dialog.client"
import type { AppDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { OrderAsk, type AskWords } from "./order-ask.client"
import { dollars, FIRST, HOUR, HQ, PLANS, TOGETHER } from "./plans"
import s from "./launch.module.css"

const OrderPay = dynamic(() => import("./order-pay.client"), { ssr: false })

export type OrderKind = "year" | "month" | "together" | "team" | "hq"
type Kind = { name: string; line: string; per?: string; steps: string[][] }
type Words = { kinds: Record<OrderKind, Kind>; gb: string; backup: string; law: string[][]; ask: AskWords & { sent: string; sentText: string }; pay: { key: string; title: string; wait: string; fail: string; done: string; doneText: string } }
type Order = { kind: OrderKind; ram?: number; backup: boolean }

const Open = createContext<(kind: OrderKind, ram?: number) => void>(() => {})
const fill = (text: string, v: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "")

export function OrderWindow({ lang, words, ui, children }: { lang: string; words: Words; ui: AppDialogUi; children: ReactNode }) {
  const [order, setOrder] = useState<Order>({ kind: "year", backup: false }), [open, setOpen] = useState(false), from = useRef<HTMLElement | null>(null)
  // the switch of the prices is a checkbox without a script: it is read at the press
  const [tester, setTester] = useState(false), [paying, setPaying] = useState<Order | null>(null), [paid, setPaid] = useState(false), [sentTo, setSentTo] = useState("")
  // back from Stripe: the address names the payment, the door asks Stripe itself whether it went through
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("paid")
    if (id) fetch(`/api/order?id=${encodeURIComponent(id)}`).then((r) => r.json()).then((a: { paid?: boolean }) => setPaid(a.paid === true)).catch(() => {})
  }, [])
  const show = (kind: OrderKind, ram?: number) => {
    setSentTo("")
    if (new URLSearchParams(window.location.search).get("pay") === "test") fetch("/api/me").then((r) => r.json()).then((me: { roles?: string[] }) => setTester(me.roles?.includes("architect") === true)).catch(() => {})
    from.current = document.activeElement as HTMLElement | null
    setOrder({ kind, ram, backup: ram !== undefined && (document.getElementById("backup") as HTMLInputElement | null)?.checked === true })
    setOpen(true)
  }
  // the window has many keys and no trigger of its own: the focus goes back to the key that opened it, after the window has left
  const change = (o: boolean) => { setOpen(o); if (!o) setTimeout(() => from.current?.focus({ preventScroll: true }), 250) }
  const { kind, ram, backup } = order, k = words.kinds[kind], plan = PLANS.find((x) => x.ram === ram)
  const price = plan && (kind === "year" || kind === "month") ? plan[kind][backup ? 1 : 0] : kind === "together" ? TOGETHER : kind === "hq" ? HQ : FIRST
  const sum = { first: dollars(FIRST, lang), rest: dollars(price - FIRST, lang), price: dollars(price, lang), hour: dollars(HOUR, lang) }
  const title = kind === "team" ? k.name : [k.name, ram ? `${ram} ${words.gb}` : "", `${sum.price} ${k.per ?? ""}`.trim()].filter(Boolean).join(", ")
  return (
    <Open.Provider value={show}>
      {children}
      <AppDialog open={open} onOpenChange={change} title={sentTo ? <span data-block="lc220" className={s.paid}><CircleCheck aria-hidden />{words.ask.sent}</span> : title} description={sentTo ? undefined : backup ? `${k.line} ${words.backup}.` : k.line} ui={ui}>
        {sentTo ? <p data-block="lc221" role="status" className={s.askSent}>{words.ask.sentText.replace("{email}", sentTo)}</p> : (
          <>
            <ol data-block="lc191" className={s.terms}>
              {k.steps.map(([name, text], i) => (
                <li data-block="lc192" key={name}>
                  <span data-block="lc193" aria-hidden>{i + 1}</span>
                  <div data-block="lc194"><strong data-block="lc195">{fill(name, sum)}</strong><p data-block="lc196">{fill(text, sum)}</p></div>
                </li>
              ))}
            </ol>
            <p data-block="lc202" className={s.termsLaw}>{words.law.map(([name, slug]) => <a data-block="lc203" key={slug} href={`/${lang}/${slug}`} target="_blank" rel="noopener">{name}</a>)}</p>
            <OrderAsk words={words.ask} order={order} lang={lang} onSent={setSentTo} />
            {tester && kind !== "hq" ? <Button data-block="lc208" type="button" variant="bare" size="bare" className={cn(s.key, s.keyPay)} onClick={() => { setOpen(false); setPaying(order) }}>{fill(words.pay.key, sum)}</Button> : null}
          </>
        )}
      </AppDialog>
      {paying ? <OrderPay order={paying} lang={lang} words={{ title: words.pay.title, name: title, wait: words.pay.wait, fail: words.pay.fail }} onClose={() => setPaying(null)} /> : null}
      <AppDialog open={paid} onOpenChange={setPaid} title={<span data-block="lc209" className={s.paid}><CircleCheck aria-hidden />{fill(words.pay.done, sum)}</span>} description={words.pay.doneText} ui={ui} size="sm" />
    </Open.Provider>
  )
}

export function OrderKey({ kind, ram, tone, children }: { kind: OrderKind; ram?: number; tone?: "red"; children: ReactNode }) {
  const open = useContext(Open)
  return <Button data-block="lc197" data-order={kind} type="button" variant="bare" size="bare" aria-haspopup="dialog" className={cn(s.key, tone === "red" && s.keyRed)} onClick={() => open(kind, ram)}>{children}</Button>
}
