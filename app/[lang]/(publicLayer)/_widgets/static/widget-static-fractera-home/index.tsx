// @local — the home of fractera.ai (Roma, Telegram 1078, 2026-12-20): his nine sections in his order, in the look of the new pages
// (Design, Projects, Geochron). The page is bare (`_data/meta.json`): this widget draws the whole screen between the header and the
// footer. Its words are `_data/<lang>.json` → `home`; its machine copy is `./markdown.ts`.
import "@fontsource-variable/geologica/wght.css"
import { cn } from "@/lib/utils"
import { Hero } from "./hero"
import { Benefits, Does, Rhythm } from "./sections-a"
import { Compare, Final, Questions, Steps, Yours } from "./sections-b"
import { homeWords } from "./words"
import s from "./home.module.css"

export function FracteraHome({ lang }: { lang: string }) {
  const w = homeWords(lang)
  return (
    <div data-block="hm001" className={cn("dark", s.page)}>
      <Hero lang={lang} w={w} />
      <Benefits w={w} />
      <Rhythm w={w} />
      <Does w={w} />
      <Steps w={w} />
      <Yours w={w} />
      <Compare w={w} />
      <Questions w={w} />
      <Final lang={lang} w={w} />
    </div>
  )
}
