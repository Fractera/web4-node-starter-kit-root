import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'
import { postOf, postWords } from '../../_libs/posts'

// A post's social snippet (root step 1-3); a post with its own picture (`meta.post.ogImage`) shows that one instead.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: pageLang, slug } = await ctx.params, lang = snippetLang(pageLang)
  const post = postOf(slug)
  if (!post) return new Response('Not found', { status: 404 })
  const w = postWords(post, lang)
  const site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site))
}
