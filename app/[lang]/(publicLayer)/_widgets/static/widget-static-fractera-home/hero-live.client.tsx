"use client"
// @local — the living first screen on a computer (Roma, Telegram 1086: «на этом телефоне запустишь полностью от начала и до конца
// последовательно тот фильм … четверг Клэр час за часом … Правый телефон … должен синхронизироваться с левым телефоном»; 1090, 1094).
// The left phone plays Geochron's film whole (phone-player.client.tsx): scene after scene, the next 5 s after one ends, the first again after
// the last. The right phone is Geochron's board: its «now» follows the left phone's clock, and the card of the scene's event flashes in its
// centre when the scene's reminder comes into the chat. It plays only while it is on the screen. Loaded by hero-film.client.tsx.
import { useEffect, useRef, useState } from "react"
import { BoardFollow } from "./board-follow.client"
import { tm } from "./day"
import type { FilmUi } from "./film-data"
import { FilmDuo } from "./film-duo"
import { GeoProvider, useGeo } from "./geo.client"
import { phoneWords } from "./phone"
import { PhonePlayer } from "./phone-player.client"
import type { HomeWords } from "./words"

const AUTO_NEXT = 5000 // Geochron's screen two: the next scene comes 5 s after the phone's scene has ended
const START = 450 // Geochron's player: the breath before a scene's first message — the board's card comes with that message

export type FilmFiles = { lang: string; day: unknown; scenes: unknown; snippets: Record<string, string>; snippetDir: string }
type Props = { files: FilmFiles; words: HomeWords["film"]; ui: FilmUi; className?: string }

export function HeroLive({ files, words, ui, className }: Props) {
  return (
    <GeoProvider lang={files.lang} day={files.day} scenes={files.scenes} snippets={files.snippets} snippetDir={files.snippetDir}>
      <Film words={words} ui={ui} className={className} />
    </GeoProvider>
  )
}

function Film({ words, ui, className }: Omit<Props, "files">) {
  const { DAY, SCENES } = useGeo()
  const n = SCENES.length
  const boxRef = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  const [idx, setIdx] = useState(0)
  const [doneAt, setDoneAt] = useState<number | null>(null)
  const [clock, setClock] = useState(SCENES[0].start)
  const [event, setEvent] = useState<{ i: number; at: number } | null>(null)

  // the film plays while the phones are on the screen (the player's own rule: in at 35 %, out below 2 %)
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen((v) => (v ? e.intersectionRatio > 0.02 : e.intersectionRatio >= 0.35)), { threshold: [0, 0.02, 0.35, 0.6] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // the next scene 5 s after this one has ended; after the last, the day starts again
  useEffect(() => setDoneAt(null), [idx])
  useEffect(() => {
    if (!seen || doneAt !== idx) return
    const id = window.setTimeout(() => setIdx((i) => (i + 1) % n), AUTO_NEXT)
    return () => clearTimeout(id)
  }, [seen, doneAt, idx, n])

  // the scene's event on the board: its card with the scene's first message
  useEffect(() => {
    if (!seen) return
    const id = window.setTimeout(() => setEvent({ i: idx, at: performance.now() }), START)
    return () => clearTimeout(id)
  }, [idx, seen])

  return (
    <FilmDuo
      mode="live"
      words={words}
      className={className}
      boxRef={boxRef}
      chat={<PhonePlayer index={idx} words={phoneWords(DAY.ui)} onDone={setDoneAt} onClock={setClock} shown={seen} />}
      board={<BoardFollow B={DAY.board} ui={ui} target={tm(clock)} event={event} decimal={DAY.ui.decimal} />}
    />
  )
}
