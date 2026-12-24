import "server-only"
import { getAppConfig } from "@/config/app-config"
import { resolveSocialLinks, socialHref } from "@/config/app-config.defaults"
import { featureOn } from "@/config/platform-config"
import { getAvailableLanguages, DEFAULT_LANGUAGE } from "@/config/translations/translations.config"
import { LANGUAGE_REGIONS } from "@/config/translations/language-metadata"
import { isUploadedIcon } from "@/lib/socials/catalogue"
import { resolveTopGroups, resolveFooterGroups } from "@/lib/menu/site-menu"
import { catalogGroups } from "@/lib/menu/catalog-group"
import { accountLinks } from "@/lib/menu/account-links"
import { appShellAuthSide } from "@/components/menu/account/account-config"
import { accountLabels } from "@/components/menu/account/account-menu.i18n"
import { topMenuUi } from "@/components/menu/top/top-menu.i18n"
import { footerLabels, widthLabels } from "@/components/menu/footer/footer-menu.i18n"
import type { ShellData, ShellGroup } from "@/components/shell/shell-types"

// ДАННЫЕ ОБОЛОЧКИ ПРОЕКТА ИЗ НАСТРОЕК САЙТА (шаг 285-3).
//
// 🔒 ОДНА ФУНКЦИЯ ДЛЯ ДВУХ ПОТРЕБИТЕЛЕЙ: шапка и подвал самого сайта рисуют из неё, и она же отдаётся всем
// службам статической дверью `/api/shell/<язык>`. Две сборки одних и тех же данных разошлись бы в первый же
// день правки — ровно это и дало «калейдоскоп» до 285.
//
// 🔒 АДРЕСА — ОТНОСИТЕЛЬНЫЕ САЙТУ (`/m2m`, `/ru/architect`): служба, рисующая оболочку у себя, делает их
// абсолютными на адрес сайта (`absolutize` в её клиенте двери).
// Step 1-1 of root (the architect, 2026-12-07: «В шапке я хочу убрать нативные и кастомные элементы»): `own` — the header of
// root's OWN site. It drops the node's element catalogue and puts root's own groups (the blog, the starters) first. The door
// `/api/shell/<lang>` keeps calling without options, so every other element's header stays as it was.
// The logo stands 28 px high in the header, and the uploaded file is 460 × 460 and 339 kB: on a phone it weighed more than all the scripts of a page (measured by the core, Roma 1993, 2026-12-24).
// Root's own header takes it through Next's image door at 64 px; `images.remotePatterns` of next.config.ts names the same addresses. A logo from anywhere else goes as it is.
const headerLogo = (logo?: string | null) => (logo && /^https:\/\/[a-z0-9-]+\.fractera\.ai\/api\/media\/[^?#]+$/.test(logo) ? `/_next/image?url=${encodeURIComponent(logo)}&w=64&q=75` : logo)

export type SiteShellOptions = { own?: boolean; ownGroups?: ShellGroup[] }

export function siteShellData(lang: string, opts: SiteShellOptions = {}): ShellData {
  const cfg = getAppConfig()
  const side = appShellAuthSide()
  const acc = accountLabels(lang)
  const ui = footerLabels(lang)
  const width = widthLabels(lang)
  const languages = getAvailableLanguages()

  const socials = featureOn("socials")
    ? resolveSocialLinks(cfg.seo).map((link) => {
        const uploaded = isUploadedIcon(link.icon)
        // Ключ значка: загруженная картинка → её адрес; иначе явно выбранный ключ → историческое имя из `id`.
        return { href: socialHref(link), label: link.name, icon: uploaded ? (link.icon as string) : (link.icon || link.id) }
      })
    : []

  // 553: «Все проекты» — первая вкладка; меню выключено — она остаётся одна («как минимум одна»).
  const catalog = opts.own ? (opts.ownGroups ?? []) : catalogGroups(lang)

  return {
    lang,
    brand: cfg.short_name ?? "",
    logo: (opts.own ? headerLogo(cfg.logo) : cfg.logo) || null,
    home: `/${lang}`,
    menuOn: featureOn("topMenu") || catalog.length > 0,
    // 1-27, 1-28: root's own header is exactly its site links (Start, Projects, Geochron, Design), as on projects.fractera.ai
    top: opts.own ? catalog : [...catalog, ...resolveTopGroups(lang)],
    footer: resolveFooterGroups(lang),
    account: side
      ? {
          side,
          labels: { signIn: acc.signIn, account: acc.account, signOut: acc.signOut },
          links: accountLinks(lang).map((l) => ({ href: l.href, label: l.label, ...(l.roles ? { roles: [...l.roles] } : {}) })),
        }
      : null,
    toggles: { theme: featureOn("themeToggle"), width: featureOn("widthToggle"), language: featureOn("languageSwitcher") },
    words: {
      menu: topMenuUi(lang).menu,
      footerPages: ui.footerPages,
      rights: ui.rights,
      system: ui.system,
      light: ui.light,
      dark: ui.dark,
      social: ui.social,
      wide: width.wide,
      normal: width.normal,
    },
    socials,
    address: cfg.geo?.address || null,
    languages: languages.map((l) => ({
      code: l.code,
      nativeName: l.nativeName,
      englishName: l.englishName,
      flag: l.flag,
      regions: [...l.regions],
      ...(l.regionFlags ? { regionFlags: { ...(l.regionFlags as Record<string, string>) } } : {}),
    })),
    regions: [...LANGUAGE_REGIONS],
    defaultLang: DEFAULT_LANGUAGE,
  }
}
