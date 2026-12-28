// @local — the partner programme in short: on «Launch» and at the foot of the three ways it pays for (Roma to the core, 2607, 2627). Drawn only where its page is written.
import Link from "next/link"
import { ArrowRight, Handshake } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { H2, P } from "@/components/ui/typography"
import { PARTNERS_LANGS, partnersHref } from "@/lib/menu/own-pages"
import { cn } from "@/lib/utils"
import home from "../widget-static-fractera-home/home.module.css"
import h from "../widget-static-launch/hub.module.css"
import s from "./partners.module.css"
import { partnerWords } from "./words"

export function PartnerSection({ lang, of }: { lang: string; of?: "hq" | "together" | "team" }) {
  if (!PARTNERS_LANGS.includes(lang)) return null
  const w = partnerWords(lang).short
  return (
    <section data-block="pn080" id="partners" className={cn(home.sec, h.fall)}>
      <div data-block="pn081" className={cn(home.inner, s.sheet)}>
        <div data-block="pn082">
          <p data-block="pn083" className={s.kick}><Handshake aria-hidden />{w.kicker}</p>
          <H2 data-block="pn084" className={cn("font-sans", s.sheetTitle)}>{of === "together" || of === "team" ? w.bigTitle : w.title}</H2>
          <P data-block="pn085" className={s.sheetText}>{of ? w[of] : w.text}</P>
        </div>
        <Link data-block="pn086" href={partnersHref(lang)} className={cn(buttonVariants({ variant: "bare", size: "bare" }), home.btn, home.btnP)}>{w.link}<ArrowRight aria-hidden /></Link>
      </div>
    </section>
  )
}
