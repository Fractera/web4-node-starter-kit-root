import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, ownSnippet, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// The snippet of the page «Building»; the same reason as beside index.md.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const { lang: pageLang } = await ctx.params, lang = snippetLang(pageLang)
  const own = ownSnippet('building', lang)
  if (own) return own
  const page = branchChild(['(publicLayer)'], 'ai-agents-for-websites-and-apps')
  if (!page) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang), site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), '/building/main/foundation.webp')
}
