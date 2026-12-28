import { markdown as about } from "./static/widget-static-about/markdown"
import { markdown as policyAnalytics } from "./static/widget-static-policy-analytics/markdown"
import { markdown as referenceTitle } from "./static/widget-static-reference-title/markdown"
import { markdown as helloAgentic } from "./static/widget-static-hello-agentic/markdown"
import { markdown as fracteraHome } from "./static/widget-static-fractera-home/markdown"
import { markdown as projects } from "./static/widget-static-fractera-projects/markdown"
import { markdown as geochron } from "./static/widget-static-geochron/markdown"
import { markdown as nextPages } from "./static/widget-static-next-pages/markdown"
import { markdown as architecture } from "./static/widget-static-architecture/markdown"
import { markdown as building } from "./static/widget-static-building/markdown"
import { markdown as launch } from "./static/widget-static-launch/markdown"
import { markdown as web4 } from "./static/widget-static-web4/markdown"
import { markdown as partners } from "./static/widget-static-partners/markdown"
import { markdown as design } from "./static/widget-static-showcase-home/markdown"

// ТЕКСТ ВИДЖЕТОВ ЭТОЙ ВЕТКИ ДЛЯ МАШИН (узел, шаг 428). Пара к `index.tsx`: там виджет рисуется для человека, здесь его текст
// уходит в markdown-копию страницы (`/<язык>/index.md`) и в `llms-full.txt`. Отдельный файл, а не поле в `index.tsx`: маршрут
// копии не должен тянуть компоненты и островки. Ключи обязаны совпадать с `WIDGETS` — `npm run check:aio` сверяет.
export const WIDGET_MARKDOWN: Record<string, (lang: string) => string> = {
  "widget-static-about": about,
  "widget-static-policy-analytics": policyAnalytics,
  "widget-static-reference-title": referenceTitle,
  "widget-static-hello-agentic": helloAgentic,
  "widget-static-fractera-home": fracteraHome,
  "widget-static-fractera-projects": (lang) => projects(lang) + nextPages("projects")(lang),
  "widget-static-geochron": (lang) => geochron(lang) + nextPages("geochron")(lang),
  "widget-static-architecture": (lang) => architecture(lang) + nextPages("architecture")(lang),
  "widget-static-launch": (lang) => launch(lang) + nextPages("launch")(lang),
  "widget-static-web4": web4,
  "widget-static-partners": partners,
  "widget-static-building": (lang) => building(lang) + nextPages("building")(lang),
  "widget-static-showcase-home": (lang) => design(lang) + nextPages("design")(lang),
}
