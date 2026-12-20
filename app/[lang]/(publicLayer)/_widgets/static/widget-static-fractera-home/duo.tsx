// @local — the picture slot of every home section that has one (Roma, Telegram 1078: «эти два телефончика поставь для каждого раздела … в
// будущем вместо них мы нарисуем что угодно»): the two phones of Geochron's section «Сегодня · План и Дела» (Fractera/fractera-geochron
// 3d7d24c, today.tsx), drawn the same way — Geochron's iPhone (`real-phone.tsx`), its screenshots «План» and «Дела», its golden callouts.
// A finished picture without JavaScript; a section swaps it for its own picture by replacing this one element.
import { StaticImage } from "@/components/media/static-image.server"
import { cn } from "@/lib/utils"
import type { HomeWords } from "./words"
import { RealPhone } from "./real-phone"
import s from "./duo.module.css"

/** Geochron's callout (its architect's 2566): a gold dot on the bezel → a line rising at an angle → the turn → the shelf → the words. */
function Callout({ side, words, n }: { side: "l" | "r"; words: readonly [string, string]; n: 1 | 2 }) {
  const l = side === "l"
  const w = l ? 216 : 184
  return (
    <div data-block="hm110" aria-hidden className={cn(s.call, l ? s.cl : s.cr, n === 1 ? s.c1 : s.c2)}>
      <svg viewBox={`0 0 ${w} 116`} preserveAspectRatio="none" className={s.callSvg}>
        <polyline points={l ? "216,116 149,0" : "0,116 67,0"} vectorEffect="non-scaling-stroke" />
        <polyline points={l ? "149,0 0,0" : "67,0 184,0"} vectorEffect="non-scaling-stroke" />
      </svg>
      <i className={s.dot} />
      <p data-block="hm111" className={s.txt}><b>{words[0]}</b><small>{words[1]}</small></p>
    </div>
  )
}

type Props = { words: HomeWords["duo"]; size?: "hero" | "section"; priority?: boolean; className?: string }

export function Duo({ words, size = "section", priority = false, className }: Props) {
  const sizes = size === "hero" ? "(max-width: 1088px) 232px, 304px" : "(max-width: 1088px) 200px, 248px"
  return (
    <div data-block="hm120" className={cn(s.duoBox, size === "hero" ? s.hero : s.section, className)}>
      <div data-block="hm121" className={s.duo}>
        <RealPhone side="l" glass="#efeff4" className={cn(s.stage, s.stageL)}>
          <StaticImage src={words.planSrc} alt={words.altPlan} sizes={sizes} className={s.shot} priority={priority} />
        </RealPhone>
        <RealPhone side="r" glass="#2b1660" className={cn(s.stage, s.stageR)}>
          <StaticImage src={words.deedsSrc} alt={words.altDeeds} sizes={sizes} className={s.shot} priority={priority} />
        </RealPhone>
        <Callout side="l" words={words.plan} n={1} />
        <Callout side="r" words={words.deeds} n={2} />
      </div>
    </div>
  )
}
