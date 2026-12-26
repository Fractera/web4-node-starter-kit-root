import type { MetadataRoute } from "next"
import { brand } from "@/lib/brand"
import { SUPPORTED_LANGUAGES } from "@/config/translations/translations.config"
import { urlFor } from "@/lib/seo/alternates"
import { indexableLanguages } from "@/lib/seo/translation-state"
import { branchRoot, branchChildren } from "@/lib/page-tree"
import { allPosts } from "@/app/[lang]/(publicLayer)/blog/_libs/posts"
import { allStarters, liveSections, pageCount } from "@/lib/starters/store"
import { INDEXED_LANGUAGES } from "@/config/translations/translations.config"
import LASTMOD from "@/lib/seo/lastmod.json"

// The day the words of a page last changed (scripts/lastmod.mjs, Roma to the core, 2004, 2026-12-24).
const changed = (sub: string) => { const at = (LASTMOD as Record<string, { date: string }>)[sub]?.date; return at ? { lastModified: at } : {} }

// ГЛАВНАЯ КАРТА САЙТА — страницы, множество которых конечно и авторское.
//
// 🪦 ТОВАРЫ И ИХ ОТДЕЛЬНАЯ КАРТА УДАЛЕНЫ ВМЕСТЕ С МАГАЗИНОМ (229-3, 2026-09-18).
// Здесь объяснялось, почему товары жили в своей карте, разбитой на порции: их
// множество росло в рантайме и умножалось на языки, а предел файла — 50 000
// адресов. Предмета больше нет.

// СТРАНИЦЫ ПОДВАЛА — ныне дети публичной ветки `app/[lang]/(publicLayer)/_pages/*` (314-2); ниже — история правила.
//
// 🔒 ИХ ЗДЕСЬ НЕ БЫЛО ВОВСЕ (найдено 2026-08-19, при заведении «Доступности»).
// Тот же дефект, что был у блога: страницы статические, переведённые, с
// разметкой для машин — и ни одна не названа в карте. Проверка `check:seo`
// молчала потому, что считает разделами только папки первого уровня в
// `app/[lang]`, а группы в скобках (`(publicLayer)`, `(footerPages)`) для неё
// прозрачны и в обход не попадают. Прозрачность групп для URL не делает их
// прозрачными для карты.
//
// Список литеральный, а не обход папок: карта — файл сборки, и обход дерева в
// ней означал бы, что забытая приватная страница попадает в карту сама. Новая
// страница подвала добавляется сюда строкой, как и в `lib/aio/surfaces.ts`.
// СТРАНИЦЫ ГРУППЫ `(rootPages)` — разделы верхнего меню (2026-09-20).
//
// 🔒 ОТДЕЛЬНО ОТ ПРАВОВЫХ, И НЕ РАДИ ПОРЯДКА: это то, ради чего на сайт приходят,
// поэтому частота и приоритет у них другие. `/architecture` раньше стояла среди
// страниц подвала с приоритетом 0.3 — то есть карта объявляла поисковику, что
// описание продукта на 49 КБ менее важно, чем страница cookie.
// 🔒 СПИСОК НЕСЁТ ДАННЫЕ, А НЕ ТОЛЬКО АДРЕС (256-6). Карта обязана знать, на
// каких языках у страницы есть СВОЙ текст, — а это знают только её данные. Голый
// путь заставлял карту догадываться, и она догадывалась неверно: печатала каждый
// включённый язык подряд, обещая поисковику страницы, помеченные `noindex`.
// 314-2: страницы содержимого root из шаблона убраны; разделы элемента добавляются сюда своими строками.
// 314-2: страницы публичной ветки — из дерева данных (`lib/page-tree.ts`): корень и дети `(publicLayer)/_pages/<slug>/`.
// Списка руками нет — новая папка страницы попадает в карту сама.

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = brand().siteUrl
  if (!site) return []

  // 🔒 АДРЕСА СТРОЯТСЯ ТЕМ ЖЕ `urlFor`, ЧТО И КАНОНИЧЕСКИЕ (шаг 503). Здесь стояла
  // своя склейка `${site}/${lang}${путь}` — второй источник правды об адресах, и он
  // разошёлся с первым ровно там, где это дороже всего: в одноязычном режиме прокси
  // убирает языковой сегмент, и каждая строка этой карты вела на 301. Карта сайта,
  // перечисляющая редиректы, обесценивает сама себя, а расхождение с каноническим
  // адресом поисковик читает как противоречие в сигналах.
  // 🔒 СТРАНИЦА ПЕРЕЧИСЛЯЕТСЯ НА ТЕХ ЯЗЫКАХ, ГДЕ У НЕЁ ЕСТЬ СВОЙ ТЕКСТ (256-6).
  //
  // ✗ ИЗМЕРЕНО 2026-09-20: включив третий язык, я получил карту из 315 адресов, в
  // которой 104 испанских — при том что каждая испанская страница в ТОЙ ЖЕ сборке
  // несла `noindex`. Карта обещала ровно то, что мета-тег запрещал: три сигнала об
  // одной странице говорили разное.
  //
  // 🛑 ЭТО ХУЖЕ ЛИШНИХ СТРОК. Карта, зовущая на страницы, помеченные «не
  // индексируй», обесценивает себя целиком, а набор почти одинаковых адресов,
  // обещанных поисковику, и есть дорвей — то, чего владелец велел избежать.
  //
  // Источник правды один на все три сигнала: `lib/seo/translation-state.ts`.
  const out: MetadataRoute.Sitemap = []

  // 🪦 БЛОГ УДАЛЁН ИЗ ПРОЕКТА (229-2, 2026-09-18, по слову владельца). Здесь
  // стоял перечень раздела /blog и всех его постов — вместе с разделом он
  // потерял предмет.
  const home = branchRoot("(publicLayer)")
  if (home) for (const lang of indexableLanguages(home)) {
    out.push({ url: urlFor(lang, ""), ...changed(""), changeFrequency: "daily", priority: 1 })
  }

  for (const page of branchChildren("(publicLayer)")) {
    for (const lang of indexableLanguages(page)) {
      out.push({ url: urlFor(lang, `/${page.slug}`), ...changed(`/${page.slug}`), changeFrequency: "weekly", priority: page.meta.main ? 0.9 : 0.5 })
    }
  }

  // Root 1-69: the nested pages of the architecture.
  for (const page of branchChildren("(publicLayer)", "ai-workspace-architect")) {
    for (const lang of indexableLanguages(page)) {
      out.push({ url: urlFor(lang, `/ai-workspace-architect/${page.slug}`), ...changed(`/ai-workspace-architect/${page.slug}`), changeFrequency: "weekly", priority: 0.8 })
    }
  }

  // Roma to the core, 2596: the pages of the ways to launch.
  for (const page of branchChildren("(publicLayer)", "launch")) {
    for (const lang of indexableLanguages(page)) {
      out.push({ url: urlFor(lang, `/launch/${page.slug}`), ...changed(`/launch/${page.slug}`), changeFrequency: "weekly", priority: 0.8 })
    }
  }

  // Roma to the core, 2079: the documents of the page «Building».
  for (const page of branchChildren("(publicLayer)", "ai-agents-for-websites-and-apps")) {
    for (const lang of indexableLanguages(page)) {
      out.push({ url: urlFor(lang, `/ai-agents-for-websites-and-apps/${page.slug}`), ...changed(`/ai-agents-for-websites-and-apps/${page.slug}`), changeFrequency: "weekly", priority: 0.8 })
    }
  }

  // Roma to the core, 1987: the pages of the single starters.
  for (const page of branchChildren("(publicLayer)", "starters")) {
    for (const lang of indexableLanguages(page)) {
      out.push({ url: urlFor(lang, `/starters/${page.slug}`), ...changed(`/starters/${page.slug}`), changeFrequency: "weekly", priority: 0.7 })
    }
  }

  // Root 1-63: the pages of the design skills.
  for (const page of branchChildren("(publicLayer)", "design")) {
    for (const lang of indexableLanguages(page)) {
      out.push({ url: urlFor(lang, `/design/${page.slug}`), ...changed(`/design/${page.slug}`), changeFrequency: "weekly", priority: 0.7 })
    }
  }

  // Root step 1-3: the blog's list and its posts, each on the languages it is really written in.
  const blog = branchRoot("(publicLayer)", "blog")
  if (blog) for (const lang of indexableLanguages(blog)) {
    out.push({ url: urlFor(lang, "/blog"), changeFrequency: "weekly", priority: 0.7 })
  }
  for (const post of allPosts()) {
    for (const lang of indexableLanguages(post.page)) {
      out.push({ url: urlFor(lang, `/blog/${post.slug}`), lastModified: post.meta.date, changeFrequency: "monthly", priority: 0.6 })
    }
  }

  // Root step 1-4: the starters — every list page, every section's pages and every starter in the languages the store wrote it in.
  // The store down with nothing held (root step 1-9): the sitemap and the build go on without the starters, never fail.
  const starters = await allStarters("en").catch(() => [])
  const sections = await liveSections("en").catch(() => [])
  for (const lang of INDEXED_LANGUAGES) {
    for (let n = 1; n <= (starters.length ? pageCount(starters.length) : 0); n++) {
      out.push({ url: urlFor(lang, n === 1 ? "/starters" : `/starters/page/${n}`), ...(n === 1 ? changed("/starters") : {}), changeFrequency: "daily", priority: n === 1 ? 0.8 : 0.4 })
    }
    for (const sec of sections) {
      for (let n = 1; n <= pageCount(sec.count); n++) {
        out.push({ url: urlFor(lang, n === 1 ? `/starters/${sec.slug}` : `/starters/${sec.slug}/page/${n}`), changeFrequency: "daily", priority: 0.5 })
      }
    }
    for (const st of starters) {
      if (st.langs.includes(lang)) out.push({ url: urlFor(lang, `/starters/${st.section}/${st.slug}`), ...(st.changedAt ? { lastModified: st.changedAt } : {}), changeFrequency: "weekly", priority: 0.6 })
    }
  }

  return out.filter((row, i) => out.findIndex(r => r.url === row.url) === i)
}
