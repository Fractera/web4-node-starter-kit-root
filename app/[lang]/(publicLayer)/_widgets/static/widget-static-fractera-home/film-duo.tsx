// @local — the first screen's two phones (Roma, Telegram 1086, 1090, 1094): Geochron's iPhone (`real-phone.tsx`) twice — the bot's chat
// on the left, the Mini App's «Дела» on the right — with the golden callouts «Telegram бот» and «Telegram Mini App». Pure: the server
// gives it the still screens (hero-phones.tsx), the film (hero-live.client.tsx) the living ones; `mode` tells the callouts to draw in.
import type { ReactNode, Ref } from "react"
import { cn } from "@/lib/utils"
import { Callout } from "./callout"
import { RealPhone } from "./real-phone"
import type { HomeWords } from "./words"
import s from "./duo.module.css"

type Props = {
  words: HomeWords["film"]
  mode: "still" | "live"
  /** the left screen: Telegram's chat, drawn at 316 px and scaled to the glass */
  chat: ReactNode
  /** the right screen: the Mini App's board, drawn at 390 px and scaled to the glass */
  board: ReactNode
  className?: string
  boxRef?: Ref<HTMLDivElement>
}

export function FilmDuo({ words, mode, chat, board, className, boxRef }: Props) {
  const label = `${words.bot[0]} — ${words.bot[1]}. ${words.deeds[0]} — ${words.deeds[1]}.`
  return (
    <div data-block="hm180" ref={boxRef} data-film={mode} className={cn(s.duoBox, s.film, className)}>
      <div data-block="hm181" role="img" aria-label={label} className={s.duo}>
        <RealPhone side="l" glass="#d3e6ae" className={cn(s.stage, s.stageL)}>
          <div data-block="hm182" aria-hidden className={s.chat}>{chat}</div>
        </RealPhone>
        <RealPhone side="r" glass="#2b1660" className={cn(s.stage, s.stageR)}>{board}</RealPhone>
        <Callout side="l" words={words.bot} n={1} />
        <Callout side="r" words={words.deeds} n={2} />
      </div>
    </div>
  )
}
