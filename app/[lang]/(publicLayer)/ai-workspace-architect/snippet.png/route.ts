import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// The snippet of the page «Architecture» (root 1-69), its nested pages have their own (1-70): the folder ai-workspace-architect/ takes this address away from [slug]/snippet.png.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const { lang: pageLang } = await ctx.params, lang = snippetLang(pageLang)
  const page = branchChild(['(publicLayer)'], 'ai-workspace-architect')
  if (!page) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang), site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), '/architecture/main/microservices-for-ai-agents.webp')
}
