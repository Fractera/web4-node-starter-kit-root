import { markdown as blogList } from "./static/widget-static-blog-list/markdown"

// The blog branch's widgets for machines (the Markdown copy, llms-full.txt). Keys equal `WIDGETS` — `npm run check:aio` compares.
export const WIDGET_MARKDOWN: Record<string, (lang: string) => string> = {
  "widget-static-blog-list": blogList,
  "widget-static-blog-figure": () => "",
}
