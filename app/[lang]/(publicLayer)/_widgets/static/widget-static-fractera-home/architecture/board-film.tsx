// @local — the place of the motherboard on the screen «Architecture». Until 2026-12-23 the board was live HTML of 1539 elements, the heaviest thing on
// the page (Roma to the core, Telegram 1464, 1468: this one scene becomes a video, every other one stays live). Its source and the way to record it
// again — `development-docs/home-board/`. A computer with a mouse gets the film that begins with the bare board lying in its place (1645: no empty screen);
// `<lang>-first.webp` is that very frame of the film, it stands there from the first byte until the film moves, so nothing is seen to change (1473); a phone, a touch screen, «reduce motion», a page without a script and a film that did not load get the finished board as a picture.
import { StaticImage } from "@/components/media/static-image.server"
import type { BoardWords } from "../words"
import { FilmPlayer } from "./film-player.client"
import f from "./board-film.module.css"

/** The three gold names of the finished board: the end of the line on its part and the end under the name. Units of the stage, 720 × 900, counted once
 *  by the scene's own camera (`scene/geometry.ts`, `project`). They are HTML over the picture, so they stay sharp at any size. */
const NAMES = [
  { at: "signin", part: [208.3, 470.9], name: [150, 108] },
  { at: "telegram", part: [417.1, 377.2], name: [474, 246] },
  { at: "core", part: [351.7, 395.5], name: [330, 177] },
] as const

export const mainNames = (words: BoardWords) => NAMES.map(({ at }) => words.notes[at]?.name ?? "")

const u = (n: number) => `calc(${n} * var(--u))`

export function BoardFilm({ lang, words }: { lang: string; words: BoardWords }) {
  const all = Object.values(words.notes).map((n) => n.name)
  return (
    <FilmPlayer lang={lang} words={words.control}>
      <StaticImage src={`/home/board/${lang}-first.webp`} alt="" sizes="52vw" className={f.first} />
      <div data-block="bf001" data-board-still className={f.still}>
        <StaticImage src={`/home/board/${lang}.webp`} alt={`${words.control.steps.board}: ${all.join(", ")}`} sizes="(max-width: 40rem) 110vw, (max-width: 68rem) 104vw, 52vw" className={f.picture} />
        <div data-block="bf002" data-names aria-hidden className={f.names}>
          <svg viewBox="0 0 720 900" className={f.lines}>
            {NAMES.map(({ at, part, name }) => (
              <g key={at}><path d={`M${part.join(" ")}L${name.join(" ")}`} /><circle cx={part[0]} cy={part[1]} r="5" /></g>
            ))}
          </svg>
          {NAMES.map(({ at, name }) => <div data-block="bf003" key={at} className={f.name} style={{ left: u(name[0]), top: u(name[1]) }}>{words.notes[at]?.name}</div>)}
        </div>
      </div>
      <noscript><style dangerouslySetInnerHTML={{ __html: "[data-board-still]{display:block!important}[src*='-first.webp']{display:none!important}" }} /></noscript>
    </FilmPlayer>
  )
}
