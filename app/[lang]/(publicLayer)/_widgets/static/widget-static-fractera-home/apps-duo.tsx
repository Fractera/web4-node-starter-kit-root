// @local — the picture of the screen «Two apps», moved whole from projects.fractera.ai (Roma, Telegram 1228: «забери его и как есть
// полностью поставь в главной сайт после раздела преимущества»; Fractera/fractera-projects d64508e, index.tsx screen 2 «hub»): two tilted
// phones with a small overlap, a drawing callout over each, the caption under them. The left screen is Projects' own picture of the node
// panel; the right one is the Personal HQ's «Projects» screen photographed from that page (Projects draws it with the Mini App's own
// components, which this element does not have), Russian for ru and English for every other language. Static; blur first.
import { pictureAlt } from "@/lib/picture-alt"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { AppsCallout } from "./apps-callout.client"
import { RealPhone } from "./real-phone"
import type { HomeWords } from "./words"
import core from "./apps-core.webp"
import hqEn from "./apps-hq-en.webp"
import hqRu from "./apps-hq-ru.webp"
import a from "./apps-duo.module.css"

export function AppsDuo({ lang, w }: { lang: string; w: HomeWords["apps"] }) {
  return (
    <div data-block="ha500" className={a.duoBox}>
      <div data-block="ha501" className={a.duo}>
        <RealPhone side="l" glass="#000" className={cn(a.stage, a.left)}>
          <Image src={core} alt={pictureAlt(w.title)} placeholder="blur" sizes="(max-width: 44rem) 184px, (max-width: 68rem) 232px, 304px" className={a.shot} />
        </RealPhone>
        <RealPhone side="r" glass="#efeff4" className={cn(a.stage, a.right)}>
          <Image src={lang === "ru" ? hqRu : hqEn} alt={pictureAlt(w.title, w.hq)} placeholder="blur" sizes="(max-width: 44rem) 184px, (max-width: 68rem) 232px, 304px" className={a.full} />
        </RealPhone>
        <AppsCallout text={w.pult} side="l" delay={0.3} className={a.calloutL} />
        <AppsCallout text={w.hq} side="r" delay={1.5} className={a.calloutR} />
      </div>
      <p data-block="ha502" className={a.duoCap}>{w.caption}</p>
    </div>
  )
}
