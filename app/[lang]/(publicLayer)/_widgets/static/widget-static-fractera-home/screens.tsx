// @local — the parts every step screen of the home is made of, Projects' own as they are (Fractera/fractera-projects d64508e,
// screen-parts.tsx: Copy and Recipe; index.tsx: SceneStage), so «What a matter is made of» stands here as it stands there (Roma, Telegram
// 1106: «целиком как есть без изменений») and the new screens follow the same pattern.
import "@fontsource-variable/shantell-sans/wght.css"
import type { ReactNode } from "react"
import { H2, H3, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { Back, type BackName } from "./back"
import { GoldLine } from "./gold-line"
import { Whole } from "./whole"
import type { HomeWords, StepWords } from "./words"
import s from "./screens.module.css"

/** Kicker, promise, «how it works», «what you gain», the recipe card — the same pieces on every screen. */
export function Copy({ labels, step, icon, more }: { labels: HomeWords["screens"]; step: StepWords; icon: ReactNode; more?: ReactNode }) {
  return (
    <div data-block="fp120" className={s.copy}>
      <p data-block="fp121" className={s.kicker}><span data-block="fp122" aria-hidden className={s.tile}>{icon}</span>{step.kicker}</p>
      <H2 data-block="fp123" className={cn("font-sans", s.h3)}><Whole text={step.title} /></H2>
      <GoldLine text={step.sub} />
      <Telling labels={labels} step={step} />
      {more}
    </div>
  )
}

/** «How it works», «what you gain» and the recipe card: what stands under every heading, on the screen «Architecture» too. */
export function Telling({ labels, step }: { labels: HomeWords["screens"]; step: Pick<StepWords, "how" | "gain" | "recipe"> }) {
  return (
    <>
      <H3 data-block="fp124" className={s.h4}>{labels.how}</H3>
      <P data-block="fp125" className={s.body}>{step.how}</P>
      <H3 data-block="fp126" className={s.h4}>{labels.gain}</H3>
      <P data-block="fp127" className={s.body}>{step.gain}</P>
      <Recipe label={labels.example} text={step.recipe} />
    </>
  )
}

export function Recipe({ label, text }: { label: string; text: string }) {
  return (
    <div data-block="fp130" className={s.recipe}>
      <p data-block="fp131" className={s.recipeLabel}>{label}</p>
      <p data-block="fp132" className={s.recipeText}>{text}</p>
    </div>
  )
}

/** A scene (or the picture standing in for it) alone at the width of its column, with one small caption under it. `fills` — it takes the width of the column by itself. */
export function SceneStage({ caption, fills = false, children }: { caption?: string; fills?: boolean; children: ReactNode }) {
  return (
    <div data-block="fp540" className={s.sceneStage}>
      <div data-block="fp541" className={cn(s.sceneRoom, !fills && s.grows)}>{children}</div>
      {caption ? <p data-block="fp542" className={s.cap}>{caption}</p> : null}
    </div>
  )
}

/** An empty square that holds the place of a picture which is still being drawn. */
export function EmptyPlace({ label }: { label: string }) {
  return <div data-block="fp543" role="img" aria-label={label} className={s.empty} />
}

/** `addr` — the highlight addresses of the section and of its grid (`data-block`). */
type Screen = { id: string; addr: [section: string, inner: string]; band: string; side: "l" | "r"; back?: BackName; children: ReactNode }

/** One step screen: a band of the home, Projects' grid inside, the picture on the left («l») or on the right («r»), `back` — the drawing behind it. */
export function StepScreen({ id, addr, band, side, back, children }: Screen) {
  return (
    <section data-block={addr[0]} id={id} className={cn(band, s.screen, side === "l" ? s.sl : s.sr)}>
      {back ? <Back name={back} /> : null}
      <div data-block={addr[1]} className={s.inner}>{children}</div>
    </section>
  )
}
