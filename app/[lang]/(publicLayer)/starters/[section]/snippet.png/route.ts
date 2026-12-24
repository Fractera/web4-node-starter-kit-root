import fs from 'node:fs'
import path from 'node:path'
import { elementRoot, wordsIn } from '@/lib/page-tree'
import { snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'
import { starterDoc } from '../../_libs/starter-doc'

// The snippet of a starter's own page: the cover of its repository (public/starters/<slug>.jpg, 1200×630, Roma to the core, 1987), in English; in the other languages and where no cover stands — the drawn one with the title of that language.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string; section: string }> }) {
  const { lang: pageLang, section } = await ctx.params, lang = snippetLang(pageLang), page = starterDoc(section)
  if (!page) return new Response('Not found', { status: 404 })
  const own = path.join(elementRoot(), 'public', 'starters', `${page.slug}.jpg`)
  if (lang === 'en' && fs.existsSync(own)) return new Response(new Uint8Array(fs.readFileSync(own)), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400' } })
  const w = wordsIn(page, lang)
  return snippetResponse(w.title, w.description)
}
