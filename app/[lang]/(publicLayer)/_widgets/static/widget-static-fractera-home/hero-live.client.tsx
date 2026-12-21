"use client"
// @local — the living first screen on a computer (Roma, Telegram 1086: «на этом телефоне запустишь полностью от начала и до конца
// последовательно тот фильм … четверг Клэр час за часом … Правый телефон … должен синхронизироваться с левым телефоном»; 1090, 1094).
// The left phone plays Geochron's film whole (phone-player.client.tsx): scene after scene, the next 5 s after one ends, the first again after
// the last. The right phone is Geochron's board: its «now» follows the left phone's clock, and the card of the scene's event flashes in its
// centre when the scene's reminder comes into the chat. It plays only while it is on the screen and its tab is open; off the screen the
// whole film stands still — the scene, the 5 s before the next one, the board — and goes on from the same moment when it comes back
// (Roma, Telegram 1167: «иначе пользователь не сможет посмотреть всю историю целиком»). Loaded by hero-film.client.tsx.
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
  const [inView, setInView] = useState(false)
  const [tabOpen, setTabOpen] = useState(true)
  const seen = inView && tabOpen
  const [idx, setIdx] = useState(0)
  const [doneAt, setDoneAt] = useState<number | null>(null)
  const [clock, setClock] = useState(SCENES[0].start)
  const [event, setEvent] = useState<{ i: number; at: number } | null>(null)
  const left = useRef(AUTO_NEXT)
  const shownFor = useRef(-1)

  // the film plays while the phones are on the screen (the player's own rule: in at 35 %, out below 2 %) and the tab is the one looked at
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView((v) => (v ? e.intersectionRatio > 0.02 : e.intersectionRatio >= 0.35)), { threshold: [0, 0.02, 0.35, 0.6] })
    io.observe(el)
    const tab = () => setTabOpen(document.visibilityState !== "hidden")
    tab()
    document.addEventListener("visibilitychange", tab)
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", tab) }
  }, [])

  // the next scene 5 s after this one has ended; after the last, the day starts again. Off the screen the 5 s stand still too: what was
  // left of them is kept and runs on when the film comes back
  useEffect(() => { left.current = AUTO_NEXT; setDoneAt(null) }, [idx])
  useEffect(() => {
    if (!seen || doneAt !== idx) return
    const t0 = performance.now()
    const id = window.setTimeout(() => setIdx((i) => (i + 1) % n), left.current)
    return () => { clearTimeout(id); left.current = Math.max(0, left.current - (performance.now() - t0)) }
  }, [seen, doneAt, idx, n])

  // the scene's event on the board: its card with the scene's first message — once a scene, so a film that comes back goes on without it
  useEffect(() => {
    if (!seen || shownFor.current === idx) return
    const id = window.setTimeout(() => { shownFor.current = idx; setEvent({ i: idx, at: performance.now() }) }, START)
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
