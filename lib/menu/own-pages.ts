// THE THREE PAGES THAT CAME FROM THEIR OWN SITES (Roma to the core, Telegram 1715, 2026-12-24): Projects, Geochron and Design are ordinary pages of
// fractera.ai now, copied one to one from projects., geochron. and design.fractera.ai. They are written in all nine languages (Roma 1737; the words
// inside pictures and films are English everywhere but on the Russian page); only the languages the owner opened go to search. One place for their addresses: the header, the footer, the links of the home, the cards at the foot of each page.
export type OwnPage = "projects" | "geochron" | "design"

export const OWN_PAGES: readonly OwnPage[] = ["projects", "geochron", "design"]
const WRITTEN: readonly string[] = ["en", "ru", "de", "es", "fr", "it", "pt", "tr", "zh"]

/** The language the words of the three pages come in. */
export const ownPageLang = (lang: string) => (WRITTEN.includes(lang) ? lang : "en")
/** The pages of the design skills are English (and open under /ru); in the other languages next.config.ts leads to the English one (Roma 1737, 1743). */
export const SKILL_PAGE_LANGS: readonly string[] = ["en", "ru"]
export const ownPageHref = (page: OwnPage, lang: string) => `/${lang}/${page}`

/** The page of the architecture (Roma to the core, Telegram 1751, 1785, 2026-12-24): nine languages since 2131; its documents are English and Russian, the other languages are led to the English ones (next.config.ts). */
export const ARCHITECTURE = "ai-workspace-architect"
export const architectureHref = (lang: string) => `/${ownPageLang(lang)}/${ARCHITECTURE}`
/** The page «Building» (Roma to the core, Telegram 2079, 2026-12-25): what agents build for a business; nine languages since 2131, its documents English and Russian. */
export const BUILDING = "ai-agents-for-websites-and-apps"
export const buildingHref = (lang: string) => `/${ownPageLang(lang)}/${BUILDING}`
/** The language of the documents under Architecture and Building: English and Russian; the other seven read the English one (Roma 2131: documents are not translated). */
export const docLang = (lang: string) => (SKILL_PAGE_LANGS.includes(lang) ? lang : "en")
/** The router of the starters and their twelve pages (Roma to the core, 1977, 1987; in nine languages since 2004, 2005, 2026-12-24). */
export const STARTER_LANGS = WRITTEN
export const startersHref = (lang: string) => `/${ownPageLang(lang)}/starters`
/** The page «Launch» (Roma to the core, Telegram 2179, 2223, 2026-12-25): nine languages since 2356. Every start button of the site leads here (2357, 2362). */
export const LAUNCH = "launch"
export const launchHref = (lang: string) => `/${ownPageLang(lang)}/${LAUNCH}`
/** The page «Web4-A2A» (Roma to the core, Telegram 2618, 2622, 2026-12-27): Russian first, he reads it live; until it is translated only the Russian header and footer lead here, the other languages are led to the Russian page (next.config.ts). */
export const WEB4 = "web4-a2a"
export const WEB4_LANGS: readonly string[] = ["ru"]
/** The partner programme (Roma to the core, 2607, 2627, 2026-12-27): Russian first, like «Web4-A2A»; the footer, «Launch» and the pages of the two ways lead to it where it is written. */
export const PARTNERS = "ai-agent-affiliate-program"
export const PARTNERS_LANGS: readonly string[] = ["ru"]
export const partnersHref = (lang: string) => `/${lang}/${PARTNERS}`
