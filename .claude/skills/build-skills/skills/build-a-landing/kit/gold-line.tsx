// @local — the human line under a heading of the home (Roma, Telegram 1322, 1326): the heading carries the search phrase, this line says the
// same to a person, in the gold of the first screen's lead and a size smaller. A section without its line draws nothing.
import { P } from "@/components/ui/typography"
import s from "./landing.module.css"

export function GoldLine({ text }: { text?: string }) {
  return text ? <P data-block="md2en" className={s.goldLine}>{text}</P> : null
}
