import { startersMarkdownResponse } from './../_libs/starters-page'

// The Markdown twin of /<lang>/starters — every starter, newest first, page 1 (root step 1-4).
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  return startersMarkdownResponse(await ctx.params)
}
