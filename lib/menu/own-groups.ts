import "server-only"
import type { ShellGroup } from "@/components/shell/shell-types"
import { ownSocials } from "./own-socials"
import { architectureHref, buildingHref, launchHref, ownPageHref, PARTNERS, PARTNERS_LANGS, partnersHref, startersHref, WEB4, WEB4_LANGS } from "./own-pages"

// ROOT'S OWN HEADER AND FOOTER LINKS — the one place (root step 1-27; Roma, Telegram 913 and 915, 2026-12-17).
// One header and one footer on the sites fractera.ai, projects.fractera.ai, geochron.fractera.ai and design.fractera.ai, the model
// being projects.fractera.ai: the header carries the links Start / Projects / Geochron / Design, the footer Home / Projects /
// Geochron / Design and then the legal pages, with the labels projects.fractera.ai draws (en and ru measured live; the other
// languages translated here). Step 1-1's Blog and Starters groups left the header with 1-27; their pages stay at their addresses.
// 1-28 (Roma, Telegram 988 point 3 and 1076, 2026-12-20): «Геохрон» / «Geochron» stands between Projects and Design.

// 1-61 (Roma to the core, Telegram 1715, 2026-12-24): Projects, Geochron and Design are pages of this site, no longer addresses of their own (`own-pages.ts`).
// The architecture and, after it, the starters close the row (Roma to the core, 1785, 1987, 2026-12-24); «Building» stands right after Start (2079, 2026-12-25).
const SITES = ["start", "building", "projects", "geochron", "design", "architecture", "starters"] as const

const siteHref = (slug: (typeof SITES)[number], lang: string) => (slug === "start" ? `/${lang}` : slug === "building" ? buildingHref(lang) : slug === "architecture" ? architectureHref(lang) : slug === "starters" ? startersHref(lang) : ownPageHref(slug, lang))

type Words = {
  start: string; home: string; building: string; projects: string; geochron: string; design: string; architecture: string; starters: string; blog: string
  privacy: string; terms: string; refunds: string; contacts: string; about: string; cookies: string; accessibility: string
}

const WORDS: Record<string, Words> = {
  en: { start: "Launch", home: "Home", building: "Building", projects: "Projects", geochron: "Geochron", design: "Design", architecture: "Architecture", starters: "Starters", blog: "Blog", privacy: "Privacy", terms: "Terms", refunds: "Refunds", contacts: "Contacts", about: "About", cookies: "Cookies", accessibility: "Accessibility" },
  ru: { start: "Запуск", home: "Начало", building: "Строительство", projects: "Проекты", geochron: "Геохрон", design: "Дизайн", architecture: "Архитектура", starters: "Стартеры", blog: "Блог", privacy: "Конфиденциальность", terms: "Условия", refunds: "Возвраты", contacts: "Контакты", about: "О компании", cookies: "Cookies", accessibility: "Доступность" },
  de: { start: "Start", home: "Startseite", building: "Entwicklung", projects: "Projekte", geochron: "Geochron", design: "Design", architecture: "Architektur", starters: "Starter", blog: "Blog", privacy: "Datenschutz", terms: "Bedingungen", refunds: "Erstattung", contacts: "Kontakt", about: "Über uns", cookies: "Cookies", accessibility: "Barrierefreiheit" },
  es: { start: "Lanzamiento", home: "Portada", building: "Construcción", projects: "Proyectos", geochron: "Geochron", design: "Diseño", architecture: "Arquitectura", starters: "Starters", blog: "Blog", privacy: "Privacidad", terms: "Términos", refunds: "Devoluciones", contacts: "Contacto", about: "Quiénes somos", cookies: "Cookies", accessibility: "Accesibilidad" },
  fr: { start: "Lancement", home: "Accueil", building: "Construction", projects: "Projets", geochron: "Geochron", design: "Design", architecture: "Architecture", starters: "Starters", blog: "Blog", privacy: "Confidentialité", terms: "Conditions", refunds: "Remboursement", contacts: "Contact", about: "À propos", cookies: "Cookies", accessibility: "Accessibilité" },
  it: { start: "Avvio", home: "Home", building: "Costruzione", projects: "Progetti", geochron: "Geochron", design: "Design", architecture: "Architettura", starters: "Starter", blog: "Blog", privacy: "Privacy", terms: "Termini", refunds: "Rimborsi", contacts: "Contatti", about: "Chi siamo", cookies: "Cookie", accessibility: "Accessibilità" },
  pt: { start: "Lançamento", home: "Página inicial", building: "Construção", projects: "Projetos", geochron: "Geochron", design: "Design", architecture: "Arquitetura", starters: "Starters", blog: "Blog", privacy: "Privacidade", terms: "Termos", refunds: "Reembolso", contacts: "Contatos", about: "Sobre nós", cookies: "Cookies", accessibility: "Acessibilidade" },
  tr: { start: "Kurulum", home: "Ana sayfa", building: "Geliştirme", projects: "Projeler", geochron: "Geochron", design: "Tasarım", architecture: "Mimari", starters: "Başlangıç paketleri", blog: "Blog", privacy: "Gizlilik", terms: "Koşullar", refunds: "İadeler", contacts: "İletişim", about: "Hakkımızda", cookies: "Çerezler", accessibility: "Erişilebilirlik" },
  zh: { start: "部署", home: "首页", building: "构建", projects: "项目", geochron: "Geochron", design: "设计", architecture: "架构", starters: "启动包", blog: "博客", privacy: "隐私", terms: "条款", refunds: "退款", contacts: "联系我们", about: "关于我们", cookies: "Cookie", accessibility: "无障碍" },
}

/** The font of the header and the footer on the sites: projects.fractera.ai computes the system sans stack for them
 *  (measured live by the core after 6a0a700, which drew Geist); root's own body font (DESIGN-CONFIG, JetBrains Mono) stays
 *  for its pages. */
export const CHROME_FONT =
  "[font-family:ui-sans-serif,system-ui,sans-serif,'Apple_Color_Emoji','Segoe_UI_Emoji','Segoe_UI_Symbol','Noto_Color_Emoji']"

const words = (lang: string) => WORDS[lang] ?? WORDS.en

const link = (slug: string, label: string, href: string, order: number): ShellGroup =>
  ({ slug, label, href, order, childrenAsDropdown: false, roles: "public", children: [] })

// Before the blog (Roma to the core, 2618); one word in every language, shown where the page is written.
const web4 = (lang: string): ShellGroup[] => (WEB4_LANGS.includes(lang) ? [link(WEB4, "Web4-A2A", `/${lang}/${WEB4}`, SITES.length + 1)] : [])

// The partner programme (Roma to the core, 2607; nine languages 2718): in the footer bold and a little apart from its neighbours (2842), in the header one word, left of the blog (2844, 2890).
const PARTNER_LINE: Record<string, string> = { en: "Affiliate program", ru: "Партнёрская программа", de: "Partnerprogramm", es: "Programa de afiliados", fr: "Programme partenaire", it: "Programma partner", pt: "Programa de parceiros", tr: "Ortaklık programı", zh: "合作伙伴计划" }
const partners = (lang: string): ShellGroup[] => (PARTNERS_LANGS.includes(lang) ? [{ ...link(PARTNERS, PARTNER_LINE[lang] ?? PARTNER_LINE.en, partnersHref(lang), 9), strong: true }] : [])
const PARTNER_WORD: Record<string, string> = { en: "Partners", ru: "Партнёрам", de: "Partner", es: "Afiliados", fr: "Partenaires", it: "Partner", pt: "Parceiros", tr: "Ortaklar", zh: "合作" }
const partnersTop = (lang: string): ShellGroup[] => (PARTNERS_LANGS.includes(lang) ? [link(PARTNERS, PARTNER_WORD[lang] ?? PARTNER_WORD.en, partnersHref(lang), SITES.length + 2)] : [])

/** The header: Launch, Building, Projects, Geochron, Design, Architecture, Starters, Web4-A2A, the partners (2844) and, last, the blog (Roma to the core, 2549). All pages of this site. */
export async function ownHeaderGroups(lang: string): Promise<ShellGroup[]> {
  const w = words(lang)
  const label = { start: w.start, building: w.building, projects: w.projects, geochron: w.geochron, design: w.design, architecture: w.architecture, starters: w.starters }
  // «Start» only opened the home once more; it is «Launch» now and leads to its own page (Roma to the core, 2179, 2356).
  return [...SITES.map((s, i) => link(s, label[s], s === "start" ? launchHref(lang) : siteHref(s, lang), i + 1)), ...web4(lang), ...partnersTop(lang), link("blog", w.blog, `/${lang}/blog`, SITES.length + 3)]
}

/** The footer: Home, Projects, Geochron, Design, the blog (Roma to root 2026-12-22, to the core 1736: no page led to it), then the legal pages of this site and, last, Telegram and X (2629, 2703). */
export function ownFooterGroups(lang: string): ShellGroup[] {
  const w = words(lang)
  const label = { start: w.home, building: w.building, projects: w.projects, geochron: w.geochron, design: w.design, architecture: w.architecture, starters: w.starters }
  const sites = SITES.map((s, i) => link(s === "start" ? "home" : s, label[s], siteHref(s, lang), i + 1))
  const legal = (["about", "terms", "refunds", "contacts", "privacy", "cookies", "accessibility"] as const).map((id, i) => link(id, w[id], `/${lang}/${id}`, 10 + i))
  const [first, ...rest] = sites
  return [first, link("launch", w.start, launchHref(lang), 1), ...rest, ...web4(lang), link("blog", w.blog, `/${lang}/blog`, 9), ...partners(lang), ...legal, ...ownSocials(lang).map((x, i) => link(x.icon, x.label, x.href, 30 + i))]
}
