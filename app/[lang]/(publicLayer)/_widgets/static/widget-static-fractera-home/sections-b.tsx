// @local — sections 5–9 of the home (Roma, Telegram 1078): «How it works», «Why your data stays yours», «Comparison», «FAQ», the final
// call. The questions are root's own section «section-faq», whole (its FAQPage markup is the machine's copy of the same words); the
// comparison is Projects' honest comparison with Claude Duet (Roma, Telegram 1175), in place of the old table.
import { Brain, Code2, Equal, Hand, KeyRound, Minus, Plus, Scale } from "lucide-react"
import { Faq } from "@/components/sections/section-faq"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { Duo } from "./duo"
import { GoldLine } from "./gold-line"
import { GetFractera } from "./get-fractera.client"
import { Whole } from "./whole"
import { installWords, type HomeWords } from "./words"
import c from "./compare.module.css"
import s from "./home.module.css"

const YOURS_ICONS = [Code2, Hand, KeyRound, Brain]

export function Steps({ w }: { w: HomeWords }) {
  const S = w.steps
  return (
    <section data-block="hm500" id="how-it-works" className={cn(s.sec, s.bgViolet)}>
      <div data-block="hm501" className={cn(s.inner, s.split, s.flip)}>
        <Duo words={w.duo} />
        <div data-block="hm502" className={s.copy}>
          <p data-block="hm503" className={s.kick}>{S.label}</p>
          <H2 data-block="hm504" className={s.h2}><Whole text={S.title} /></H2>
          <GoldLine text={S.sub} />
          <ol data-block="hm505" className={s.stepsList}>
            {S.items.map(([title, text], i) => (
              <li data-block="hm506" key={title} className={s.stepRow}>
                <span data-block="hm507" aria-hidden className={s.num}>{i + 1}</span>
                <div data-block="hm508">
                  <H3 data-block="hm509" className={s.h3}>{title}</H3>
                  <P data-block="hm510" className={s.text}>{text}</P>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Yours({ w }: { w: HomeWords }) {
  const Y = w.yours
  return (
    <section data-block="hm600" id="your-data" className={cn(s.sec, s.bgNight)}>
      <div data-block="hm601" className={cn(s.inner, s.split)}>
        <Duo words={w.duo} />
        <div data-block="hm602" className={s.copy}>
          <p data-block="hm603" className={s.kick}>{Y.label}</p>
          <H2 data-block="hm604" className={s.h2}><Whole text={Y.title} /></H2>
          <GoldLine text={Y.sub} />
          <P data-block="hm605" className={s.lead}>{Y.lead}</P>
          <div data-block="hm606" className={s.grid2}>
            {Y.items.map(([title, text], i) => {
              const Icon = YOURS_ICONS[i % YOURS_ICONS.length]
              return (
                <div data-block="hm607" key={title} className={s.cell}>
                  <span data-block="hm608" aria-hidden className={s.icon}><Icon /></span>
                  <H3 data-block="hm609" className={s.h3}>{title}</H3>
                  <P data-block="hm610" className={s.text}>{text}</P>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Projects' honest comparison with Claude Duet, as it is (Roma, Telegram 1175: «перенеси и установи его где-нибудь в нижней части
 *  страницы»), on the home's own band; the first screen's second button comes down here. */
export function Compare({ w }: { w: HomeWords }) {
  const C = w.compare
  const cols = [["duet", C.duet, c.duet], ["both", C.both, ""], ["ours", C.ours, c.ours]] as const
  return (
    <section data-block="hm700" id="comparison" className={cn(s.sec, s.bgDeep, c.cmp)}>
      <div data-block="hm701" className={s.inner}>
        <div data-block="hm702" className={c.head}>
          <div data-block="hm703">
            <p data-block="hm704" className={c.kicker}><span data-block="hm705" aria-hidden className={c.tile}><Scale /></span>{C.kicker}</p>
            <H2 data-block="hm706" className={c.h3}><Whole text={C.title} /></H2>
          </div>
          <div data-block="hm707" className={c.text}>
            {C.text.map((p) => <P data-block="hm708" key={p} className={c.body}>{p}</P>)}
          </div>
        </div>
        <div data-block="hm709" className={c.fan}>
          {cols.map(([k, col, tilt]) => (
            <div data-block="hm710" key={k} className={cn(c.card, tilt)}>
              <p data-block="hm711" className={c.tag}>{col.tag}</p>
              <p data-block="hm712" className={c.name}>{col.name}</p>
              <ul data-block="hm713">
                {col.items.map(([sign, point, line]) => {
                  const Mark = sign === "+" ? Plus : sign === "-" ? Minus : Equal
                  return (
                    <li data-block="hm714" key={point}>
                      <span data-block="hm715" role="img" aria-label={sign === "-" ? "−" : sign} className={c.mark} data-sign={sign}><Mark aria-hidden /></span>
                      <span data-block="hm716" className={c.point}><b data-block="hm717">{point}</b><span data-block="hm718">{line}</span></span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <p data-block="hm719" className={c.source}>{C.source}</p>
        <p data-block="hm720" className={c.note}>{C.note}</p>
      </div>
    </section>
  )
}

export function Questions({ w }: { w: HomeWords }) {
  return (
    <section data-block="hm800" id="faq" className={cn(s.sec, s.bgNight)}>
      <div data-block="hm801" className={cn(s.inner, s.narrow, s.faqBox)}>
        <Faq itemKey="home-faq" title={<Whole text={w.faq.label} />} sub={<GoldLine text={w.faq.sub} />} items={w.faq.items.map(([q, a]) => ({ q, a }))} />
      </div>
    </section>
  )
}

export function Final({ lang, w }: { lang: string; w: HomeWords }) {
  return (
    <section data-block="hm900" id="get" className={cn(s.sec, s.bgHero, s.final)}>
      <div data-block="hm901" className={cn(s.inner, s.narrow, s.center)}>
        <H2 data-block="hm902" className={s.finalH}><Whole text={w.final.title} /></H2>
        <GoldLine text={w.final.sub} />
        <div data-block="hm903" className={cn(s.btns, s.btnsCenter)}>
          <GetFractera label={w.final.get} words={installWords(lang)} ui={appDialogUi(lang)} />
        </div>
      </div>
    </section>
  )
}
