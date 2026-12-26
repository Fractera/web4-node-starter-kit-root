"use client"
// @local — the form in the window of an order on «Launch» (Roma to the core, Telegram 2504): the mail, then two confirmations in turn, the second one is dim until the first is ticked; the key of the payment wakes
// up after both. A change of the mail takes both ticks away: they were given for another address.
import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import s from "./launch.module.css"

export type AskWords = { google: string; soon: string; or: string; email: string; mailOk: string; spamOk: string; go: string; busy: string; failed: string }
type Props = { words: AskWords; order: { kind: string; ram?: number; backup: boolean }; lang: string; onSent: (email: string) => void }

/** Google's own mark, as its button asks for it. */
const GoogleMark = () => <svg viewBox="0 0 48 48" aria-hidden><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>

const looksRight = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

export function OrderAsk({ words: w, order, lang, onSent }: Props) {
  const id = useId(), [email, setEmail] = useState(""), [mailOk, setMailOk] = useState(false), [spamOk, setSpamOk] = useState(false), [state, setState] = useState<"idle" | "busy" | "failed">("idle")
  const good = looksRight(email.trim())
  const send = async () => {
    setState("busy")
    const r = await fetch("/api/order/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...order, lang, email: email.trim() }) }).catch(() => null)
    if (r?.ok) onSent(email.trim())
    else setState("failed")
  }
  return (
    <form data-block="lc210" className={s.ask} noValidate onSubmit={(e) => { e.preventDefault(); if (good && mailOk && spamOk && state !== "busy") void send() }}>
      {/* not a sign-in yet: it waits for the update of the core (Roma, 2512), so it cannot be pressed and says «soon» */}
      <Button data-block="lc222" type="button" variant="bare" size="bare" className={s.google} disabled><GoogleMark />{w.google}<span data-block="lc223" className={s.googleSoon}>{w.soon}</span></Button>
      <p data-block="lc224" className={s.or}>{w.or}</p>
      <div data-block="lc211" className={s.askMail}>
        <Label data-block="lc212" htmlFor={`${id}m`}>{w.email}</Label>
        <Input data-block="lc213" id={`${id}m`} type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" maxLength={254} value={email} className={s.askInput} onChange={(e) => { setEmail(e.target.value); setMailOk(false); setSpamOk(false) }} />
      </div>
      <div data-block="lc214" className={cn(s.askTick, !good && s.dim)}><Checkbox id={`${id}a`} className={s.askBox} disabled={!good} checked={mailOk} onCheckedChange={(v) => { setMailOk(v === true); if (v !== true) setSpamOk(false) }} /><Label data-block="lc215" htmlFor={`${id}a`}>{w.mailOk}</Label></div>
      <div data-block="lc216" className={cn(s.askTick, !mailOk && s.dim)}><Checkbox id={`${id}b`} className={s.askBox} disabled={!mailOk} checked={spamOk} onCheckedChange={(v) => setSpamOk(v === true)} /><Label data-block="lc217" htmlFor={`${id}b`}>{w.spamOk}</Label></div>
      <Button data-block="lc218" type="submit" variant="bare" size="bare" className={cn(s.key, s.keyPay)} disabled={!good || !mailOk || !spamOk || state === "busy"}>{state === "busy" ? w.busy : w.go}</Button>
      {state === "failed" ? <p data-block="lc219" role="alert" className={s.askFail}>{w.failed}</p> : null}
    </form>
  )
}
