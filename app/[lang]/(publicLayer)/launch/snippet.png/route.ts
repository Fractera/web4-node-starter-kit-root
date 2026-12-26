import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// The snippet of «Launch»: the scene of its own first screen, the last frame of its film, without callouts (Roma to the core, 2354, 2477: «Снипет тоже перерисуй»); its little words are Russian on ru,
// English elsewhere. The folder of the ways takes this address away from ../[slug].
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const lang = snippetLang((await ctx.params).lang), page = branchChild(['(publicLayer)'], 'launch')
  if (!page) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang), site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), `/launch/scene-${lang === 'ru' ? 'ru' : 'en'}.webp`)
}
