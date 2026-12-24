// @local — the screen «Geochron» of the landing (Roma, Telegram 951, 960, 969, 978; a local divergence from upstream): text on the left, the canvas on the right.
// The canvas is plain HTML and CSS. Without motion (a phone, reduced motion, before load) it is the last frame, the notes, whole in the HTML;
// on a computer the island switches on a long canvas that pans, and the frames play in landing.module.css behind `data-motion`.
import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowRight, Music } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import type { Words } from "./landing.i18n"
import { Recipe } from "./screen-parts"
import { GeochronCanvas } from "./geochron-canvas.client"
import s from "./landing.module.css"

// the long canvas: 95 px an hour from 07:00, objects keep their width whatever the screen is
const X = (h: number) => Math.round((h - 7) * 95 + 20)
const Y = [130, 215, 300, 385]
const ICON = ["🏠", "💼", "🏫", "📸"]
const WINDOWS: [number, number][] = [[7.6, 9.4], [10, 13], [14, 17.4]]
const TONES = ["y", "b", "p", "g", "y", "y", "o", "o", "o"]
// [from, to, line, matters, ring label]
const GROUPS: [number, number, number, number[], number?][] = [[7.7, 9.3, 0, [0]], [7.7, 9.3, 2, [1]], [10.1, 12.9, 1, [2, 3], 0], [14.1, 17.3, 0, [4, 5], 1], [14.1, 17.3, 3, [6, 7, 8], 2]]
// [hour, line, tone, share of the narrow picture]: a phone shows 07–18, 17.5 px an hour in a 286 px view, so the time marks and the notes agree
const NOTES: [number, number, string, number][] = [[8.1, 0, "y", 20.3], [8.6, 2, "b", 23.1], [11.4, 1, "p", 40.5], [15.4, 3, "o", 65], [17.8, 0, "y", 77.6]]
const NP = (h: number) => (58 + (h - 8.1) * 17.5) / 2.86
// the road labels of the narrow picture stand in the gaps between the notes: [share, height]
const ROAD_N: [number, number][] = [[21.7, 167], [31.8, 258], [52.8, 300], [72.4, 258]]
const mid = (a: number, b: number) => (a + b) / 2
const v = (o: Record<string, string | number>) => o as CSSProperties
const curve = (xs: number[]) => NOTES.slice(1).map(([, r], i) => { const a = xs[i], b = Y[NOTES[i][1]], c = xs[i + 1], e = Y[r], m = mid(a, c); return `M${a},${b} C${m},${b} ${m},${e} ${c},${e}` }).join(" ")

export function GeochronScreen({ lang, w }: { lang: string; w: Words }) {
  const g = w.geochron, sc = g.score
  const wide = NOTES.map(([h]) => X(h)), narrow = NOTES.map(([, , , p]) => p)
  const hours: number[] = []
  for (let h = 8; h <= 20; h++) hours.push(h)
  const narrowHours = [8, 11, 14, 17]
  let k = 0
  return (
    <>
      <div data-block="fp700" className={s.copy}>
        <p data-block="fp701" className={s.kicker}><span data-block="fp702" aria-hidden className={s.tile}><Music /></span>{g.kicker}</p>
        <H2 data-block="fp703" className={cn("font-sans", s.h3)}>{g.title}</H2>
        <H3 data-block="fp704" className={s.h4}>{w.ui.how}</H3>
        <P data-block="fp705" className={s.body}>{g.how}</P>
        <H3 data-block="fp706" className={s.h4}>{w.ui.gain}</H3>
        <P data-block="fp707" className={s.body}>{g.gain}</P>
        <Link data-block="fp708" href={`/${lang}/geochron`} className={cn(buttonVariants({ variant: "bare", size: "bare" }), s.btn, s.btnGhost, s.geoOpen)}>{g.open}<ArrowRight aria-hidden /></Link>
        <Recipe label={w.hero.recipeLabel} text={g.recipe} />
      </div>
      <div data-block="fp709" className={s.geoStage}>
        <GeochronCanvas label={sc.label}>
          <div data-block="fp711" aria-hidden className={s.geoSide}>
            {ICON.map((ic, i) => <span key={i} className={cn(s.geoA, s.geoIcon)} style={v({ top: Y[i], "--i": i })}>{ic}</span>)}
          </div>
          {ICON.map((ic, i) => <span data-block="fp712" aria-hidden key={i} className={cn(s.geoA, s.geoM, s.geoPlace)} style={v({ top: Y[i], "--i": i })}>{ic} {sc.places[i]}</span>)}
          <div data-block="fp713" aria-hidden className={s.geoVp}>
            <div data-block="fp714" className={s.geoWorld}>
              {Y.map((y, i) => <i key={i} className={cn(s.geoA, s.geoLine)} style={{ top: y }} />)}
              {narrowHours.map((h) => (
                <span key={`n${h}`} className={cn(s.geoN, s.geoTick)} style={{ left: `${NP(h).toFixed(1)}%` }}><em className={s.geoTime}>{String(h).padStart(2, "0")}:00</em></span>
              ))}
              {hours.map((h) => (
                <span key={h} className={cn(s.geoA, s.geoM, s.geoTick)} style={v({ left: X(h), "--i": h % 3, "--tk": h % 2 ? 0.4 : 1 })}>
                  {h % 2 === 0 && <em className={s.geoTime}>{String(h).padStart(2, "0")}:00</em>}
                </span>
              ))}
              {WINDOWS.map(([a, b], i) => (
                <span key={i}>
                  <i className={cn(s.geoA, s.geoM, s.geoWin)} style={{ left: X(a), width: X(b) - X(a) }} />
                  <em className={cn(s.geoA, s.geoM, s.geoWinLabel)} style={{ left: X(a), width: X(b) - X(a) }}>{sc.windows[i]}</em>
                </span>
              ))}
              {GROUPS.map(([a, b, row, ms, lb], gi) => (
                <span data-block="fp715" key={gi} className={cn(s.geoM, s.geoGroup, lb !== undefined && s.geoRing)} style={{ left: X(a), top: Y[row] - 34, width: X(b) - X(a) }}>
                  {lb !== undefined && <b className={cn(s.geoA, s.geoRingLabel)}>{sc.groups[lb]}</b>}
                  {ms.map((m) => <span key={m} className={cn(s.geoA, s.geoChip, s[`geo_${TONES[m]}`])} style={v({ "--i": k++ })}>{sc.matters[m].t}<small>{sc.matters[m].s}</small></span>)}
                </span>
              ))}
              <svg aria-hidden width="1300" height="520" className={cn(s.geoA, s.geoSlur, s.geoSlurWide)}><path d={curve(wide)} fill="none" stroke="#ffd166" strokeWidth="1.8" strokeDasharray="5 6" opacity=".75" /></svg>
              <svg aria-hidden viewBox="0 0 100 520" preserveAspectRatio="none" className={cn(s.geoA, s.geoSlur, s.geoSlurNarrow)}><path d={curve(narrow)} fill="none" stroke="#ffd166" strokeWidth="1.8" strokeDasharray="5 6" opacity=".75" vectorEffect="non-scaling-stroke" /></svg>
              {sc.roads.map((r, i) => (
                <span key={i} className={cn(s.geoA, s.geoRoad)} style={v({ "--x": `${mid(wide[i], wide[i + 1])}px`, "--xp": `${ROAD_N[i][0]}%`, "--y": `${mid(Y[NOTES[i][1]], Y[NOTES[i + 1][1]])}px`, "--yp": `${ROAD_N[i][1]}px` })}>{r}</span>
              ))}
              <span data-block="fp717" className={cn(s.geoA, s.geoNow)}><em>{sc.now}</em></span>
              {sc.notes.map((n, i) => (
                <span data-block="fp716" key={i} className={cn(s.geoA, s.geoNote, s[`geo_${NOTES[i][2]}`])} style={v({ "--x": `${wide[i]}px`, "--xp": `${narrow[i]}%`, top: Y[NOTES[i][1]], "--i": i })}>{n.t}{n.c && <b>{n.c}</b>}<small>{n.s}</small></span>
              ))}
            </div>
          </div>
          <p data-block="fp718" aria-hidden className={cn(s.geoA, s.geoM, s.geoPan)}>⇆ {sc.pan}<span className={s.geoBar}><i /></span></p>
          <p data-block="fp719" aria-hidden className={s.geoFoot}>
            <span className={cn(s.geoA, s.geoM, s.geoPillA)}>{sc.pillA}</span>
            <span className={cn(s.geoA, s.geoPillB)}>{sc.pillB}</span>
          </p>
        </GeochronCanvas>
        <p data-block="fp720" className={s.cap}>{g.caption}</p>
      </div>
    </>
  )
}
