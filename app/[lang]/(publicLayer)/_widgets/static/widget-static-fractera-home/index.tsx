// @local — the home of fractera.ai (Roma, Telegram 1078, 2026-12-20): his sections in his order, in the look of the new pages
// (Design, Projects, Geochron); since 1106–1110 the hero is followed by his screens 2–6 (sections-c.tsx), then the sections built before. The page is bare (`_data/meta.json`): this widget draws the whole screen between the header and the
// footer. Its words are `_data/<lang>.json` → `home`; its machine copy is `./markdown.ts`.
import "@fontsource-variable/geologica/wght.css"
import { DailyBanner } from "@/app/[lang]/_components/daily-banner/daily-banner.client"
import { dailyUi } from "@/app/[lang]/_components/daily-banner/daily-banner.i18n"
import { cn } from "@/lib/utils"
import { Architecture } from "./architecture/first-screen"
import { Ask } from "./ask/ask-section"
import { DayPlan } from "./day/scene"
import { Hero } from "./hero"
import { Benefits, Does, Rhythm } from "./sections-a"
import { HomeOrServer } from "./home-or-server"
import { Compare, Final, Questions, Steps } from "./sections-b"
import { Apps, Browser, Content, Mail, Market, Matter, Network, Posts, Proactive, Rivals, Site, Talk } from "./sections-c"
import { Team } from "./team"
import { Wake } from "./late/wake.client"
import { homeWords } from "./words"
import l from "./late/late.module.css"
import s from "./home.module.css"

export function FracteraHome({ lang }: { lang: string }) {
  const w = homeWords(lang)
  return (
    <div data-block="hm001" className={cn("dark", s.page, l.rest)}>
      <Wake of="[data-block=hm001]" />
      <Hero lang={lang} w={w} />
      <Matter lang={lang} w={w} />
      <Site lang={lang} w={w} />
      <Content w={w} />
      <Posts lang={lang} w={w} />
      <Rivals lang={lang} w={w} />
      <Proactive lang={lang} w={w} />
      <Browser lang={lang} w={w} />
      <Mail lang={lang} w={w} />
      <DayPlan lang={lang} w={w} />
      <Market lang={lang} w={w} />
      <Network lang={lang} w={w} />
      <Architecture lang={lang} w={w} />
      <Team lang={lang} w={w} />
      <Talk lang={lang} w={w} />
      <Benefits w={w} />
      <HomeOrServer lang={lang} w={w} />
      <Apps lang={lang} w={w} />
      <Rhythm w={w} />
      <Does lang={lang} w={w} />
      <Steps w={w} />
      <Compare lang={lang} w={w} />
      <Questions w={w} />
      <Ask w={w} />
      <Final lang={lang} w={w} />
      <DailyBanner lang={lang} strings={dailyUi(lang)} after="proactive" before="marketplace" />
    </div>
  )
}
