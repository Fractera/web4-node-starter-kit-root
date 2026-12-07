import { startersMarkdownResponse } from '../../../_libs/starters-page'

// The Markdown twin of /<lang>/starters/<section>/<slug> (root step 1-4).
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; section: string; slug: string }> }) {
  return startersMarkdownResponse(await ctx.params)
}
