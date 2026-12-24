// @local — the picture of a screen that is a film: «sales and the talk with clients» (Roma to the core, Telegram 1495, 1519), «the agent in the browser» (1540, 1571). It is drawn
// live in HTML (1469); the marketplace is a video since 1805, `VideoScene`. The
// server sends two still pictures of it and the browser takes one: a computer with a mouse whose person allows motion — the film's own first moment, so the
// film begins where the picture stood; a phone, a touch screen, «reduce motion» — the moment when the whole story is on the stage.
// No blurred preview: the pictures are transparent, and next/image draws the preview of such a picture as a grey stain (seen on the live page, 2026-12-23).
import { pictureAlt } from "@/lib/picture-alt"
import Image from "next/image"
import { NO_PICTURE } from "../back"
import type { ControlWords } from "../words"
import type { FilmWords } from "./films"
import { FilmPlayer } from "./player.client"
import { FilmVideo } from "./video.client"
import p from "./player.module.css"
import v from "./video.module.css"

const SIZES = "(max-width: 44rem) 92vw, (max-width: 68rem) 86vw, 44vw"

type Stills = { film: string; lang: string; alt: string }

/** The two still pictures: `public/home/<film>/{first,whole}-<lang>.webp`. */
function StillPair({ film, lang, alt }: Stills) {
  return (
    <>
      <div data-block="bu001" className={p.first}><Image src={`/home/${film}/first-${lang}.webp`} alt="" width={1245} height={1440} sizes={SIZES} className={p.picture} /></div>
      <div data-block="bu002" className={p.whole}><Image src={`/home/${film}/whole-${lang}.webp`} alt={alt} width={1245} height={1440} sizes={SIZES} className={p.picture} /></div>
    </>
  )
}

/** A live film; `film` — its name and the folder of its pictures. */
export function FilmScene<K extends keyof FilmWords>({ film, lang, words, heading, control }: { film: K; lang: string; words: FilmWords[K]; heading: string; control: ControlWords }) {
  return <FilmPlayer film={film} words={words} control={control}><StillPair film={film} lang={lang} alt={pictureAlt(heading)} /></FilmPlayer>
}

/** A film that is a video: `public/home/<film>/<spoken>.mp4`, and behind it `hall`, the picture of `public/home/back/` it carries inside. */
export function VideoScene({ film, lang, heading, spoken, hall, control }: Omit<Stills, "alt"> & { heading: string; spoken: string; hall: string; control: ControlWords }) {
  return (
    <FilmVideo src={`/home/${film}/${spoken}.mp4`} control={control}>
      <picture>
        <source media="(max-width: 68rem)" srcSet={NO_PICTURE} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/home/back/${hall}.avif`} alt="" loading="lazy" fetchPriority="low" decoding="async" className={v.hall} />
      </picture>
      <StillPair film={film} lang={lang} alt={pictureAlt(heading)} />
    </FilmVideo>
  )
}

/** The band of a screen with such a film. */
export const videoBand = v.band
