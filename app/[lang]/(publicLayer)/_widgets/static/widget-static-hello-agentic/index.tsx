// @local — the home's first screen, ported from the custom template (915-7) to the Fractera site (root step 1-2); shadcn primitives
import "@fontsource-variable/nunito/wght.css"
import { Badge } from "@/components/ui/badge"
import { H1, HeroMark } from "@/components/ui/typography"
import { Genie } from "./genie"
import { Phone } from "./phone.client"
import { HelloCta } from "./hello-cta"
import { HelloAboutText, HelloReadMore } from "./hello-about"
import { helloWords } from "./words"
import { aboutHeads, aboutOwnsH1 } from "./heads"
import s from "./hello.module.css"

// The first screen of every element born from the custom template (core step 915-7; Roma, Telegram 3862: «на старте у любого шаблона в
// центре экрана круглыми буквами … hello agentic world … и внизу чеклист … Войдите в подписку Claude Code чтобы начать»). It stands
// until the element's own home is designed (the page keeps `awaitingDesign`: out of search). Look — top-design: rounded Nunito as the
// one dramatic voice, the rings of dots are the «dozens of directors, a thousand people each» around the person in the centre.
const RINGS = [
  { r: 470, dash: "0 18", width: 3, cls: s.ringSlow },
  { r: 360, dash: "0 54", width: 7, cls: s.ringMid },
  { r: 250, dash: "0 12", width: 4, cls: s.ringFast },
]

/** The wordmark with its one accented word (`hello.accent` of the page data), the rest in the foreground colour. */
function Wordmark({ text, accent }: { text: string; accent: string }) {
  const at = accent ? text.indexOf(accent) : -1
  if (at < 0) return <>{text}</>
  return <>{text.slice(0, at)}<span data-block="hla14" className={s.accent}>{accent}</span>{text.slice(at + accent.length)}</>
}

export function HelloAgentic({ lang }: { lang: string }) {
  const w = helloWords(lang)
  return (
    <section data-block="hla01" className={`dark ${s.stage} flex min-h-[calc(100svh-4rem)] w-full flex-col items-center justify-center px-6 py-16`}>
      <div data-block="hla02" aria-hidden className={s.glow} />
      <svg data-block="hla03" aria-hidden viewBox="0 0 1000 1000" className={s.orbits}>
        {RINGS.map((ring) => (
          <circle key={ring.r} cx="500" cy="500" r={ring.r} fill="none" stroke="currentColor" strokeWidth={ring.width} strokeLinecap="round" strokeDasharray={ring.dash} className={`${s.ring} ${ring.cls}`} />
        ))}
      </svg>

      <div data-block="hla13" data-app-column className="relative flex w-full flex-col items-center">
        {/* Roma, Telegram 80 (2026-12-09): «бейдж над заголовком … Open Source … с красивым свечением» — the same words in every language */}
        <Badge data-block="hla41" variant="outline" className={`${s.badge} ${s.rise} mb-8`}>Open Source</Badge>
        {/* Roma 80: «каждая первая буква слова будет заглавная» — the words come title-cased from the page data, no case transform */}
        {/* Roma, Telegram 188: where the text below carries its own h1 (`heads.ts`), the wordmark keeps its look and is no heading */}
        {/* Roma, Telegram 205: a bare «#» in the text gives the h1 back to the wordmark (its words from `hello.wordmark`) */}
        {aboutOwnsH1(w.about) ? (
          <HeroMark data-block="hla68" className={`${s.wordmark} ${s.rise} max-w-5xl text-center`}><Wordmark text={w.wordmark} accent={w.accent} /></HeroMark>
        ) : (
          <H1 data-block="hla04" scale="hero" className={`${s.wordmark} ${s.rise} ${aboutHeads(w.about) ? s.wordmarkBand : ""} max-w-5xl text-center`}><Wordmark text={w.wordmark} accent={w.accent} /></H1>
        )}

        {/* Roma, Telegram 31, 33 (2026-12-10): the typed lead, its switch and the four checked points gave way to one static text */}
        <div data-block="hla19" className={`${s.rise} ${s.d1} mt-10 flex w-full justify-center`}>
          <HelloAboutText about={w.about} />
        </div>

        <div data-block="hla10" className={`${s.rise} ${s.d3} mt-14 flex flex-col items-center gap-3`}>
          <HelloCta lang={lang} words={w.cta} />
        </div>

        {/* «Читать больше» under the install row (its text ends «Установка — ниже»): the former texts as H2 with descriptions */}
        <div data-block="hla67" className={`${s.rise} ${s.d3} mt-10 flex w-full justify-center`}>
          <HelloReadMore more={w.more} titles={[...w.typewriter.simple, ...w.typewriter.phrases]} />
        </div>
      </div>
      {/* 915-11 (Roma 4343): the genie and the phone hang on the middle of the first screen, not on the column's bottom */}
      <Genie />
      <Phone words={w.phone} />
    </section>
  )
}
