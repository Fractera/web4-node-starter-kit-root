"use client"
// @local — the side drawer of the page «Launch» with Stripe's own form inside (Roma to the core, Telegram 2466): the sum and the keys come from the door /api/order, the card number goes to Stripe only.
import { useEffect, useRef, useState } from "react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import s from "./launch.module.css"

export type PayOrder = { kind: string; ram?: number; backup: boolean }
type Checkout = { mount: (el: HTMLElement) => void; destroy: () => void }
type StripeJs = (key: string) => { createEmbeddedCheckoutPage: (o: { fetchClientSecret: () => Promise<string> }) => Promise<Checkout> }
const SCRIPT = "https://js.stripe.com/endive/stripe.js"

/** Stripe's script is loaded from Stripe's own address, once and only when a payment is opened. */
function stripeJs(): Promise<StripeJs> {
  const w = window as unknown as { Stripe?: StripeJs }
  if (w.Stripe) return Promise.resolve(w.Stripe)
  return new Promise((done, fail) => {
    const el = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`) ?? document.head.appendChild(Object.assign(document.createElement("script"), { src: SCRIPT, async: true }))
    el.addEventListener("load", () => (w.Stripe ? done(w.Stripe) : fail(new Error("no Stripe"))))
    el.addEventListener("error", () => { el.remove(); fail(new Error("Stripe is not reachable")) })
  })
}

export default function OrderPay({ order, lang, words, onClose }: { order: PayOrder; lang: string; words: { title: string; name: string; wait: string; fail: string }; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null), [state, setState] = useState<"wait" | "ready" | "fail">("wait")
  useEffect(() => {
    let gone = false, checkout: Checkout | undefined
    const open = async () => {
      const [stripe, r] = await Promise.all([stripeJs(), fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...order, lang }) })])
      const a = (await r.json()) as { ok: boolean; clientSecret: string; publishableKey: string }
      if (!a.ok || gone) { if (!gone) setState("fail"); return }
      const c = await stripe(a.publishableKey).createEmbeddedCheckoutPage({ fetchClientSecret: async () => a.clientSecret })
      if (gone || !box.current) { c.destroy(); return }
      checkout = c
      c.mount(box.current)
      setState("ready")
    }
    open().catch(() => { if (!gone) setState("fail") })
    return () => { gone = true; checkout?.destroy() }
  }, [order, lang])
  return (
    <Sheet open onOpenChange={(o) => { if (!o) onClose() }}>
      <SheetContent className={s.payDrawer}>
        <SheetHeader><SheetTitle className={s.payTitle}>{words.title}</SheetTitle><SheetDescription>{words.name}</SheetDescription></SheetHeader>
        {state === "ready" ? null : <p data-block="lc204" className={s.payState} role={state === "fail" ? "alert" : "status"}>{state === "fail" ? words.fail : words.wait}</p>}
        <div data-block="lc205" ref={box} className={s.payForm} />
      </SheetContent>
    </Sheet>
  )
}
