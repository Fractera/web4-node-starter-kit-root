import "server-only"
import type { ShellGroup } from "@/components/shell/shell-types"

// ROOT'S OWN HEADER AND FOOTER LINKS — the one place (root step 1-27; Roma, Telegram 913 and 915, 2026-12-17).
// One header and one footer on the sites fractera.ai, projects.fractera.ai, geochron.fractera.ai and design.fractera.ai, the model
// being projects.fractera.ai: the header carries the links Start / Projects / Geochron / Design, the footer Home / Projects /
// Geochron / Design and then the legal pages, with the labels projects.fractera.ai draws (en and ru measured live; the other
// languages translated here). Step 1-1's Blog and Starters groups left the header with 1-27; their pages stay at their addresses.
// 1-28 (Roma, Telegram 988 point 3 and 1076, 2026-12-20): «Геохрон» / «Geochron» stands between Projects and Design.

/** Each site with the languages it answers. A page language the site lacks opens its English page: measured live 2026-12-20,
 *  projects, geochron and design answer /en and /ru only, and fractera.ai/de linked to projects.fractera.ai/de → /en/de, a 404. */
const SITES: ReadonlyArray<{ slug: "start" | "projects" | "geochron" | "design"; url: string; langs: readonly string[] | null }> = [
  { slug: "start", url: "https://fractera.ai", langs: null },
  { slug: "projects", url: "https://projects.fractera.ai", langs: ["en", "ru"] },
  { slug: "geochron", url: "https://geochron.fractera.ai", langs: ["en", "ru"] },
  { slug: "design", url: "https://design.fractera.ai", langs: ["en", "ru"] },
]

const siteHref = (site: (typeof SITES)[number], lang: string) =>
  `${site.url}/${site.langs === null || site.langs.includes(lang) ? lang : "en"}`

type Words = {
  start: string; home: string; projects: string; geochron: string; design: string
  privacy: string; terms: string; cookies: string; accessibility: string
}

const WORDS: Record<string, Words> = {
  en: { start: "Start", home: "Home", projects: "Projects", geochron: "Geochron", design: "Design", privacy: "Privacy", terms: "Terms", cookies: "Cookies", accessibility: "Accessibility" },
  ru: { start: "Старт", home: "Начало", projects: "Проекты", geochron: "Геохрон", design: "Дизайн", privacy: "Конфиденциальность", terms: "Условия", cookies: "Cookies", accessibility: "Доступность" },
  de: { start: "Start", home: "Startseite", projects: "Projekte", geochron: "Geochron", design: "Design", privacy: "Datenschutz", terms: "Bedingungen", cookies: "Cookies", accessibility: "Barrierefreiheit" },
  es: { start: "Inicio", home: "Portada", projects: "Proyectos", geochron: "Geochron", design: "Diseño", privacy: "Privacidad", terms: "Términos", cookies: "Cookies", accessibility: "Accesibilidad" },
  fr: { start: "Départ", home: "Accueil", projects: "Projets", geochron: "Geochron", design: "Design", privacy: "Confidentialité", terms: "Conditions", cookies: "Cookies", accessibility: "Accessibilité" },
  it: { start: "Inizio", home: "Home", projects: "Progetti", geochron: "Geochron", design: "Design", privacy: "Privacy", terms: "Termini", cookies: "Cookie", accessibility: "Accessibilità" },
  pt: { start: "Início", home: "Página inicial", projects: "Projetos", geochron: "Geochron", design: "Design", privacy: "Privacidade", terms: "Termos", cookies: "Cookies", accessibility: "Acessibilidade" },
  tr: { start: "Başla", home: "Ana sayfa", projects: "Projeler", geochron: "Geochron", design: "Tasarım", privacy: "Gizlilik", terms: "Koşullar", cookies: "Çerezler", accessibility: "Erişilebilirlik" },
  zh: { start: "开始", home: "首页", projects: "项目", geochron: "Geochron", design: "设计", privacy: "隐私", terms: "条款", cookies: "Cookie", accessibility: "无障碍" },
}

/** The font of the header and the footer on the sites: projects.fractera.ai computes the system sans stack for them
 *  (measured live by the core after 6a0a700, which drew Geist); root's own body font (DESIGN-CONFIG, JetBrains Mono) stays
 *  for its pages. */
export const CHROME_FONT =
  "[font-family:ui-sans-serif,system-ui,sans-serif,'Apple_Color_Emoji','Segoe_UI_Emoji','Segoe_UI_Symbol','Noto_Color_Emoji']"

const words = (lang: string) => WORDS[lang] ?? WORDS.en

const link = (slug: string, label: string, href: string, order: number): ShellGroup =>
  ({ slug, label, href, order, childrenAsDropdown: false, roles: "public", children: [] })

/** The header: Start, Projects, Geochron, Design — each the site in the page's language, or in English where it has none. */
export async function ownHeaderGroups(lang: string): Promise<ShellGroup[]> {
  const w = words(lang)
  const label = { start: w.start, projects: w.projects, geochron: w.geochron, design: w.design }
  return SITES.map((s, i) => link(s.slug, label[s.slug], siteHref(s, lang), i + 1))
}

/** The footer: Home, Projects, Geochron, Design, then the legal pages of this site. */
export function ownFooterGroups(lang: string): ShellGroup[] {
  const w = words(lang)
  const label = { start: w.home, projects: w.projects, geochron: w.geochron, design: w.design }
  const sites = SITES.map((s, i) => link(s.slug === "start" ? "home" : s.slug, label[s.slug], siteHref(s, lang), i + 1))
  const legal = (["privacy", "terms", "cookies", "accessibility"] as const).map((id, i) => link(id, w[id], `/${lang}/${id}`, 10 + i))
  return [...sites, ...legal]
}
