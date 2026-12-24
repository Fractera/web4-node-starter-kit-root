// @local — the picture slot of every home section that has one (Roma, Telegram 1078: «эти два телефончика поставь для каждого раздела … в
// будущем вместо них мы нарисуем что угодно»): the two phones of Geochron's section «Сегодня · План и Дела» (Fractera/fractera-geochron
// 3d7d24c, today.tsx), drawn the same way — Geochron's iPhone (`real-phone.tsx`), its screenshots «План» и «Дела», its golden callouts
// (`callout.tsx`). A finished picture without JavaScript; a section swaps it for its own picture by replacing this one element.
import { pictureAlt } from "@/lib/picture-alt"
import { StaticImage } from "@/components/media/static-image.server"
import { cn } from "@/lib/utils"
import type { HomeWords } from "./words"
import { Callout } from "./callout"
import { RealPhone } from "./real-phone"
import s from "./duo.module.css"

type Props = { words: HomeWords["duo"]; /** the heading of the section: the pictures are called by it */ heading: string; size?: "hero" | "section"; priority?: boolean; className?: string }

export function Duo({ words, heading, size = "section", priority = false, className }: Props) {
  const sizes = size === "hero" ? "(max-width: 1088px) 232px, 304px" : "(max-width: 1088px) 200px, 248px"
  return (
    <div data-block="hm120" className={cn(s.duoBox, size === "hero" ? s.hero : s.section, className)}>
      <div data-block="hm121" className={s.duo}>
        <RealPhone side="l" glass="#efeff4" className={cn(s.stage, s.stageL)}>
          <StaticImage src={words.planSrc} alt={pictureAlt(heading)} sizes={sizes} className={s.shot} priority={priority} />
        </RealPhone>
        <RealPhone side="r" glass="#2b1660" className={cn(s.stage, s.stageR)}>
          <StaticImage src={words.deedsSrc} alt={pictureAlt(heading, words.deeds[0])} sizes={sizes} className={s.shot} priority={priority} />
        </RealPhone>
        <Callout side="l" words={words.plan} n={1} />
        <Callout side="r" words={words.deeds} n={2} />
      </div>
    </div>
  )
}
