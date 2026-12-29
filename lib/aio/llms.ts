import { publicSurfaces, mdUrlFor, type Surface } from './surfaces'
import { urlFor } from '@/lib/seo/alternates'
import { getAppConfig, metaForLang } from '@/config/app-config'
import { SUPPORTED_LANGUAGES, SINGLE_LANG_MODE } from '@/config/translations/translations.config'
import { homeWords } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-fractera-home/words'
import { dayWords } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-fractera-home/day/words'
import { priced } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-launch/plans'
import { slugOf } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-launch/ways'
import { launchWords } from '@/app/[lang]/(publicLayer)/_widgets/static/widget-static-launch/words'
import LLMS_EXTRA_JSON from './llms-extra.generated.json'

// 451-5: документы для llms-full.txt, собранные `scripts/build-llms-extra.mjs` из `assets/llms-extra/<язык>/`.
const LLMS_EXTRA = LLMS_EXTRA_JSON as Record<string, { file: string; text: string }[]>

// `llms.txt` и `llms-full.txt` — что именно мы публикуем и по какой форме (шаг 505).
//
// 🔒 ФОРМА ВЗЯТА ИЗ ПЕРВОИСТОЧНИКА — https://llmstxt.org (правило «факт о чужом
// продукте только из первоисточника»). Спецификация требует ровно такой порядок:
//   1. H1 — ЕДИНСТВЕННЫЙ обязательный элемент;
//   2. цитата (`>`) с кратким описанием, несущим всё нужное для понимания
//      остального;
//   3. необязательные абзацы БЕЗ заголовков;
//   4. необязательные разделы H2 со списками ссылок вида `[имя](адрес)` и
//      необязательным `: пояснением` после них.
// Раздел `Optional` — по соглашению спецификации: ссылки, которые агент вправе
// пропустить, когда контекст надо сократить. Туда уходит правовой раздел.
//
// 🔒 `llms-full.txt` В СПЕЦИФИКАЦИИ ОТСУТСТВУЕТ. Это сложившаяся практика
// сообщества, а не часть предложения, и называть его стандартом нельзя. Мы его
// отдаём, потому что он полезен, и говорим о нём именно так.
//
// Назначение формата по спецификации — ВЫВОД модели (inference), а не обучение.

const SECTION_TITLES: Record<Surface['section'], { en: string } & Record<string, string>> = {
  main: { en: "Pages", ru: "Страницы", de: "Seiten", es: "Páginas", fr: "Pages", it: "Pagine", pt: "Páginas", tr: "Sayfalar", zh: "页面" },
  launch: { en: "Ways to set up an AI agent, one by one", ru: "Способы запуска ИИ-агента по одному", de: "Wege, einen KI-Agenten einzurichten", es: "Formas de instalar un agente de IA", fr: "Façons d’installer un agent IA", it: "Modi per installare un agente IA", pt: "Formas de instalar um agente de IA", tr: "Yapay zekâ ajanı kurmanın yolları", zh: "部署 AI 智能体的方式" },
  starters: { en: "AI agent starters, open source", ru: "Стартеры ИИ-агентов с открытым кодом", de: "KI-Agenten-Starter mit offenem Code", es: "Starters de agentes de IA con código abierto", fr: "Starters d’agents IA à code ouvert", it: "Starter per agenti IA con codice aperto", pt: "Starters de agentes de IA com código aberto", tr: "Açık kodlu yapay zekâ ajanı başlangıç paketleri", zh: "开源 AI 智能体启动包" },
  building: { en: "Building websites and apps, part by part", ru: "Строительство сайтов и приложений по частям" },
  architecture: { en: "Architecture, part by part", ru: "Архитектура по частям" },
  skills: { en: "Design skills for Claude Code", ru: "Навыки дизайна для Claude Code" },
  articles: { en: "Articles", ru: "Статьи", de: "Artikel", es: "Artículos", fr: "Articles", it: "Articoli", pt: "Artigos", tr: "Yazılar", zh: "文章" },
  legal: { en: "Optional" },
}

// `Optional` — служебное имя раздела из спецификации, оно не переводится: по нему агент узнаёт, что эти ссылки можно пропустить.
const sectionTitle = (section: Surface['section'], lang: string): string => SECTION_TITLES[section][lang] ?? SECTION_TITLES[section].en

/** Карта сайта для модели: H1, цитата, разделы со ссылками. */
export function buildLlmsTxt(lang: string): string {
  const cfg = getAppConfig()
  const meta = metaForLang(lang)
  const surfaces = publicSurfaces(lang)
  // 🔒 ЗАГОЛОВОК КАРТЫ — ИМЯ САЙТА, А НЕ ЗАГОЛОВОК СТРАНИЦЫ. `metaForLang().title`
  // пропущен через шаблон (`%s | Сайт`), и на живом сайте H1 карты вышел как
  // «Fractera — … | Fractera»: имя дважды. Тот же класс ошибки уже был в манифесте.
  // The home's own description leads the map (Roma, Telegram 1172, 1175: the new story — «как Claude Duet, только приватно и
  // экономно»), not the project's shared line of the site settings.
  const lead = surfaces.find(s => s.subPath === '')?.description || meta.description
  const out: string[] = [`# ${meta.siteName}`, '', `> ${lead}`, '']

  // Абзацы без заголовков — по спецификации здесь можно дать ориентиры, которые
  // не являются ссылками. Даём ровно два факта, которые агенту нужны раньше
  // остального: где полная версия и на каких языках существует сайт.
  const full = `${urlFor(lang, '').replace(/\/$/, '')}/llms-full.txt`
  out.push(`Full text of every page listed below: ${full}`, '')
  if (!SINGLE_LANG_MODE) {
    const others = SUPPORTED_LANGUAGES.filter(l => l !== lang)
      .map(l => `${urlFor(l, '').replace(/\/$/, '')}/llms.txt`)
      .join(', ')
    if (others) out.push(`This site also exists in other languages: ${others}`, '')
  }

  // What the node does — the new home's own words in every language (Roma, Telegram 1172, 1175): its lead, its step screens and its
  // honest comparison with Claude Duet, each fact as the page says it; nothing here that the page does not show.
  const w = homeWords(lang)
  const day = dayWords(lang)
  const ru = lang === 'ru'
  // the first question of the home's FAQ, whole, before everything else (Roma to the core, 3117: «чтобы этот ответ не затерялся llms, llms full и index.md»)
  for (const [q, a] of w.faq.items.slice(0, 1)) out.push(`## ${q}`, '', a, '')
  out.push(ru ? '## Что умеет узел' : '## What the node does', '', `${w.hero.lead}.`, '')
  // the green key of the home's first screen: a launch on Fractera's server and its price
  if (w.hero.fast) out.push(`**[${w.hero.fast}](${mdUrlFor(lang, `/launch/${slugOf('hq')}`)})** · ${priced(launchWords(lang).hub.ways.hq.price, lang)}`, '')
  for (const st of [w.matter, w.site, w.content, w.posts, w.rivals, w.proactive, w.browser, w.mail, ...(day ? [day] : []), w.market, w.talk]) if (st.title) out.push(`- **${st.title}.** ${st.how}`)
  out.push('')
  if (w.compare.title) {
    out.push(`## ${w.compare.title}`, '', ...w.compare.text.flatMap(p => [p, '']))
    for (const c of [w.compare.duet, w.compare.both, w.compare.ours]) {
      out.push(`### ${c.name} · ${c.tag}`, '', ...c.items.map(([sign, point, line]) => `- ${sign === '-' ? '−' : sign} **${point}.** ${line}`), '')
    }
    out.push(w.compare.source, '', w.compare.note, '')
  }
  out.push(
    ru ? '## Подробнее' : '## Read more',
    '',
    ru
      ? `- [Главная, Markdown-копия](${mdUrlFor(lang, '')}): вся страница словами`
      : `- [Home page, Markdown copy](${mdUrlFor(lang, '')}): the whole page in words`,
    ru ? `- [llms-full.txt](${full}): полный текст всех страниц одним файлом` : `- [llms-full.txt](${full}): the full text of every page in one file`,
    ru ? `- [Блог](${mdUrlFor(lang, '/blog')}): статьи об узле` : `- [Blog](${mdUrlFor(lang, '/blog')}): articles about the node`,
    '',
  )

  for (const section of ['main', 'launch', 'building', 'starters', 'architecture', 'skills', 'articles', 'legal'] as const) {
    const rows = surfaces.filter(s => s.section === section)
    if (!rows.length) continue
    out.push(`## ${sectionTitle(section, lang)}`, '')
    for (const s of rows) {
      // Ссылка ведёт на markdown-версию: спецификация просит давать машине
      // разметку, а не HTML со всей обвязкой сайта.
      out.push(`- [${s.title}](${mdUrlFor(lang, s.subPath)}): ${s.description}`)
    }
    out.push('')
  }

  if (cfg.mailSupport) out.push(`## Contact`, '', `- ${cfg.mailSupport}`, '')
  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}

/** Полные тексты тех же страниц, одним документом. */
export function buildLlmsFullTxt(lang: string): string {
  const meta = metaForLang(lang)
  const surfaces = publicSurfaces(lang)
  const lead = surfaces.find(s => s.subPath === '')?.description || meta.description
  const out: string[] = [
    `# ${meta.siteName}`,
    '',
    `> ${lead}`,
    '',
    // Происхождение формата названо прямо: `llms-full.txt` — практика, а не
    // спецификация. Мы не имеем права выдавать одно за другое даже умолчанием.
    'This file is the community `llms-full.txt` convention: the full text of every page listed in /llms.txt.',
    '',
  ]
  for (const s of surfaces) {
    out.push('---', '', `<!-- ${urlFor(lang, s.subPath)} -->`, '', s.body(), '')
  }
  const pages = out.join('\n').replace(/\n{3,}/g, '\n\n')
  // 451-5: документы из `assets/llms-extra/<язык>/` — ДОСЛОВНО, после страниц и вне схлопывания пустых строк (иначе текст
  // документа менялся бы). Нет документов на этом языке — берутся английские; нет и их — файл как прежде, только страницы.
  const extra = LLMS_EXTRA[lang]?.length ? LLMS_EXTRA[lang] : LLMS_EXTRA.en ?? []
  if (extra.length === 0) return pages
  return [pages.replace(/\n+$/, '\n'), ...extra.map((d) => `\n---\n\n<!-- document: ${d.file} -->\n\n${d.text}`)].join('')
}
