import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// The snippet of a nested page of the architecture: its own title, not the parent's (root 1-70; Roma to the core, Telegram 1822).
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: pageLang, slug } = await ctx.params, lang = snippetLang(pageLang)
  const page = branchChild(['(publicLayer)', 'ai-workspace-architect'], slug)
  if (!page) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang), site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), `/architecture/main/${slug}.webp`)
}
