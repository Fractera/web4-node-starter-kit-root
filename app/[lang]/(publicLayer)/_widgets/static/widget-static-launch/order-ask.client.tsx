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

export type AskWords = { email: string; mailOk: string; spamOk: string; go: string; busy: string; failed: string }
type Props = { words: AskWords; order: { kind: string; ram?: number; backup: boolean }; lang: string; onSent: (email: string) => void }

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
