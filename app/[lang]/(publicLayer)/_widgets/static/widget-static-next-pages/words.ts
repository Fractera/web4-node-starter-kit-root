// @local — the words of the links to Projects, Geochron and Design: one line per page where the home tells of the same thing (nine languages), and the cards at the
// foot of the three pages (English and Russian here, the seven other languages in next-i18n.json). A link says what stands behind it, in the words people search for: one page — one phrase.
import type { OwnPage } from "@/lib/menu/own-pages"
import { over } from "@/lib/i18n/over"
import TR from "./next-i18n.json"

type Links = Record<OwnPage | "duet", string>

const LINKS: Record<string, Links> = {
  en: { projects: "How the agent runs your projects", geochron: "AI day planner that counts the travel time", design: "Design skills for Claude Code", duet: "Claude Duet alternative in detail" },
  ru: { projects: "Как агент ведёт ваши проекты", geochron: "ИИ-планировщик дня, который считает дорогу", design: "Навыки дизайна для Claude Code", duet: "Альтернатива Claude Duet подробно" },
  de: { projects: "So führt der Agent deine Projekte", geochron: "KI-Tagesplaner, der die Wege mitrechnet", design: "Design-Skills für Claude Code", duet: "Die Alternative zu Claude Duet im Detail" },
  es: { projects: "Cómo el agente lleva tus proyectos", geochron: "Planificador diario con IA que cuenta los trayectos", design: "Skills de diseño para Claude Code", duet: "La alternativa a Claude Duet en detalle" },
  fr: { projects: "Comment l’agent mène vos projets", geochron: "Un planificateur de journée IA qui compte les trajets", design: "Des skills de design pour Claude Code", duet: "L’alternative à Claude Duet en détail" },
  it: { projects: "Come l’agente porta avanti i tuoi progetti", geochron: "Pianificatore della giornata IA che conta gli spostamenti", design: "Skill di design per Claude Code", duet: "L’alternativa a Claude Duet nel dettaglio" },
  pt: { projects: "Como o agente conduz os seus projetos", geochron: "Planejador do dia com IA que conta os trajetos", design: "Skills de design para o Claude Code", duet: "A alternativa ao Claude Duet em detalhe" },
  tr: { projects: "Ajan projelerinizi nasıl yürütür", geochron: "Yol süresini hesaplayan yapay zekâ günlük planlayıcı", design: "Claude Code için tasarım becerileri", duet: "Claude Duet alternatifi, ayrıntılı" },
  zh: { projects: "智能体如何推进你的项目", geochron: "会计算路程的 AI 日程规划", design: "Claude Code 设计技能", duet: "Claude Duet 替代方案详解" },
}

/** The page of the architecture (Roma to the core, 1751, 1785): the line under the home's screen of the same name, and its name in the trail of the site. */
const ARCHITECTURE: Record<string, { link: string; name: string }> = {
  en: { link: "Self-hosted AI agent architecture, part by part", name: "Architecture" },
  ru: { link: "Архитектура ИИ-агентов по частям", name: "Архитектура" },
  de: { link: "Die Architektur der KI-Agenten, Teil für Teil", name: "Architektur" },
  es: { link: "La arquitectura de los agentes de IA, parte por parte", name: "Arquitectura" },
  fr: { link: "L’architecture des agents IA, partie par partie", name: "Architecture" },
  it: { link: "L’architettura degli agenti IA, parte per parte", name: "Architettura" },
  pt: { link: "A arquitetura dos agentes de IA, parte por parte", name: "Arquitetura" },
  tr: { link: "Yapay zekâ ajanlarının mimarisi, parça parça", name: "Mimari" },
  zh: { link: "逐层了解 AI 智能体架构", name: "架构" },
}
export const architectureWords = (lang: string) => ARCHITECTURE[lang] ?? ARCHITECTURE.en

export const linkWords = (lang: string): Links => LINKS[lang] ?? LINKS.en

type Card = { name: string; title: string; text: string }
type Next = { title: string; sub: string; home: string; cards: Record<OwnPage | "start", Card> }

const NEXT: Record<"en" | "ru", Next> = {
  en: {
    title: "What to see next", sub: "One system, told from four sides.", home: "Fractera",
    cards: {
      start: { name: "Start", title: "A proactive AI agent in Telegram", text: "What Fractera is and how to get it free." },
      projects: { name: "Projects", title: "How the agent runs your projects", text: "One phrase becomes several matters, and each is carried to the end." },
      geochron: { name: "Geochron", title: "AI day planner that counts the travel time", text: "Matters, places and people come together in one plan of the day." },
      design: { name: "Design", title: "Design skills for Claude Code", text: "Look through ready styles and choose one for your own site." },
    },
  },
  ru: {
    title: "Что посмотреть дальше", sub: "Одна система с четырёх сторон.", home: "Fractera",
    cards: {
      start: { name: "Старт", title: "Проактивный ИИ-агент в Telegram", text: "Что такое Fractera и как получить её бесплатно." },
      projects: { name: "Проекты", title: "Как агент ведёт ваши проекты", text: "Одна фраза превращается в несколько дел, и каждое доводится до конца." },
      geochron: { name: "Геохрон", title: "ИИ-планировщик дня, который считает дорогу", text: "Дела, места и люди сходятся в одном плане дня." },
      design: { name: "Дизайн", title: "Навыки дизайна для Claude Code", text: "Полистайте готовые стили и выберите один для своего сайта." },
    },
  },
}

export const nextWords = (lang: string): Next => (lang === "ru" ? NEXT.ru : over(NEXT.en, (TR as Record<string, unknown>)[lang]))
