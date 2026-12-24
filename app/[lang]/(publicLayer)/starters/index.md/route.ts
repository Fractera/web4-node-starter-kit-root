import { hubMarkdown } from '../../_widgets/static/widget-static-starters/markdown'
import { startersMarkdown } from '../_libs/markdown'
import { resolveStarters } from '../_libs/resolve'

// The Markdown twin of /<lang>/starters: the seventeen starters of the project (Roma to the core, 1977), then the first page of the store's list (root step 1-4).
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const { lang } = await ctx.params
  const view = await resolveStarters(lang, []).catch(() => null)
  const store = view?.kind === 'list' && view.starters.length ? startersMarkdown(lang, view).replace(/^# /, '## ') : ''
  return new Response(`${hubMarkdown(lang)}\n${store}`.trim() + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
