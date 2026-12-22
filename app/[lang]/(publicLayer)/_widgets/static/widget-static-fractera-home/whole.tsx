// @local — a heading of the home whose key phrase never breaks between two lines («KI-Agent», «AI agent», «agente de IA»), nor «in Telegram» and «Claude Duet»: the words stay
// plain text for a search engine and a reader, only the wrap is held (Roma, Telegram 1322: the key stands out in every heading).
import { Fragment } from "react"

const KEY = /((?:ИИ|KI)-\p{L}+|AI agents?|agentes? de IA|agent[ei] IA|agents? IA|AI 智能体|yapay zekâ ajan\p{L}*|(?<!\p{L})(?:в|in|en|su|dans|no) Telegram(?![-\p{L}])|Claude Duet)/giu

export function Whole({ text }: { text: string }) {
  return text.split(KEY).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : <Fragment key={i}>{part}</Fragment>))
}
