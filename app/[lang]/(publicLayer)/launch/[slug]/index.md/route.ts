import { markdownRoute } from '@/lib/aio/md-route'

// The page of a way for agents: the Markdown twin of /<lang>/launch/<slug>.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await ctx.params
  return markdownRoute(`/launch/${slug}`).GET(req, { params: Promise.resolve({ lang }) })
}
