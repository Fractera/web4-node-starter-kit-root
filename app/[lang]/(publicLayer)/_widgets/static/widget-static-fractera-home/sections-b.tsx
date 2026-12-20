// @local — sections 5–9 of the home (Roma, Telegram 1078): «How it works», «Why your data stays yours», «Comparison», «FAQ», the final
// call. The questions are root's own section «section-faq», whole (its FAQPage markup is the machine's copy of the same words); the
// comparison is shadcn's Table.
import { Brain, Code2, Hand, KeyRound } from "lucide-react"
import { Faq } from "@/components/sections/section-faq"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { Duo } from "./duo"
import { GetFractera } from "./get-fractera.client"
import { installWords, type HomeWords } from "./words"
import s from "./home.module.css"

const YOURS_ICONS = [Code2, Hand, KeyRound, Brain]

export function Steps({ w }: { w: HomeWords }) {
  const S = w.steps
  return (
    <section data-block="hm500" id="how-it-works" className={cn(s.sec, s.bgViolet)}>
      <div data-block="hm501" className={cn(s.inner, s.split, s.flip)}>
        <Duo words={w.duo} />
        <div data-block="hm502" className={s.copy}>
          <p data-block="hm503" className={s.kick}>{S.label}</p>
          <H2 data-block="hm504" className={s.h2}>{S.title}</H2>
          <ol data-block="hm505" className={s.stepsList}>
            {S.items.map(([title, text], i) => (
              <li data-block="hm506" key={title} className={s.stepRow}>
                <span data-block="hm507" aria-hidden className={s.num}>{i + 1}</span>
                <div data-block="hm508">
                  <H3 data-block="hm509" className={s.h3}>{title}</H3>
                  <P data-block="hm510" className={s.text}>{text}</P>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Yours({ w }: { w: HomeWords }) {
  const Y = w.yours
  return (
    <section data-block="hm600" id="your-data" className={cn(s.sec, s.bgNight)}>
      <div data-block="hm601" className={cn(s.inner, s.split)}>
        <Duo words={w.duo} />
        <div data-block="hm602" className={s.copy}>
          <p data-block="hm603" className={s.kick}>{Y.label}</p>
          <H2 data-block="hm604" className={s.h2}>{Y.title}</H2>
          <P data-block="hm605" className={s.lead}>{Y.lead}</P>
          <div data-block="hm606" className={s.grid2}>
            {Y.items.map(([title, text], i) => {
              const Icon = YOURS_ICONS[i % YOURS_ICONS.length]
              return (
                <div data-block="hm607" key={title} className={s.cell}>
                  <span data-block="hm608" aria-hidden className={s.icon}><Icon /></span>
                  <H3 data-block="hm609" className={s.h3}>{title}</H3>
                  <P data-block="hm610" className={s.text}>{text}</P>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Compare({ w }: { w: HomeWords }) {
  const C = w.compare
  return (
    <section data-block="hm700" id="comparison" className={cn(s.sec, s.bgDeep)}>
      <div data-block="hm701" className={cn(s.inner, s.narrow)}>
        <p data-block="hm702" className={cn(s.kick, s.center)}>{C.label}</p>
        <H2 data-block="hm703" className={cn(s.h2, s.center)}>{C.title}</H2>
        <div data-block="hm704" className={s.tableBox}>
          <Table data-block="hm705" className={s.table}>
            <TableHeader>
              <TableRow>
                {C.cols.map((c, i) => <TableHead key={i} className={cn(i === 1 && s.ours)}>{c}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {C.rows.map((r) => (
                <TableRow key={r[0]}>
                  {r.map((cell, i) => <TableCell key={i} className={cn(i === 0 && s.rowHead, i === 1 && s.ours)}>{cell}</TableCell>)}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}

export function Questions({ w }: { w: HomeWords }) {
  return (
    <section data-block="hm800" id="faq" className={cn(s.sec, s.bgNight)}>
      <div data-block="hm801" className={cn(s.inner, s.narrow, s.faqBox)}>
        <Faq itemKey="home-faq" title={w.faq.label} items={w.faq.items.map(([q, a]) => ({ q, a }))} />
      </div>
    </section>
  )
}

export function Final({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <section data-block="hm900" id="get" className={cn(s.sec, s.bgHero, s.final)}>
      <div data-block="hm901" className={cn(s.inner, s.narrow, s.center)}>
        <H2 data-block="hm902" className={s.finalH}>{w.final.title}</H2>
        <div data-block="hm903" className={cn(s.btns, s.btnsCenter)}>
          <GetFractera label={w.final.get} words={installWords(lang)} ui={appDialogUi(lang)} />
        </div>
      </div>
    </section>
  )
}
