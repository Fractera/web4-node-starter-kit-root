// @local — a heading of the home whose key phrase never breaks between two lines («AI agent», «AI assistant», «KI-Helfer», «modèle Claude», «zero-token», «Fractera AI»),
// nor «in Telegram»: the words stay plain text for a search engine and a reader, only the wrap is held (Roma, Telegram 1322: the key stands out in every heading).
// Each heading has a phrase of its own since substep 1-40 (Roma 1338); a phrase is held only while it fits the narrowest phone line (19 characters at most today).
import { Fragment } from "react"

const KEY = /((?:ИИ|KI)-\p{L}+|AI (?:agents?|assistants?|helpers?|team)|agentes? de IA|agent[ei] IA|agents? IA|(?:asistente|ayudante|equipo|assistente|ajudante|equipe) de IA|(?:assistente|aiutante|assistant|aide|équipe|team) IA|AI (?:智能体架构|智能体|助理|帮手|团队)|网站和应用的|yapay zekâ ajan\p{L}*|yapay zekâ|(?<!\p{L})(?:в|in|en|su|dans|no) Telegram(?![-\p{L}])|Claude Duet|Fractera AI|Claude[- ]model(?:l|i)?|modell?o (?:de )?Claude|modèle Claude|модель Claude|zero-token|Mini Apps?|self-hosted AI|IA (?:self-hosted|auto-hébergée|auto-hospedada|autoalojada|privada|privée|privata)|(?:cloud|private) AI|multi-agent(?!\p{L})|AI workspace|IA multi-?agent[es]|AI 工作空间|облачный ИИ|мини-приложени\p{L}*|Cloud-KI)/giu

export function Whole({ text }: { text: string }) {
  return text.split(KEY).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : <Fragment key={i}>{part}</Fragment>))
}
