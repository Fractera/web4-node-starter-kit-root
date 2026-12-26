import { branchChild, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'
import { idOfSlug, LAUNCH_BRANCH, WAYS } from '../../../_widgets/static/widget-static-launch/ways'

// The snippet of the page of a way: its own title and the picture of its short screen on «Launch» (Roma to the core, 2120, 2596).
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: pageLang, slug } = await ctx.params, lang = snippetLang(pageLang)
  const page = branchChild(LAUNCH_BRANCH, slug), id = idOfSlug(slug)
  if (!page || !id) return new Response('Not found', { status: 404 })
  const w = wordsIn(page, lang), site = brand().name
  return snippetResponse(fillSite(w.title, site), fillSite(w.description, site), `/launch/launch-${WAYS.find((x) => x.id === id)?.shot ?? 'phone'}.webp`)
}
