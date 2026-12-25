// @local — «home computer or dedicated server» (`#your-data`; Roma to the core, Telegram 1671): the honest table of eight lines, four won by each side, in the place of the two phones and the four cards; his server room behind it.
import { House, Minus, Plus, Server } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { H2, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { LaunchLink } from "../widget-static-next-pages/more-link"
import { Back } from "./back"
import { GoldLine } from "./gold-line"
import { Whole } from "./whole"
import type { HomeWords } from "./words"
import s from "./home.module.css"
import t from "./home-or-server.module.css"

const PLACES = [["home", House], ["server", Server]] as const

export function HomeOrServer({ lang, w }: { lang: string; w: HomeWords }) {
  const Y = w.yours
  return (
    <section data-block="hm600" id="your-data" className={cn(s.sec, s.bgNight)}>
      <Back name="servers" />
      <div data-block="hm601" className={s.inner}>
        <div data-block="hm602" className={t.head}>
          <div data-block="hm606">
            <p data-block="hm603" className={s.kick}>{Y.label}</p>
            <H2 data-block="hm604" className={s.h2}><Whole text={Y.title} /></H2>
            <GoldLine text={Y.sub} />
          </div>
          <P data-block="hm605" className={cn(s.lead, t.lead)}>{Y.lead}</P>
        </div>
        <div data-block="hm607" className={t.panel}>
          <Table data-block="hm611" className={t.table}>
            <TableHeader className={t.top}>
              <TableRow className={t.row}>
                <TableHead className={t.what}><span className="sr-only">{Y.label}</span></TableHead>
                {PLACES.map(([id, Icon], i) => (
                  <TableHead key={id} scope="col" className={t.place}><span data-block="hm608" className={t.placeIn}><i aria-hidden className={t.tile}><Icon /></i>{Y.places[i]}</span></TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {Y.rows.map(([what, winner, ...lines]) => (
                <TableRow key={what} className={t.row}>
                  <TableHead scope="row" className={t.what}>{what}</TableHead>
                  {PLACES.map(([id], i) => {
                    const won = id === winner
                    const Mark = won ? Plus : Minus
                    return (
                      <TableCell key={id} className={t.cell} data-won={won ? "" : undefined}>
                        <span data-block="hm609" className={t.line}><i role="img" aria-label={Y.marks[won ? 0 : 1]} className={t.mark}><Mark aria-hidden /></i>{lines[i]}</span>
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <P data-block="hm610" className={t.end}>{Y.end}</P>
        <LaunchLink lang={lang} />
      </div>
    </section>
  )
}
