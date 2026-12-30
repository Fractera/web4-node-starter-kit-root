"use client"
// @local — the gate of the first screen's film (Roma, Telegram 1086; my spec 1088 he agreed: the film on a computer, both phones still on
// a phone): the server's still picture stays on phones, on touch screens and for a visitor who asked for less motion. On a computer the
// film's code and Claire's day (public/home/film) are fetched after the page is painted, and the film takes the still's place at the same
// first moment — the morning card, the board at the same minute — so nothing jumps. A film that cannot load leaves the still in place.
import { useEffect, useState, type ReactNode } from "react"
import { whenLoaded } from "./late/when-loaded"
import type { FilmUi } from "./film-data"
import type { FilmFiles, HeroLive } from "./hero-live.client"
import type { HomeWords } from "./words"

const GATE = "(hover: hover) and (min-width: 68.01rem) and (prefers-reduced-motion: no-preference)"

type Props = { lang: string; snippetDir: string; dir: string; words: HomeWords["film"]; ui: FilmUi; className?: string; children: ReactNode }
type Ready = { Live: typeof HeroLive; files: FilmFiles }

export function HeroFilm({ lang, snippetDir, dir, words, ui, className, children }: Props) {
  const [film, setFilm] = useState<Ready | null>(null)
  useEffect(() => {
    if (!matchMedia(GATE).matches) return
    let alive = true
    const json = (name: string) => fetch(`${dir}/${name}-${lang}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${name}: ${r.status}`))))
    const off = whenLoaded(() => Promise.all([import("./hero-live.client"), json("day"), json("scenes"), json("snippets")])
      .then(([m, day, scenes, snippets]) => {
        if (alive) setFilm({ Live: m.HeroLive, files: { lang, day, scenes, snippets: snippets as Record<string, string>, snippetDir } })
      })
      .catch(() => undefined)) // the still stays
    return () => { alive = false; off() }
  }, [lang, snippetDir, dir])
  if (!film) return <>{children}</>
  const { Live, files } = film
  return <Live files={files} words={words} ui={ui} className={className} />
}
