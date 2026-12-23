// @local — the screen «Architecture»: what a node is made of in words on the left, the film of its motherboard on the right (Roma, Telegram 195, 205,
// 206; his heading, his line and the start from an empty place — 1470, 1471, 1473 to the core, 2026-12-23). The words are told by the parts of every
// other screen: the heading, the gold line, «how it works», «what you gain», the recipe card (`screens.tsx`). The board was live HTML until
// 2026-12-23 and is a recording now (`board-film.tsx`). «grows» goes down to the next section, «get» opens the home's own install window. A server
// component, whole without JavaScript.
import Link from "next/link"
import { ArrowDown, Github, Sparkles } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { H2 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { GetFractera } from "../get-fractera.client"
import { GoldLine } from "../gold-line"
import { Telling } from "../screens"
import c from "../screens.module.css"
import { Whole } from "../whole"
import { installWords, type HomeWords } from "../words"
import { BoardFilm, mainNames } from "./board-film"
import h from "./hero.module.css"
import s from "./landing.module.css"

const REPO = "https://github.com/Fractera/web4-node-starter-kit"

export function Architecture({ lang, w: home }: { lang: string; w: HomeWords }) {
  const w = home.architecture
  const btn = buttonVariants({ variant: "bare", size: "bare" })
  return (
    <div data-block="maw85" className={cn(s.root, "dark")}>
      <section data-block="ad6im" id="architecture" className={h.hero}>
        <div data-block="d3aev" className={h.halves}>
          <div data-block="o4xpv" className={h.words}>
            <p data-block="yhzow" className={s.badges}>
              <span className={s.badge}><span aria-hidden className={s.tile}><Sparkles /></span>{w.ui.brand}</span>
              <a href={REPO} target="_blank" rel="noopener noreferrer" className={s.pill}><Github aria-hidden />{home.hero.badge}</a>
            </p>
            <H2 data-block="a7m0p" className={cn("font-sans", c.h3)}><Whole text={w.hero.h1} /></H2>
            <GoldLine text={w.hero.gold} />
            <Telling labels={home.screens} step={w.hero} />
            <div data-block="voanr" className={cn(s.buttons, h.buttons)}>
              <Link href="#what-it-does" className={cn(btn, s.heroBtn, s.heroPrimary)}>{w.ui.grows}<ArrowDown aria-hidden /></Link>
              <GetFractera label={w.ui.get} words={installWords(lang)} ui={appDialogUi(lang)} look={cn(s.heroBtn, s.heroGhost)} />
            </div>
            <p data-block="jeeou" className={h.caption}>{w.hero.caption}</p>
          </div>
          <div data-block="sg41c" className={h.scene}><BoardFilm lang={lang} words={w.board} /></div>
        </div>
        <ul data-block="r7vra" className={h.names}>{mainNames(w.board).map((name) => <li data-block="xq4h2" key={name}>{name}</li>)}</ul>
      </section>
    </div>
  )
}
