// @local — the screen «Architecture»: the motherboard of a node and its film of one minute (Roma, Telegram 195, 205, 206: taken from the element
// Architecture as it is, words, heading and motion, nothing drawn anew). Its files came byte for byte on 2026-12-23 (that element's branch
// `landing-data`, dd4f7ed); what the home asked for: its heading is an h2 here, «grows» goes down to the next section, «get» opens the home's own
// install window. A server component, whole without JavaScript.
import Link from "next/link"
import { ArrowDown, Github, Sparkles } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { buttonVariants } from "@/components/ui/button"
import { H2, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { GetFractera } from "../get-fractera.client"
import { Whole } from "../whole"
import { installWords, type HomeWords } from "../words"
import { Board } from "./board/board"
import { SHELVES } from "./board/shelves"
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
            <H2 data-block="a7m0p" className={s.h1}><Whole text={w.hero.h1} /></H2>
            <p data-block="q1gnb" className={cn(s.sub, h.gold)}>{w.hero.gold}</p>
            <P data-block="ez69f" className={cn(s.lead, h.leadText)}>{w.hero.lead}</P>
            <div data-block="voanr" className={cn(s.buttons, h.buttons)}>
              <Link href="#what-it-does" className={cn(btn, s.heroBtn, s.heroPrimary)}>{w.ui.grows}<ArrowDown aria-hidden /></Link>
              <GetFractera label={w.ui.get} words={installWords(lang)} ui={appDialogUi(lang)} look={cn(s.heroBtn, s.heroGhost)} />
            </div>
            <p data-block="jeeou" className={h.caption}>{w.hero.caption}</p>
          </div>
          <div data-block="sg41c" className={h.scene}><Board words={w.board} shelves={SHELVES} film /></div>
        </div>
        <ul data-block="r7vra" className={h.names}>{SHELVES.filter((n) => n.main).map((n) => <li data-block="xq4h2" key={n.at}>{w.board.notes[n.at]?.name}</li>)}</ul>
      </section>
    </div>
  )
}
