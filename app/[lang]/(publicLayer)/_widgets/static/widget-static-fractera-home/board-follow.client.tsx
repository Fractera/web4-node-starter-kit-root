"use client"
// @local — the living right phone of the first screen (Roma, Telegram 1086): Geochron's board with no clock of its own. Its «now» glides
// to the left phone's time whenever that time changes (a jump back when the day starts again), and the event whose reminder has just come
// into the chat flashes its card in the centre of the board; a trip's sheet rises from the bottom after the card (Roma 1094: the card in
// the centre, never pushed to the top).
import "@fontsource/share-tech-mono/400.css"
import { useEffect, useRef, useState } from "react"
import type { Board, BoardEvent } from "./day"
import type { FilmUi } from "./film-data"
import { BoardView } from "./board-view"

const GLIDE_MIN = 350
const GLIDE_MAX = 1600
const CARD = 3200
const TRIP_CARD = 2600
const TRIP_SHEET = [2900, 6400] as const

type Props = { B: Board; ui: FilmUi; target: number; event: { i: number; at: number } | null; decimal?: string }

export function BoardFollow({ B, ui, target, event, decimal }: Props) {
  const [now, setNow] = useState(target)
  const nowRef = useRef(target)
  const [fx, setFx] = useState<BoardEvent | null>(null)
  const [card, setCard] = useState(false)
  const [drawer, setDrawer] = useState(false)

  // the phone's time changed: glide forward to it (40 ms a minute, 0.35–1.6 s), or stand at it at once when it went back (the loop)
  useEffect(() => {
    const from = nowRef.current
    if (target <= from) { nowRef.current = target; setNow(target); return }
    const dur = Math.min(GLIDE_MAX, Math.max(GLIDE_MIN, (target - from) * 40))
    const t0 = performance.now()
    let raf = 0
    const step = (ts: number) => {
      const p = Math.min(1, (ts - t0) / dur)
      const v = from + (target - from) * (1 - Math.pow(1 - p, 3))
      nowRef.current = v
      setNow(v)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target])

  // an event's reminder came into the chat: its card in the centre; a trip's sheet after it
  useEffect(() => {
    const ev = event ? B.events[event.i] : undefined
    if (!ev) return
    const timers: number[] = []
    setFx(ev)
    setCard(true)
    setDrawer(false)
    if (ev.trip) {
      timers.push(window.setTimeout(() => setCard(false), TRIP_CARD))
      timers.push(window.setTimeout(() => setDrawer(true), TRIP_SHEET[0]))
      timers.push(window.setTimeout(() => setDrawer(false), TRIP_SHEET[1]))
    } else timers.push(window.setTimeout(() => setCard(false), CARD))
    return () => timers.forEach((id) => clearTimeout(id))
  }, [event, B])

  return <BoardView B={B} ui={ui} now={now} fx={fx} card={card} drawer={drawer} playing decimal={decimal} />
}
