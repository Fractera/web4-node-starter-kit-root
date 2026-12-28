import type { ReactNode } from 'react'
import { About } from './static/widget-static-about'
import { Architecture } from './static/widget-static-architecture'
import { Building } from './static/widget-static-building'
import { Launch } from './static/widget-static-launch'
import { HelloAgentic } from './static/widget-static-hello-agentic'
import { PolicyAnalytics } from './static/widget-static-policy-analytics'
import { ReferenceTitle } from './static/widget-static-reference-title'
import { FracteraHome } from './static/widget-static-fractera-home'
import { FracteraProjects } from './static/widget-static-fractera-projects'
import { Geochron } from './static/widget-static-geochron'
import { NextPages } from './static/widget-static-next-pages'
import { Partners } from './static/widget-static-partners'
import { ShowcaseHome } from './static/widget-static-showcase-home'
import { Web4 } from './static/widget-static-web4'

// ВИДЖЕТЫ ЭТОЙ ВЕТКИ (владелец 2026-10-07: «удалили маршрут — проект чистый»). Страница ветки называет виджет в `meta.json` →
// `"widget"`; ищется он только здесь. Удалили ветку — список ушёл вместе с ней.
// 706-5: прежний лендинг агента снят, как в кастомном шаблоне; главная root остаётся своей — первый экран агента узла (542).
export const WIDGETS: Record<string, (lang: string) => ReactNode> = {
  // Roma to the core, Telegram 2953 (2026-12-28): the two co-founders and the details of the company.
  'widget-static-about': (lang) => <About lang={lang} />,
  // Policy pages — the Google Analytics section, only while it is on (node step 449-2).
  'widget-static-policy-analytics': (lang) => <PolicyAnalytics lang={lang} />,
  // Главная эталонного стартового шаблона — одна надпись по центру (узел, шаг 542).
  'widget-static-reference-title': (lang) => <ReferenceTitle lang={lang} />,
  // Root step 1-2 (the architect, 2026-12-07): the home is the custom template's first screen (915-7), ported.
  'widget-static-hello-agentic': (lang) => <HelloAgentic lang={lang} />,
  // Roma, Telegram 1078 (2026-12-20): the home of fractera.ai — his nine sections in the look of Design, Projects and Geochron.
  'widget-static-fractera-home': (lang) => <FracteraHome lang={lang} />,
  // 1-61 (Roma to the core, Telegram 1715): the homes of the sites Projects, Geochron and Design as pages of this one, each with its links to the others.
  'widget-static-fractera-projects': (lang) => <><FracteraProjects lang={lang} /><NextPages lang={lang} current="projects" /></>,
  'widget-static-geochron': (lang) => <><Geochron lang={lang} /><NextPages lang={lang} current="geochron" /></>,
  // Roma to the core, Telegram 1751, 1780 (2026-12-24): the architecture, part by part.
  'widget-static-architecture': (lang) => <><Architecture lang={lang} /><NextPages lang={lang} current="architecture" /></>,
  // Roma to the core, Telegram 2079 (2026-12-25): what agents build for a business, from the finished base to the apps.
  // Roma to the core, Telegram 2179, 2223 (2026-12-25): seven ways to launch; nine languages since 2356.
  'widget-static-launch': (lang) => <><Launch lang={lang} /><NextPages lang={lang} current="launch" /></>,
  // Roma to the core, Telegram 2618 (2026-12-27): Lagrix as the layer above the nodes; its last word is lagrix.dev, so no cards of the other pages stand after it.
  'widget-static-web4': (lang) => <Web4 lang={lang} />,
  // Roma to the core, Telegram 2607, 2627 (2026-12-27): the partner programme.
  'widget-static-partners': (lang) => <Partners lang={lang} />,
  'widget-static-building': (lang) => <><Building lang={lang} /><NextPages lang={lang} current="building" /></>,
  'widget-static-showcase-home': (lang) => <><ShowcaseHome lang={lang} /><NextPages lang={lang} current="design" /></>,
}
