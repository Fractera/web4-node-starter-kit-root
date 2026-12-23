// @local — the screen «Architecture»: what a node is made of in words on the left, the film of its motherboard on the right (Roma, Telegram 195, 205,
// 206; his heading, his line and the start from an empty place — 1470, 1471, 1473 to the core, 2026-12-23). The words are told by the parts of every
// other screen: the heading, the gold line, «how it works», «what you gain», the recipe card (`screens.tsx`). The board was live HTML until
// 2026-12-23 and is a recording now (`board-film.tsx`). It is one section of the home, not its first screen: no badges and no buttons here, the heading
// is an H2 and every size is the size of the neighbouring screens (Roma, Telegram 1489, 2026-12-23). Behind it lies his picture of motherboards (1673, 1675): the
// film carries the same picture inside itself, so `.ground` is laid in the units of the film and may never move against it. A server component, whole without JavaScript.
import { H2 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { GoldLine } from "../gold-line"
import { Telling } from "../screens"
import c from "../screens.module.css"
import { Whole } from "../whole"
import type { HomeWords } from "../words"
import { BoardFilm, mainNames } from "./board-film"
import h from "./hero.module.css"
import s from "./landing.module.css"

/** The languages whose film already carries the picture; the others keep the bare ground of their old film until theirs is made (2026-12-23). */
const FILMED = ["ru", "en", "de", "fr"]

export function Architecture({ lang, w: home }: { lang: string; w: HomeWords }) {
  const w = home.architecture
  return (
    <div data-block="maw85" className={cn(s.root, "dark")}>
      <section data-block="ad6im" id="architecture" className={h.hero}>
        {FILMED.includes(lang) && (
          <div data-block="ad7bg" className={h.ground} aria-hidden>
            <picture>
              <source media="(max-width: 68rem)" srcSet="/home/back/board-phone.avif" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/back/board.avif" alt="" loading="lazy" decoding="async" />
            </picture>
          </div>
        )}
        <div data-block="d3aev" className={h.halves}>
          <div data-block="o4xpv" className={h.words}>
            <H2 data-block="a7m0p" className={cn("font-sans", c.h3)}><Whole text={w.hero.h1} /></H2>
            <GoldLine text={w.hero.gold} />
            <Telling labels={home.screens} step={w.hero} />
            <p data-block="jeeou" className={h.caption}>{w.hero.caption}</p>
          </div>
          <div data-block="sg41c" className={h.scene}><BoardFilm lang={lang} words={w.board} /></div>
        </div>
        <ul data-block="r7vra" className={h.names}>{mainNames(w.board).map((name) => <li data-block="xq4h2" key={name}>{name}</li>)}</ul>
      </section>
    </div>
  )
}
