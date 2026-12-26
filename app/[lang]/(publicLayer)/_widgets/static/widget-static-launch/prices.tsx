// @local — the servers of the page «Launch» (Roma to the core, 2198, 2204, 2206, 2211): six of them, one price at a time, one switch for the backup as on a hosting's own site; «all inclusive» stands on a greyer
// ground. A list that opens on a phone, a table on a computer, both by the same switch and without a script.
import type { ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { H3 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { OrderKey } from "./order.client"
import { dollars, launchWords, PLANS, speed } from "./words"
import s from "./launch.module.css"

type Plan = (typeof PLANS)[number]

function Two({ off, on, big }: { off: ReactNode; on: ReactNode; big?: boolean }) {
  return <><span data-block="lc101" className={cn(s.off, big && s.price)}>{off}</span><span data-block="lc102" className={cn(s.on, big && s.price)}>{on}</span></>
}

export function Prices({ lang }: { lang: string }) {
  const w = launchWords(lang), p = w.prices, gb = (n: number) => `${n} ${p.gb}`
  const backup = <Two off={p.no} on={p.auto} />
  const facts: [string, (x: Plan) => ReactNode][] = [
    [p.cores, (x) => x.cores], [p.ssd, (x) => gb(x.ssd)], [p.nvme, (x) => (x.nvme ? gb(x.nvme) : "—")], [p.snap, (x) => x.snap], [p.net, (x) => speed(x.net, lang)], [p.traffic, () => p.unlimited], [p.backup, () => backup],
  ]
  // how many people one server carries is the trump card (Roma, 2388): first and largest in both forms, never a row between the disk and the processor
  const staff = (x: Plan) => <>≈ {x.people} <small data-block="lc177">{p.staff[x.people === "1–2" ? 0 : 1]}</small></>
  const gifts = (x: Plan) => x.starters || p.every
  const ways = [
    { id: "year", name: w.ready.kicker, tag: p.readyNo, per: p.year, of: (x: Plan) => x.year },
    { id: "month", name: w.all.kicker, tag: p.allYes, per: p.month, of: (x: Plan) => x.month },
  ] as const
  // a price is a key (Roma, 2461): it sinks under the pointer and the finger and opens the terms of the order
  const keyOf = (y: (typeof ways)[number], x: Plan) => (
    <OrderKey kind={y.id} ram={x.ram} tone={y.id === "month" ? "grey" : undefined}>
      <span data-block="lc200" className="sr-only">{y.name}, {gb(x.ram)}: </span><Two big off={dollars(y.of(x)[0], lang)} on={dollars(y.of(x)[1], lang)} /><small data-block="lc201">{y.per}</small>
    </OrderKey>
  )
  return (
    <div data-block="lc103" id="prices" className={s.prices}>
      <H3 data-block="lc104" className={s.pricesTitle}>{p.title}</H3>
      <p data-block="lc178" className={s.team}>{p.team}</p>
      <Input data-block="lc105" type="checkbox" id="backup" className={s.box} />{/* @no-js the switch must work without JavaScript */}
      <Label data-block="lc106" htmlFor="backup" className={s.switch}>{p.switch}<i data-block="lc107" aria-hidden /></Label>
      <div data-block="lc108" className={s.list}>
        {PLANS.map((x, i) => (
          <div data-block="lc198" key={x.ram} className={s.plan}>
          <details data-block="lc109" open={i === 0}>{/* @no-js the list must open without JavaScript */}
            <summary data-block="lc110">
              <span data-block="lc111" className={s.ram}><b data-block="lc179" className={s.staff}>{staff(x)}</b></span>
              <span data-block="lc180" className={s.size}>{gb(x.ram)} {p.ram}</span>
            </summary>
            <dl data-block="lc115">{facts.map(([name, f]) => <div data-block="lc116" key={name}><dt data-block="lc117">{name}</dt><dd data-block="lc118">{f(x)}</dd></div>)}<div data-block="lc132" className={s.gift}><dt data-block="lc133">{w.all.kicker}: {p.starters.charAt(0).toLowerCase() + p.starters.slice(1)}</dt><dd data-block="lc134">{gifts(x)}</dd></div></dl>
          </details>
          <div data-block="lc112" className={s.pair}>
            {ways.map((y) => <div data-block="lc113" key={y.id} className={cn(y.id === "month" && s.grey)}><span data-block="lc199">{y.name}</span>{keyOf(y, x)}<em data-block="lc114" className={cn(s.tag, y.id === "month" && s.yes)}>{y.tag}</em></div>)}
          </div>
          </div>
        ))}
      </div>
      <div data-block="lc120" className={s.table} role="table" aria-label={p.title}>
        <div data-block="lc121" role="row" className={s.top}><span data-block="lc122" role="columnheader">{p.memory}</span>{PLANS.map((x) => <span data-block="lc123" role="columnheader" key={x.ram}>{gb(x.ram)}</span>)}</div>
        <div data-block="lc181" role="row" className={s.crowd}><span data-block="lc182" role="rowheader">{p.people}</span>{PLANS.map((x) => <span data-block="lc183" role="cell" key={x.ram}>{x.people}</span>)}</div>
        {facts.map(([name, f]) => <div data-block="lc124" role="row" key={name}><span data-block="lc125" role="rowheader">{name}</span>{PLANS.map((x) => <span data-block="lc126" role="cell" key={x.ram}>{f(x)}</span>)}</div>)}
        {ways.map((y) => (
          <div data-block="lc127" role="row" key={y.id} className={cn(s.money, y.id === "month" && s.grey)}>
            <span data-block="lc128" role="rowheader">{y.name}<em data-block="lc129" className={cn(s.tag, y.id === "month" && s.yes)}>{y.tag}</em></span>
            {PLANS.map((x) => <span data-block="lc130" role="cell" key={x.ram}>{keyOf(y, x)}</span>)}
          </div>
        ))}
        <div data-block="lc135" role="row" className={s.grey}><span data-block="lc136" role="rowheader">{p.starters}</span>{PLANS.map((x) => <span data-block="lc137" role="cell" key={x.ram}>{gifts(x)}</span>)}</div>
      </div>
      <p data-block="lc131" className={s.note}>{p.note}</p>
    </div>
  )
}
