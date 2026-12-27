import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// Сниппет любого ребёнка публичной ветки (шаг узла 458-3): рисуется при первом запросе, 5 минут готовый — как сама страница.
// Projects and Geochron carry the drawing of their starter (Roma to the core, 2120); «Web4-A2A» shows three houses of agents until its own drawing comes (2618); a page of the law has none and keeps the bare card.
const DRAWING: Record<string, string> = { 'web4-a2a': '/launch/launch-agent.webp', 'ai-agent-affiliate-program': '/launch/launch-first.webp' }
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
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), DRAWING[slug] ?? `/starters/${slug}.jpg`)
}
