// @local — the first screen's picture (Roma, Telegram 1086; my spec 1088 he agreed): the two phones at the film's first moment, drawn on
// the server — Claire's chat with her morning card at the first scene's minute and the board at the same minute. Every visitor gets this
// finished picture without JavaScript; on a computer hero-film.client.tsx plays the film in its place, from the same moment.
import "@fontsource/share-tech-mono/400.css"
import { BoardView } from "./board-view"
import { makeGeo, tm } from "./day"
import { history } from "./feed"
import { FILM_DIR, filmData } from "./film-data"
import { FilmDuo } from "./film-duo"
import { HeroFilm } from "./hero-film.client"
import { Screen, phoneWords } from "./phone"
import type { HomeWords } from "./words"

export function HeroPhones({ lang, words, className }: { lang: string; words: HomeWords["film"]; className?: string }) {
  const F = filmData(lang)
  const { DAY, SCENES, SLIDE } = makeGeo(F.L, F.day, F.scenes, F.snippets, F.snippetDir)
  const first = SCENES[0]
  return (
    <HeroFilm lang={F.L} snippetDir={F.snippetDir} dir={FILM_DIR} words={words} ui={F.ui} className={className}>
      <FilmDuo
        mode="still"
        words={words}
        className={className}
        chat={<Screen st={{ feed: history(SCENES, 0, SLIDE), clock: first.start }} w={phoneWords(DAY.ui)} />}
        board={<BoardView B={DAY.board} ui={F.ui} now={tm(first.start)} decimal={DAY.ui.decimal} />}
      />
    </HeroFilm>
  )
}
