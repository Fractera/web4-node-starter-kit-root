import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// Сниппет любого ребёнка публичной ветки (шаг узла 458-3): рисуется при первом запросе, 5 минут готовый — как сама страница.
// Projects and Geochron carry the drawing of their starter (Roma to the core, 2120); «Web4-A2A» shows a moment of its network (2664), its phones Russian on the Russian card and English on the others (2701); a page of the law has none and keeps the bare card.
const DRAWING: Record<string, string> = { 'ai-agent-affiliate-program': '/launch/launch-first.webp', about: '/about/co-founders.webp' }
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
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), (slug === 'web4-a2a' ? `/home/network/snippet-${lang === 'ru' ? 'ru' : 'en'}.webp` : DRAWING[slug]) ?? `/starters/${slug}.jpg`)
}
