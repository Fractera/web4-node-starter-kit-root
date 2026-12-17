import "server-only"
import type { ShellGroup } from "@/components/shell/shell-types"

// ROOT'S OWN HEADER AND FOOTER LINKS — the one place (root step 1-27; Roma, Telegram 913 and 915, 2026-12-17).
// One header and one footer on the three sites fractera.ai, projects.fractera.ai and design.fractera.ai, the model being
// projects.fractera.ai: the header carries three links Start / Projects / Design, the footer Home / Projects / Design and then
// the legal pages, with the labels projects.fractera.ai draws (en and ru measured live; the other languages translated here).
// Step 1-1's Blog and Starters groups left the header with this step; their pages stay at their addresses.

const SITES = [
  { slug: "start", url: "https://fractera.ai" },
  { slug: "projects", url: "https://projects.fractera.ai" },
  { slug: "design", url: "https://design.fractera.ai" },
] as const

type Words = {
  start: string; home: string; projects: string; design: string
  privacy: string; terms: string; cookies: string; accessibility: string
}

const WORDS: Record<string, Words> = {
  en: { start: "Start", home: "Home", projects: "Projects", design: "Design", privacy: "Privacy", terms: "Terms", cookies: "Cookies", accessibility: "Accessibility" },
  ru: { start: "Старт", home: "Начало", projects: "Проекты", design: "Дизайн", privacy: "Конфиденциальность", terms: "Условия", cookies: "Cookies", accessibility: "Доступность" },
  de: { start: "Start", home: "Startseite", projects: "Projekte", design: "Design", privacy: "Datenschutz", terms: "Bedingungen", cookies: "Cookies", accessibility: "Barrierefreiheit" },
  es: { start: "Inicio", home: "Portada", projects: "Proyectos", design: "Diseño", privacy: "Privacidad", terms: "Términos", cookies: "Cookies", accessibility: "Accesibilidad" },
  fr: { start: "Départ", home: "Accueil", projects: "Projets", design: "Design", privacy: "Confidentialité", terms: "Conditions", cookies: "Cookies", accessibility: "Accessibilité" },
  it: { start: "Inizio", home: "Home", projects: "Progetti", design: "Design", privacy: "Privacy", terms: "Termini", cookies: "Cookie", accessibility: "Accessibilità" },
  pt: { start: "Início", home: "Página inicial", projects: "Projetos", design: "Design", privacy: "Privacidade", terms: "Termos", cookies: "Cookies", accessibility: "Acessibilidade" },
  tr: { start: "Başla", home: "Ana sayfa", projects: "Projeler", design: "Tasarım", privacy: "Gizlilik", terms: "Koşullar", cookies: "Çerezler", accessibility: "Erişilebilirlik" },
  zh: { start: "开始", home: "首页", projects: "项目", design: "设计", privacy: "隐私", terms: "条款", cookies: "Cookie", accessibility: "无障碍" },
}

/** The font of the header and the footer on the three sites: projects.fractera.ai computes the system sans stack for them
 *  (measured live by the core after 6a0a700, which drew Geist); root's own body font (DESIGN-CONFIG, JetBrains Mono) stays
 *  for its pages. */
export const CHROME_FONT =
  "[font-family:ui-sans-serif,system-ui,sans-serif,'Apple_Color_Emoji','Segoe_UI_Emoji','Segoe_UI_Symbol','Noto_Color_Emoji']"

const words = (lang: string) => WORDS[lang] ?? WORDS.en

const link = (slug: string, label: string, href: string, order: number): ShellGroup =>
  ({ slug, label, href, order, childrenAsDropdown: false, roles: "public", children: [] })

/** The header: Start, Projects, Design — each the site of the page's language. */
export async function ownHeaderGroups(lang: string): Promise<ShellGroup[]> {
  const w = words(lang)
  const label = { start: w.start, projects: w.projects, design: w.design }
  return SITES.map((s, i) => link(s.slug, label[s.slug], `${s.url}/${lang}`, i + 1))
}

/** The footer: Home, Projects, Design, then the legal pages of this site. */
export function ownFooterGroups(lang: string): ShellGroup[] {
  const w = words(lang)
  const label = { start: w.home, projects: w.projects, design: w.design }
  const sites = SITES.map((s, i) => link(s.slug === "start" ? "home" : s.slug, label[s.slug], `${s.url}/${lang}`, i + 1))
  const legal = (["privacy", "terms", "cookies", "accessibility"] as const).map((id, i) => link(id, w[id], `/${lang}/${id}`, 10 + i))
  return [...sites, ...legal]
}
