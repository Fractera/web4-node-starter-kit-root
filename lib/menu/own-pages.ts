// THE THREE PAGES THAT CAME FROM THEIR OWN SITES (Roma to the core, Telegram 1715, 2026-12-24): Projects, Geochron and Design are ordinary pages of
// fractera.ai now, copied one to one from projects., geochron. and design.fractera.ai. They are written in English and Russian; in the other languages
// the page stands under its own address with the English text and is closed to search (lib/seo/translation-state.ts), so a translation needs no new link. One place for their addresses: the header, the footer, the links of the home, the cards at the foot of each page.
export type OwnPage = "projects" | "geochron" | "design"

export const OWN_PAGES: readonly OwnPage[] = ["projects", "geochron", "design"]
const WRITTEN: readonly string[] = ["en", "ru"]

/** The language the words of the three pages come in. */
export const ownPageLang = (lang: string) => (WRITTEN.includes(lang) ? lang : "en")
export const ownPageHref = (page: OwnPage, lang: string) => `/${lang}/${page}`
