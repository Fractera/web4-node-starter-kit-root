// @local — the picture of a screen that is a film: «sales and the talk with clients» (Roma to the core, Telegram 1495, 1519), «the agent in the browser» (1540, 1571). It is drawn
// live in HTML, never a video (1469). The
// server sends two still pictures of it and the browser takes one: a computer with a mouse whose person allows motion — the film's own first moment, so the
// film begins where the picture stood; a phone, a touch screen, «reduce motion» — the moment when the whole story is on the stage.
// No blurred preview: the pictures are transparent, and next/image draws the preview of such a picture as a grey stain (seen on the live page, 2026-12-23).
import Image from "next/image"
import type { ControlWords } from "../words"
import type { FilmWords } from "./films"
import { FilmPlayer } from "./player.client"
import p from "./player.module.css"

const SIZES = "(max-width: 44rem) 92vw, (max-width: 68rem) 86vw, 44vw"

/** `film` — the name of the film and of the folder of its pictures: `public/home/<film>/{first,whole}-<lang>.webp`. */
export function FilmScene<K extends keyof FilmWords>({ film, lang, words, control }: { film: K; lang: string; words: FilmWords[K]; control: ControlWords }) {
  return (
    <FilmPlayer film={film} words={words} control={control}>
      <div data-block="bu001" className={p.first}><Image src={`/home/${film}/first-${lang}.webp`} alt="" width={1245} height={1440} sizes={SIZES} className={p.picture} /></div>
      <div data-block="bu002" className={p.whole}><Image src={`/home/${film}/whole-${lang}.webp`} alt={words.alt} width={1245} height={1440} sizes={SIZES} className={p.picture} /></div>
    </FilmPlayer>
  )
}
