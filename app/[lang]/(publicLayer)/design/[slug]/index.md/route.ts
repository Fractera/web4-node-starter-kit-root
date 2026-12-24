import { markdownRoute } from '@/lib/aio/md-route'

// A page of a design skill for agents (the Markdown twin of /<lang>/design/<slug>, root 1-63).
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await ctx.params
  return markdownRoute(`/design/${slug}`).GET(req, { params: Promise.resolve({ lang }) })
}
