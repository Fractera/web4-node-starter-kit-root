import { snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'
import { hubWords } from '../../_widgets/static/widget-static-starters/words'

// The snippet of the page «Starters» (Roma to the core, 1977): the folder starters/ takes this address away from [slug]/snippet.png.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const w = hubWords(snippetLang((await ctx.params).lang))
  return snippetResponse(w.title, w.description, '/starters/core.jpg')
}
