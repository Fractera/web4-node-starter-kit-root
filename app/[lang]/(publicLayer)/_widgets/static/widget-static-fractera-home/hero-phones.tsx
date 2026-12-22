// @local — the first screen's picture (Roma, Telegram 1086; my spec 1088 he agreed): the two phones at the film's first moment, drawn on
// the server — Claire's chat with her morning card at the first scene's minute and the board at the same minute. Every visitor gets this
// finished picture without JavaScript. Two stills, one of them painted (duo.module.css): where the film plays — its first moment, so nothing
// jumps; everywhere else, a phone first of all — 11:45, the picture of the home's snippet (Roma, Telegram 1266). On a computer hero-film.client.tsx plays the film in its place, from the same moment.
import "@fontsource/share-tech-mono/400.css"
import { IMAGE_PREVIEWS } from "@/lib/images/previews.generated"
import { cn } from "@/lib/utils"
import { BoardView } from "./board-view"
import { makeGeo, tm } from "./day"
import { history } from "./feed"
import { FILM_DIR, filmData } from "./film-data"
import { FilmDuo } from "./film-duo"
import { HeroFilm } from "./hero-film.client"
import { Screen, phoneWords } from "./phone"
import type { HomeWords } from "./words"
import d from "./duo.module.css"

/** The minute of the snippet; the feed keeps only the messages that reach the glass. */
const SNIPPET_AT = "11:45"
const ON_GLASS = 4

export function HeroPhones({ lang, words, className }: { lang: string; words: HomeWords["film"]; className?: string }) {
  const F = filmData(lang)
  const { DAY, SCENES, SLIDE, snippetOf } = makeGeo(F.L, F.day, F.scenes, F.snippets, F.snippetDir)
  const first = SCENES[0]
  const noon = SCENES.findIndex((sc) => sc.t === SNIPPET_AT || sc.start === SNIPPET_AT)
  const still = { lang: F.L, snippetOf, blurOf: (src: string) => IMAGE_PREVIEWS[src]?.blurDataURL }
  return (
    <HeroFilm lang={F.L} snippetDir={F.snippetDir} dir={FILM_DIR} words={words} ui={F.ui} className={className}>
      <FilmDuo
        mode="still"
        words={words}
        className={cn(className, d.atStart)}
        chat={<Screen st={{ feed: history(SCENES, 0, SLIDE), clock: first.start }} w={phoneWords(DAY.ui)} />}
        board={<BoardView B={DAY.board} ui={F.ui} now={tm(first.start)} decimal={DAY.ui.decimal} />}
      />
      <FilmDuo
        mode="still"
        words={words}
        className={cn(className, d.atNoon)}
        chat={<Screen st={{ feed: history(SCENES, noon + 1, SLIDE).slice(-ON_GLASS), clock: SNIPPET_AT }} w={phoneWords(DAY.ui)} still={still} />}
        board={<BoardView B={DAY.board} ui={F.ui} now={tm(SNIPPET_AT)} decimal={DAY.ui.decimal} />}
      />
    </HeroFilm>
  )
}
