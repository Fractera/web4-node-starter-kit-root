import { markdownRoute } from '@/lib/aio/md-route'
import { starterDoc } from '../../_libs/starter-doc'
import { startersMarkdownResponse } from '../../_libs/starters-page'

// The Markdown twin of /<lang>/starters/<section> (root step 1-4).
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(req: Request, ctx: { params: Promise<{ lang: string; section: string }> }) {
  const p = await ctx.params
  if (starterDoc(p.section)) return markdownRoute(`/starters/${p.section}`).GET(req, { params: Promise.resolve({ lang: p.lang }) })
  return startersMarkdownResponse(p)
}
