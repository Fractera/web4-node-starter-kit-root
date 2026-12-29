// @local — the section «Don't take our word for it. Ask Google» of the home (Roma to the core, Telegram 3089, 3091, 3101, 2026-12-29), between the questions and the last call. It promises nothing about the answer.
import { H2 } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { GoldLine } from "../gold-line"
import s from "../home.module.css"
import type { HomeWords } from "../words"
import { AskForm } from "./ask-form.client"
import { AskTitle } from "./ask-title"
import a from "./ask.module.css"

export function Ask({ w }: { w: HomeWords }) {
  return (
    <section data-block="ag001" id="ask" className={cn(s.sec, a.sec)}>
      <div data-block="ag002" className={cn(s.inner, s.center, a.inner)}>
        <H2 data-block="ag003" className={cn(s.h2, a.title)}><AskTitle text={w.ask.title} /></H2>
        <GoldLine text={w.ask.sub} />
        <AskForm w={w.ask} start={w.ask.items[0] ?? ""} />
      </div>
    </section>
  )
}
