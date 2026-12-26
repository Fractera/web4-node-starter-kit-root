import { SKILL_PAGE_LANGS, STARTER_LANGS } from '@/lib/menu/own-pages'
import { pageToMarkdown, faqToMarkdown } from '@/lib/aio/page-to-markdown'
import { urlFor, mdUrlFor } from '@/lib/seo/alternates'
import { getAppConfig, metaForLang } from '@/config/app-config'
import { branchChildren, branchRoot, wordsIn } from '@/lib/page-tree'
import { WIDGET_MARKDOWN } from '@/app/[lang]/(publicLayer)/_widgets/markdown'
import { WIDGET_MARKDOWN as BLOG_WIDGET_MARKDOWN } from '@/app/[lang]/(publicLayer)/blog/_widgets/markdown'
import { WIDGET_MARKDOWN as LAUNCH_WIDGET_MARKDOWN } from '@/app/[lang]/(publicLayer)/launch/_widgets/markdown'
import { allPosts, postWords } from '@/app/[lang]/(publicLayer)/blog/_libs/posts'
import { hubMarkdown } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-starters/markdown'
import { hubWords } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-starters/words'

// ПЕРЕЧЕНЬ ПУБЛИЧНЫХ ПОВЕРХНОСТЕЙ — ОДИН НА ВЕСЬ AIO (шаг 505).
//
// Отсюда берут содержимое три вещи: `llms.txt` (карта), `llms-full.txt` (полные
// тексты) и markdown-версия каждой страницы. Один перечень означает, что новая
// страница появляется во всех трёх сразу либо не появляется нигде — расхождение
// между картой и сайтом физически невозможно.
//
// 🔒 ЗДЕСЬ ТОЛЬКО ПУБЛИЧНОЕ. Страницы за ролью (`(protectedLayer)`) в перечень не
// входят и входить не могут: карта для ИИ — это приглашение прочитать, а
// закрытые адреса приглашать нельзя. Проверка `check:aio` следит за этим.
//
// Товары в перечне отсутствуют НАМЕРЕННО: их множество растёт в рантайме и
// умножается на языки. Карта называет каталог; сами карточки индексируются
// картой сайта и имеют собственные markdown-версии по своему адресу. Тот же урок,
// что с `sitemap.xml`: файл, выросший до предела, перестаёт работать целиком.

export type Surface = {
  /** Путь без языка: '' — главная, '/blog' — раздел. */
  subPath: string
  title: string
  description: string
  /** Раздел карты, в который попадает ссылка. */
  section: 'main' | 'launch' | 'building' | 'starters' | 'architecture' | 'skills' | 'articles' | 'legal'
  /** Полный текст в markdown — считается лениво, он нужен не всем читателям. */
  body: () => string
}

// Адрес markdown-версии живёт рядом с построением остальных адресов
// (`lib/seo/alternates.ts`) — там же, где `urlFor`, чтобы одноязычный режим
// учитывался ровно один раз. Здесь он только переэкспортируется для читателей
// этого модуля.
export { mdUrlFor }

export function publicSurfaces(lang: string): Surface[] {
  const cfg = getAppConfig()
  const home = metaForLang(lang)
  // The home page's own description when its page data has one (root step 1-38, Roma 1172/1175: the map and the copies carry the home's
  // new story), else the project's shared line of the site settings.
  const homeRoot = branchRoot('(publicLayer)')
  const homeText = (homeRoot ? wordsIn(homeRoot, lang).description : '') || home.description

  const surfaces: Surface[] = [
    {
      subPath: '',
      // Имя сайта, а не заголовок страницы: последний пропущен через шаблон
      // (`%s | Сайт`) и в карте читался бы как имя, повторённое дважды.
      title: home.siteName,
      description: homeText,
      section: 'main',
      // 428: главная — такая же страница из секций, как остальные; текст её виджета (лендинг) приходит через
      // `WIDGET_MARKDOWN`. 🪦 Здесь было «у главной нет собственного текста в блоках» — отдавалось 159 байт по-английски
      // при ~16 тыс. знаков на странице. Нет данных главной — прежний минимум: имя и описание проекта.
      body: () => {
        const root = branchRoot('(publicLayer)')
        const body = root ? wordsIn(root, lang).body ?? [] : []
        const text = pageToMarkdown(body, home.siteName, widgetText(lang))
        return text
          ? text
          : [`# ${home.siteName}`, '', `> ${home.description}`, ...(cfg.url ? ['', cfg.url] : [])].join('\n')
      },
    },
  ]

  // 🪦 СТРАНИЦЫ СОДЕРЖИМОГО САЙТА ROOT (web4-item, core, web3, m2m, host, items) УБРАНЫ ИЗ ШАБЛОНА ЭЛЕМЕНТА (314-2):
  // шаблон несёт архитектуру, а не продукт. Свой раздел элемент добавляет сюда своей строкой.
  // 🪦 РАЗДЕЛ /blog И ЕГО ПОСТЫ УДАЛЕНЫ (229-2, 2026-09-18).

  // 314-2: дети публичной ветки — из дерева данных; новая папка страницы попадает в карту для ИИ сама.
  for (const child of branchChildren('(publicLayer)')) {
    const page = wordsIn(child, lang)
    surfaces.push({
      subPath: `/${child.slug}`,
      title: page.title.split("%SITE%").join(home.siteName),
      description: page.description.split("%SITE%").join(home.siteName),
      section: child.meta.main ? 'main' : 'legal',
      body: () => {
        const text = pageToMarkdown(page.body, home.siteName, widgetText(lang)), lead = `> ${page.description.split("%SITE%").join(home.siteName)}`
        // 1-61: a page drawn by its own widget brings its own heading; one copy carries one `#`
        const [first, ...rest] = text.trim().split('\n')
        return (first.startsWith('# ') ? [first, '', lead, ...rest] : [`# ${page.title.split("%SITE%").join(home.siteName)}`, '', lead, '', text]).join('\n').trim()
      },
    })
  }

  // Roma to the core, 2596: a page for every way to launch, in every language like «Launch» itself; its widget brings its own heading.
  for (const child of branchChildren('(publicLayer)', 'launch')) {
    const page = wordsIn(child, lang)
    surfaces.push({ subPath: `/launch/${child.slug}`, title: page.title, description: page.description, section: 'launch', body: () => {
      const [first, ...rest] = pageToMarkdown(page.body, home.siteName, (k) => LAUNCH_WIDGET_MARKDOWN[k]?.(lang) ?? '').trim().split('\n')
      return [first, '', `> ${page.description}`, ...rest].join('\n').trim()
    } })
  }

  // Roma to the core, 1977: the router of the starters, a folder of its own beside the store's lists.
  if (STARTER_LANGS.includes(lang)) {
    const w = hubWords(lang)
    surfaces.push({ subPath: '/starters', title: w.title, description: w.description, section: 'main', body: () => hubMarkdown(lang) })
    // the pages of the single starters (1987)
    for (const child of branchChildren('(publicLayer)', 'starters')) {
      const page = wordsIn(child, lang)
      surfaces.push({ subPath: `/starters/${child.slug}`, title: page.title, description: page.description, section: 'starters', body: () => [`# ${page.title}`, '', `> ${page.description}`, '', pageToMarkdown(page.body, home.siteName, () => '')].join('\n').trim() })
    }
  }

  // Root 1-69: the nested pages of the architecture, children of /ai-workspace-architect.
  if (SKILL_PAGE_LANGS.includes(lang)) for (const child of branchChildren('(publicLayer)', 'ai-workspace-architect')) {
    const page = wordsIn(child, lang)
    surfaces.push({
      subPath: `/ai-workspace-architect/${child.slug}`,
      title: page.title,
      description: page.description,
      section: 'architecture',
      body: () => [`# ${page.title}`, '', `> ${page.description}`, '', pageToMarkdown(page.body, home.siteName, () => '')].join('\n').trim(),
    })
  }

  // Roma to the core, 2079: the documents of the page «Building».
  if (SKILL_PAGE_LANGS.includes(lang)) for (const child of branchChildren('(publicLayer)', 'ai-agents-for-websites-and-apps')) {
    const page = wordsIn(child, lang)
    surfaces.push({
      subPath: `/ai-agents-for-websites-and-apps/${child.slug}`,
      title: page.title,
      description: page.description,
      section: 'building',
      body: () => [`# ${page.title}`, '', `> ${page.description}`, '', pageToMarkdown(page.body, home.siteName, () => '')].join('\n').trim(),
    })
  }

  // Root 1-63: the pages of the design skills, children of /design.
  if (SKILL_PAGE_LANGS.includes(lang)) for (const child of branchChildren('(publicLayer)', 'design')) {
    const page = wordsIn(child, lang)
    surfaces.push({
      subPath: `/design/${child.slug}`,
      title: page.title,
      description: page.description,
      section: 'skills',
      body: () => [`# ${page.title}`, '', `> ${page.description}`, '', pageToMarkdown(page.body, home.siteName, () => '')].join('\n').trim(),
    })
  }

  // Root step 1-3: the blog — its list and every post, each with its Markdown twin.
  const blog = branchRoot('(publicLayer)', 'blog')
  if (blog) {
    const w = wordsIn(blog, lang)
    surfaces.push({
      subPath: '/blog',
      title: w.title,
      description: w.description,
      section: 'articles',
      body: () => [`# ${w.title}`, '', `> ${w.description}`, '', pageToMarkdown(w.body, home.siteName, (k) => BLOG_WIDGET_MARKDOWN[k]?.(lang) ?? '')].join('\n').trim(),
    })
    for (const post of allPosts()) {
      const p = postWords(post, lang)
      surfaces.push({
        subPath: `/blog/${post.slug}`,
        title: p.title,
        description: p.description,
        section: 'articles',
        body: () =>
          [`# ${p.title}`, '', `> ${p.description}`, '', `${post.meta.date}`, '', pageToMarkdown(p.body, home.siteName, () => ''), p.faq.length ? faqToMarkdown(p.faq) : '']
            .join('\n')
            .trim(),
      })
    }
  }

  return surfaces
}

/** Текст виджета ветки на языке страницы; неизвестный виджет — пусто (сторож `check:aio` не даёт ему появиться). */
function widgetText(lang: string) {
  return (kind: string) => WIDGET_MARKDOWN[kind]?.(lang) ?? ''
}

export function surfaceFor(lang: string, subPath: string): Surface | undefined {
  return publicSurfaces(lang).find(s => s.subPath === subPath)
}
