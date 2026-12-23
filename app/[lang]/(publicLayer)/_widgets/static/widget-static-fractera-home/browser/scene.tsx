// @local — the picture of the screen «the agent in the browser» (Roma to the core, Telegram 1540, 1571): a film drawn live in HTML, never a video (1469). The
// server sends two still pictures of it and the browser takes one: a computer with a mouse whose person allows motion — the film's own first moment, so the
// film begins where the picture stood; a phone, a touch screen, «reduce motion» — the moment when the whole story is on the stage.
import { StaticImage } from "@/components/media/static-image.server"
import type { BrowserFilmWords, ControlWords } from "../words"
import { BrowserPlayer } from "./player.client"
import p from "./player.module.css"

const SIZES = "(max-width: 44rem) 92vw, (max-width: 68rem) 86vw, 44vw"

export function BrowserScene({ lang, words, control }: { lang: string; words: BrowserFilmWords; control: ControlWords }) {
  return (
    <BrowserPlayer words={words} control={control}>
      <div data-block="bu001" className={p.first}><StaticImage src={`/home/browser/first-${lang}.webp`} alt="" sizes={SIZES} className={p.picture} /></div>
      <div data-block="bu002" className={p.whole}><StaticImage src={`/home/browser/whole-${lang}.webp`} alt={words.alt} sizes={SIZES} className={p.picture} /></div>
    </BrowserPlayer>
  )
}
