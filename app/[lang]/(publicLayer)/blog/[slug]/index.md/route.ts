import { markdownRoute } from '@/lib/aio/md-route'

// A post for agents (markdown twin of /<lang>/blog/<slug>, root step 1-3).
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await ctx.params
  return markdownRoute(`/blog/${slug}`).GET(req, { params: Promise.resolve({ lang }) })
}
