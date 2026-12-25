import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { PARTS } from '../../../_widgets/static/widget-static-building/parts'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// The snippet of a document of the page «Building»: its own title.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: pageLang, slug } = await ctx.params, lang = snippetLang(pageLang)
  const page = branchChild(['(publicLayer)', 'ai-agents-for-websites-and-apps'], slug)
  if (!page) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang), site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), `/building/main/${PARTS.find((p) => p.slug === slug)?.id}.webp`)
}
