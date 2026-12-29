// @local — the parts of a way at length: its steps with the pictures Roma drew and the window for a video (2235), its links, and «what you need, what you see in the end, where the limit is». They stood on
// «Launch» itself until 2596; since then each way has a page of its own (way-page.tsx).
import { ArrowUpRight, CircleAlert, Eye, ListChecks, type LucideIcon } from "lucide-react"
import { appDialogUi } from "@/components/dialog/app-dialog.i18n"
import { StaticImage } from "@/components/media/static-image.server"
import { H3 } from "@/components/ui/typography"
import { pictureAlt } from "@/lib/picture-alt"
import { cn } from "@/lib/utils"
import a from "../widget-static-architecture/architecture.module.css"
import { TelegramHelp } from "./telegram-help"
import { StepWindow } from "./step-window.client"
import pictures from "./pictures.json"
import type { PageId } from "./ways"
import { launchWords, type LaunchWords } from "./words"
import s from "./launch.module.css"

/** The pictures of the steps in their order, by the name of the file (Roma drew them himself, 2246-2326); an empty name is a place that waits for its picture. */
const SHOTS: Partial<Record<PageId, string[]>> = { computer: ["claude", "fork", "link", "bot", "start"], server: ["rent", "password", "install"], domain: ["name", "records", "certificates"], hq: ["pay", "bot", "first"], person: ["voice", "phone", "agent"], together: ["hour", "screen", "first"], team: ["request", "plan", "hour", "talk"] }
const WITH_TELEGRAM: Partial<Record<PageId, number[]>> = { computer: [3, 4], hq: [1] }

export function Shot({ heading, what, big, shot, sizes }: { heading: string; what?: string; big?: boolean; shot: string; sizes?: string }) {
  const alt = pictureAlt(heading, what)
  if (!shot) return <div data-block="lc232b" role="img" aria-label={alt} className={cn(s.shot, s.empty, big && s.big)} />
  return <div data-block="lc170" data-shot={shot} className={cn(s.shot, big && s.big)}><StaticImage src={(pictures as Record<string, string>)[shot]} alt={alt} sizes={sizes ?? (big ? "(max-width: 68rem) 92vw, 60rem" : "(max-width: 44rem) 92vw, 17rem")} /></div>
}

/** The addresses of a step: a partner's link is marked for search engines as paid, its words say so to people. */
function Links({ items, inside }: { items: string[][]; inside?: boolean }) {
  if (!items.length) return null
  return <ul data-block="lc142" className={cn(s.links, inside && s.inside)}>{items.map(([name, href]) => <li data-block="lc143" key={href}><a data-block="lc144" href={href} target="_blank" rel={href.includes("anrdoezrs") ? "sponsored noopener noreferrer" : "noopener noreferrer"}>{name}<ArrowUpRight aria-hidden /></a></li>)}</ul>
}

/** Under every step a button «Video guide» that opens a window in the middle of the screen, with a control for the full width (Roma, 2235); a picture stands there until the video comes. */
export function Steps({ id, lang, steps }: { id: PageId; lang: string; steps: string[][] }) {
  const w = launchWords(lang), g = w.guide, ui = appDialogUi(lang), links = (w.links as Record<string, string[][][]>)[id] ?? [], shots = SHOTS[id] ?? []
  return (
    <ol data-block="lc030" id="steps" className={s.steps}>
      {steps.map(([name, text], i) => (
        <li data-block="lc031" key={name}>
          <Shot heading={name} shot={shots[i] ?? ""} />
          <div data-block="lc032">
            <H3 data-block="lc033" className={s.stepName}><span data-block="lc034" aria-hidden>{i + 1}</span>{name}</H3><p data-block="lc035">{text}</p>
            <Links items={links[i] ?? []} />
            <div data-block="lc145" className={s.actions}>
              {shots[i] ? (
                <StepWindow button={g.button} label={`${g.button}: ${name}`} title={`${g.step} ${i + 1}. ${name}`} description={text} ui={ui} wide={g.wide} narrow={g.narrow} picture={<Shot heading={name} big shot={shots[i]} />}>
                  <p data-block="lc146" className={s.guideNote}>{g.note}</p>
                  <Links items={links[i] ?? []} inside />
                </StepWindow>
              ) : null}
              {WITH_TELEGRAM[id]?.includes(i) ? <TelegramHelp lang={lang} /> : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Ends({ L, t }: { L: LaunchWords["labels"]; t: { need?: string; result: string; limit: string } }) {
  const rows: [LucideIcon, string, string | undefined][] = [[ListChecks, L.need, t.need], [Eye, L.result, t.result], [CircleAlert, L.limit, t.limit]]
  return <ul data-block="lc040" className={cn(a.rows, s.ends)}>{rows.map(([Icon, name, text]) => text ? <li data-block="lc041" key={name}><Icon aria-hidden /><div data-block="lc042"><H3 data-block="lc043" className={a.rowName}>{name}</H3><p data-block="lc044">{text}</p></div></li> : null)}</ul>
}
