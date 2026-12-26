import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// Сниппет любого ребёнка публичной ветки (шаг узла 458-3): рисуется при первом запросе, 5 минут готовый — как сама страница.
// Projects and Geochron carry the drawing of their starter (Roma to the core, 2120); a page of the law has none and keeps the bare card.
// Launch carries the scene of its own first screen, the last frame of its film, without callouts (Roma to the core, 2354, 2477: «Снипет тоже перерисуй»); its little words are Russian on ru, English elsewhere.
const DRAWING: Record<string, (lang: string) => string> = { launch: (lang) => `/launch/scene-${lang === 'ru' ? 'ru' : 'en'}.webp` }
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: pageLang, slug } = await ctx.params, lang = snippetLang(pageLang)
  const page = branchChild(['(publicLayer)'], slug)
  if (!page) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang)
  const site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), DRAWING[slug]?.(lang) ?? `/starters/${slug}.jpg`)
}
