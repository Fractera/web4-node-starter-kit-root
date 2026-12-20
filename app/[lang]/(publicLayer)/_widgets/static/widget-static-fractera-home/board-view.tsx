// @local — the right phone of the home's first screen (Roma, Telegram 1086, 1090, 1094): Geochron's board «Что запланировано и что идёт
// сейчас» (Fractera/fractera-geochron 3d7d24c, board.client.tsx — its ruler of days, nights and moons, the tracks of Claire's matters,
// the dots of her steps, the white «now», the reminder's card and a trip's sheet), drawn as the Mini App's «Дела» screen of a phone
// (public/home/duo/deeds-*.webp is that screen). A pure drawing of one moment: no clock of its own — the server draws it still, the
// living film (board-follow.client.tsx) gives it the left phone's time. The card stands in the CENTRE of the board (Roma 1094).
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Ellipsis } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Board, BoardEvent } from "./day"
import type { FilmUi } from "./film-data"
import s from "./board-view.module.css"

const PITCH = 30
const BEHIND = 0.2
/** The board's own width inside the drawn screen (390 px, an iPhone's points) and the hours it shows there (Geochron's phone: 12). */
export const BOARD_W = 366
const SPAN = 720

const hm = (m: number) => {
  const d = ((Math.floor(m) % 1440) + 1440) % 1440
  return `${String(Math.floor(d / 60)).padStart(2, "0")}:${String(d % 60).padStart(2, "0")}`
}

type Props = { B: Board; ui: FilmUi; now: number; fx?: BoardEvent | null; card?: boolean; drawer?: boolean; playing?: boolean; decimal?: string }

export function BoardView({ B, ui, now, fx = null, card = false, drawer = false, playing = false, decimal = "." }: Props) {
  const w = BOARD_W
  const X = (m: number) => ((m - now) / SPAN) * w + BEHIND * w
  const when = (m: number) => (m >= 1440 ? `${B.wd[Math.floor(m / 1440)]} ` : "") + hm(m)
  const num = (n: number) => String(n).replace(".", decimal)

  const a = now - BEHIND * SPAN
  const b = a + SPAN
  const nights: { l: number; w: number; moon: number; d: number; name: number | null }[] = []
  for (let d = Math.floor(a / 1440) - 1; d <= Math.ceil(b / 1440); d++) {
    const n0 = d * 1440 - 120
    const n1 = d * 1440 + 420
    nights.push({ l: X(n0), w: X(n1) - X(n0), moon: X(d * 1440 + 150), d, name: d >= 0 && d < B.days.length ? Math.max(X(n1) + 10, 8) : null })
  }
  const hours: { m: number; x: number; big: boolean; label: string | null }[] = []
  for (let m = Math.ceil(a / 60) * 60; m <= b; m += 60) hours.push({ m, x: X(m), big: m % 180 === 0, label: m % 180 === 0 && m % 1440 !== 0 ? hm(m) : null })

  let active = -1
  let best = 1e9
  const rows = B.tracks.map((t, i) => {
    if (t.born && now < t.born) return null
    const born = t.dots.filter((d) => !d[2] || d[2] <= now)
    const end = t.to === 1e5 ? 1e5 : Math.max(t.to, ...born.map((d) => d[0]))
    const x0 = Math.max(X(t.from), -60)
    const x1 = Math.min(X(end), w + 60)
    if (x1 < 24) return null
    const past = born.filter((d) => d[0] <= now).map((d) => now - d[0])
    const near = past.length ? Math.min(...past) : 1e9
    if (near <= 60 && near < best) { best = near; active = i }
    const lw = t.name.length * 7.6 + 16
    const lx = Math.max(x0, 0) + 12
    const fits = x1 - lx >= lw
    const dots = born.flatMap((d) => {
      const x = X(d[0])
      if (x < -10 || x > w - 4) return []
      // a step born at a minute pops in while the film passes that minute (Geochron's «pop»)
      return [{ x, done: d[0] <= now, pop: playing && !!d[2] && d[2] > now - 12 && d[2] <= now, k: d[0] }]
    })
    const beyond = born.filter((d) => X(d[0]) > w - 4).sort((p, q) => p[0] - q[0])[0]
    const runs = t.runs.map((r) => ({ a: Math.max(X(r[0]), -60), b: Math.min(X(r[1]), w + 60) })).filter((r) => r.b > -10 && r.a < w + 10)
    return { i, t, x0, x1, contL: X(t.from) < 0, contR: X(end) > w, fits, lx: fits ? lx : Math.max(x1, 0) + 10, dots, runs, chip: beyond ? `${when(beyond[0])} ›` : null }
  })

  const trip = fx?.trip
  const legA = trip?.legs[0]
  const legB = trip?.legs[trip.legs.length - 1]
  return (
    <div data-block="hm150" aria-hidden className={s.screen}>
      <div data-block="hm151" className={s.head}>
        <span className={s.back}><ChevronLeft />{ui.back}</span>
        <span className={s.title}><b>{ui.title}</b><small>{B.days[0]}</small></span>
        <span className={s.round}><Ellipsis /></span>
      </div>
      <div data-block="hm152" className={s.remote}>
        <span className={s.jump}><ChevronsLeft /></span>
        <span className={s.step}><ChevronLeft /></span>
        <span className={s.clock}>{hm(now)}</span>
        <span className={s.step}><ChevronRight /></span>
        <span className={s.jump}><ChevronsRight /></span>
      </div>
      <div data-block="hm153" className={cn(s.board, fx && card && s.fx)}>
        <div data-block="hm154" className={s.ruler}>
          {nights.map((n) => (
            <span key={n.d}>
              <i className={s.night} style={{ left: n.l, width: n.w }} />
              <i className={s.moon} style={{ left: n.moon }}>☾</i>
              {n.name !== null && <span className={s.dayname} style={{ left: n.name }}>{B.days[n.d]}</span>}
            </span>
          ))}
          {hours.map((h) => (
            <span key={h.m}>
              <i className={s.hour} style={{ left: h.x, height: h.big ? 10 : 6 }} />
              {h.label && <span className={s.hl} style={{ left: h.x }}>{h.label}</span>}
            </span>
          ))}
        </div>
        <div data-block="hm155" className={s.rows} style={{ height: B.tracks.length * PITCH + 24 }}>
          {nights.map((n) => <i key={n.d} className={s.night} style={{ left: n.l, width: n.w }} />)}
          {rows.map((r) => r && (
            <div data-block="hm156" key={r.t.m} className={cn(s.row, r.i === active && s.on, fx && card && fx.matter === r.t.m && s.hit)} style={{ top: 12 + r.i * PITCH, color: `var(--${r.t.sec})` }}>
              <i className={cn(s.bar, r.contL && s.contL, r.contR && s.contR)} style={{ left: r.x0, width: Math.max(r.x1 - r.x0, 6), background: `var(--${r.t.sec})` }} />
              {r.runs.map((u, k) => <i key={k} className={s.run} style={{ left: u.a, width: u.b - u.a }} />)}
              <span className={cn(s.label, !r.fits && s.out)} style={{ left: r.lx }}>{r.t.name}</span>
              {r.dots.map((d) => <i key={d.k} className={cn(s.dot, d.done && s.done, d.pop && s.pop)} style={{ left: d.x }} />)}
              {r.chip && <span className={s.chip}>{r.chip}</span>}
            </div>
          ))}
        </div>
        <div data-block="hm157" className={s.now} style={{ left: BEHIND * w - 1 }}><span data-block="hm158" className={s.pill}>{hm(now)}</span></div>
        <div data-block="hm159" className={cn(s.note, fx && card && s.noteOn)}>
          {fx && <>
            <p data-block="hm160" className={s.cap}>{B.ui.noteCap} · {fx.remAt}</p>
            <p data-block="hm161" className={s.h}>{fx.hm} · {fx.title}</p>
            <p data-block="hm162" className={s.q}>{fx.text}</p>
            <p data-block="hm163" className={s.btns}><span>{B.ui.toProjects}</span></p>
          </>}
        </div>
        <div data-block="hm164" className={cn(s.drawer, drawer && s.drawerOn)}>
          {trip && legA && legB && <>
            {/* eslint-disable-next-line @next/next/no-img-element -- a 16:9 map of the trip, already sized; lazy */}
            <img data-block="hm165" alt="" src={`/geochron/${trip.img}`} loading="lazy" className={s.map} />
            <p data-block="hm166" className={s.route}>{legA.from} → {legB.to}</p>
            <p data-block="hm167" className={s.when}>{legA.dep}–{legB.arr}</p>
            {trip.legs.map((l, k) => (
              <div data-block="hm168" key={k} className={s.leg}>
                <p data-block="hm169" className={s.lw}>{l.mode === "car" ? "🚗" : l.mode === "walk" ? "🚶" : "🚌"} {l.words}</p>
                <div data-block="hm170" className={s.chips}><span>{l.from} → {l.to}</span><span>{num(l.km)} {B.ui.km}</span><span>{l.min} {B.ui.min}</span></div>
              </div>
            ))}
            {trip.dashed.map((d, k) => <p data-block="hm171" key={k} className={s.dash}>{B.ui.dashed} {d}</p>)}
          </>}
        </div>
      </div>
    </div>
  )
}
