// @local — sections 2–4 of the home (Roma, Telegram 1078): «Benefits», «How we live now», «What it does». His words, Geochron's look;
// each section keeps its picture slot (`Duo`) as one element, so his own picture replaces it without touching the words.
import { Bell, BookOpen, Brain, FolderKanban, Globe, LineChart, MessageCircle, PiggyBank, ShieldCheck, ShoppingCart } from "lucide-react"
import { H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { Back, backBand } from "./back"
import { Duo } from "./duo"
import { GoldLine } from "./gold-line"
import { Whole } from "./whole"
import type { HomeWords } from "./words"
import { MoreLink } from "../widget-static-next-pages/more-link"
import s from "./home.module.css"

// «Why it is economical» comes first (Roma, Telegram 1183: «заменить последний блок и сделать его первым»); «Knows you. Acts for you.» left.
const BENEFIT_ICONS = [PiggyBank, ShieldCheck, Brain, MessageCircle]
const DOES_ICONS = [Bell, Globe, LineChart, FolderKanban, BookOpen, ShoppingCart]

export function Benefits({ w }: { w: HomeWords }) {
  const B = w.benefits
  return (
    <section data-block="hm200" id="benefits" className={cn(s.sec, backBand("r"))}>
      <Back name="liberty" />
      <div data-block="hm201" className={cn(s.inner, s.split, s.flip)}>
        <Duo words={w.duo} heading={B.label} />
        <div data-block="hm202" className={s.copy}>
          <H2 data-block="hm203" className={s.h2}><Whole text={B.label} /></H2>
          <GoldLine text={B.sub} />
          <ul data-block="hm204" className={s.list}>
            {B.items.map(([title, text], i) => {
              const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length]
              return (
                <li data-block="hm205" key={title} className={s.item}>
                  <span data-block="hm206" aria-hidden className={s.icon}><Icon /></span>
                  <div data-block="hm207">
                    <H3 data-block="hm208" className={s.h3}>{title}</H3>
                    <P data-block="hm209" className={s.text}>{text}</P>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Rhythm({ w }: { w: HomeWords }) {
  const R = w.rhythm
  return (
    <section data-block="hm300" id="how-we-live" className={cn(s.sec, backBand("r"))}>
      <Back name="airport" />
      <div data-block="hm301" className={cn(s.inner, s.split, s.flip)}>
        <Duo words={w.duo} heading={R.title} />
        <div data-block="hm302" className={s.copy}>
          <p data-block="hm303" className={s.kick}>{R.label}</p>
          <H2 data-block="hm304" className={s.h2}><Whole text={R.title} /></H2>
          <GoldLine text={R.sub} />
          {R.lead.map((p) => <P data-block="hm305" key={p} className={s.lead}>{p}</P>)}
          <div data-block="hm306" className={s.grid2}>
            {R.items.map(([title, text]) => (
              <div data-block="hm307" key={title} className={s.cell}>
                <H3 data-block="hm308" className={s.h3}>{title}</H3>
                <P data-block="hm309" className={s.text}>{text}</P>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Does({ lang, w }: { lang: string; w: HomeWords }) {
  const D = w.does
  return (
    <section data-block="hm400" id="what-it-does" className={cn(s.sec, backBand("l"))}>
      <Back name="robots" />
      <div data-block="hm401" className={cn(s.inner, s.split)}>
        <Duo words={w.duo} heading={D.label} />
        <div data-block="hm402" className={s.copy}>
          <H2 data-block="hm403" className={s.h2}><Whole text={D.label} /></H2>
          <GoldLine text={D.sub} />
          <ul data-block="hm404" className={s.does}>
            {D.items.map((line, i) => {
              const Icon = DOES_ICONS[i % DOES_ICONS.length]
              return (
                <li data-block="hm405" key={line} className={s.doesItem}>
                  <span data-block="hm406" aria-hidden className={s.icon}><Icon /></span>
                  <span data-block="hm407">{line}</span>
                </li>
              )
            })}
          </ul>
          <MoreLink lang={lang} page="geochron" />
        </div>
      </div>
    </section>
  )
}
