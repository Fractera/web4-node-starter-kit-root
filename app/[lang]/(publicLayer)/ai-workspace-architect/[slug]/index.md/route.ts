import { markdownRoute } from '@/lib/aio/md-route'

// A nested page of the architecture for agents (the Markdown twin of /<lang>/ai-workspace-architect/<slug>, root 1-69).
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(req: Request, ctx: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await ctx.params
  return markdownRoute(`/ai-workspace-architect/${slug}`).GET(req, { params: Promise.resolve({ lang }) })
}
