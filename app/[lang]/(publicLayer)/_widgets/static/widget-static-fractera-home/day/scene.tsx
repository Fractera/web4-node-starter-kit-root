// @local — the screen «planning the day» of the home (Roma to the core, Telegram 1599, 2026-12-23): the builder's scene «one day, three buttons» (github.com/Fractera/day-three-buttons f1404e9), agreed and
// not redrawn, beside the words of every other step screen. From the server comes the phone with its first screen, readable without a script; `tour.client.tsx` brings it to life. Russian only (words.ts).
import { CalendarClock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Copy } from "../screens"
import type { HomeWords } from "../words"
import { DayTour } from "./tour.client"
import tour from "./tour.ru.json"
import { dayWords } from "./words"
import h from "../home.module.css"
import s from "../screens.module.css"
import d from "./day.module.css"
import "./tour.css"

export function DayPlan({ lang, w }: { lang: string; w: HomeWords }) {
  const words = dayWords(lang)
  if (!words) return null
  return (
    <section data-block="dy100" id="day-plan" className={cn(h.sec, s.screen, d.band)}>
      <div data-block="dy101" className={d.city} aria-hidden>
        <picture>
          <source media="(max-width: 68rem)" srcSet="/home/day/city-phone.avif" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/day/city.avif" alt="" loading="lazy" decoding="async" />
        </picture>
      </div>
      <DayTour className={d.inner} sideClass={d.side} stageClass={d.stage} keyClass={d.key} control={w.architecture.board.control} words={
        <Copy labels={w.screens} step={words} icon={<CalendarClock />} />
      } keys={
        <div data-block="dy102" className={d.keys}>
          <div data-block="dy103" className={d.chapters}>
            {tour.chapters.map((c) => <Button key={c.id} variant="bare" size="bare" data-chapter={c.id} aria-pressed={false} className={d.chapter}>{c.name}<i /></Button>)}
          </div>
          <p data-block="dy104" className={d.note}>{words.example}<br />{words.ground}</p>
        </div>
      }>
        <div data-block="dy105" className="dt-tilt" aria-hidden>
          <div data-block="dy106" className="dt-plate" />
          <div data-block="dy107" className="dt-group"><div data-block="dy108" className="dt-phone"><div data-block="dy109" className="dt-bezel"><div data-block="dy110" className="dt-glass">
            <div data-block="dy111" className="dt-os"><span>09:41</span><span>5G</span></div>
            <span className="dt-island" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div data-block="dy112" className="dt-view"><div data-block="dy113" className="dt-scr"><img src="/home/day/home.webp" alt="" loading="lazy" decoding="async" /></div></div>
            <span className="dt-glare" />
          </div></div></div></div>
        </div>
        <svg className="dt-lines" aria-hidden />
        <div data-block="dy114" className="dt-words" aria-hidden />
      </DayTour>
    </section>
  )
}
