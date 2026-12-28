// @local — the first screen of the home (Roma, Telegram 1078, section 1 «Hero»): his words, the look of Geochron's and Projects' first
// screens (the serif headline, the golden line under it, the red action, the green «open source» pill on the night with its crimson
// glow), and the two phones of Roma's 1086 as the picture: the bot's chat playing Claire's day and the Mini App's board following it
// (hero-phones.tsx). A finished screen without JavaScript; the film plays on a computer. The second button is Projects' own «Compare with
// Claude Duet», down to the comparison (Roma, Telegram 1176). Behind it, quiet, his rockets (to the core, 1662, 1665). Under the actions
// the green key «Launch in 30 seconds on Fractera’s server» with its price (Roma to the core, 2972, 2984): it leads to the way of the Personal HQ.
import Link from "next/link"
import { ArrowDown, Check, Github, Send, Zap } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { H1 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { priced } from "../widget-static-launch/plans"
import { wayHref } from "../widget-static-launch/ways"
import { launchWords } from "../widget-static-launch/words"
import { Back } from "./back"
import { HeroPhones } from "./hero-phones"
import { LaunchButton } from "./launch-button"
import { Whole } from "./whole"
import type { HomeWords } from "./words"
import s from "./home.module.css"

const REPO = "https://github.com/Fractera/web4-node-starter-kit"

export function Hero({ lang, w }: { lang: string; w: HomeWords }) {
  const H = w.hero
  const bare = buttonVariants({ variant: "bare", size: "bare" })
  const L = launchWords(lang)
  return (
    <section data-block="hm010" id="top" className={cn(s.sec, s.bgHero, s.hero)}>
      <Back name="start" first />
      <div data-block="hm011" className={cn(s.inner, s.heroGrid)}>
        <div data-block="hm012" className={s.heroCopy}>
          <div data-block="hm013" className={s.brandRow}>
            <span data-block="hm014" className={s.brand}><i aria-hidden><Send /></i>{H.brand}</span>
            <a data-block="hm015" href={REPO} target="_blank" rel="noopener noreferrer" className={s.badge}><Github aria-hidden />{H.badge}</a>
          </div>
          <H1 data-block="hm016" className={s.h1}><Whole text={H.title} /></H1>
          <p data-block="hm017" className={s.sub}>{H.lead}</p>
          <div data-block="hm018" className={s.btns}>
            <LaunchButton lang={lang} label={H.get} />
            <a data-block="hm019" href="#comparison" className={cn(bare, s.btn, s.btnG)}>{H.compare}<ArrowDown aria-hidden /></a>
            <a data-block="hm022" href={REPO} target="_blank" rel="noopener noreferrer" aria-label={H.github} className={cn(bare, s.btn, s.btnG, s.btnGit)}><Github aria-hidden /><span className={s.btnGitText}>{H.github}</span></a>
          </div>
          <Link data-block="hm023" href={wayHref(lang, "hq")} className={cn(bare, s.fast)}>
            <Zap aria-hidden />
            <b>{H.fast}</b>
            <span>{priced(L.hub.ways.hq.price, lang)}</span>
          </Link>
          <ul data-block="hm020" className={s.facts}>
            {H.facts.map((f) => <li data-block="hm021" key={f}><Check aria-hidden />{f}</li>)}
          </ul>
        </div>
        <HeroPhones lang={lang} words={w.film} className={s.heroArt} />
      </div>
    </section>
  )
}
