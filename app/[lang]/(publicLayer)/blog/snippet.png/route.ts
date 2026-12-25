import { branchRoot, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// The blog root's social snippet (root step 1-3), drawn from its own words.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const { lang: pageLang } = await ctx.params, lang = snippetLang(pageLang)
  const page = branchRoot('(publicLayer)', 'blog')
  const site = brand().name
  const w = page ? wordsIn(page, lang) : null
  return snippetResponse(fillSite(w?.title, site) || site, fillSite(w?.description, site), '/architecture/main/zero-token-architecture.webp')
}
