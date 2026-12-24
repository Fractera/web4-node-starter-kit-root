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
