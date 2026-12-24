import fs from 'node:fs'
import path from 'node:path'
import { branchRoot, elementRoot, wordsIn } from '@/lib/page-tree'
import { brand } from '@/lib/brand'
import { fillSite, snippetLang, snippetResponse } from '@/lib/snippet/page-snippet'

// Сниппет главной (шаг узла 458-3): заголовок главной, а пуст он — имя сайта; рисуется при первом запросе.
// The home's own picture first (Roma, Telegram 1133, 2026-12-21: «сделай снипет вот такой» — the first screen itself, its words and
// the two phones): `public/home/snippet/<lang>.png`, 1200×630, shot from the live page per language; a language without its picture
// gets the drawn snippet.
export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const { lang: pageLang } = await ctx.params, lang = snippetLang(pageLang)
  if (/^[a-z]{2}$/.test(lang)) {
    const own = path.join(elementRoot(), 'public', 'home', 'snippet', `${lang}.png`)
    if (fs.existsSync(own)) {
      return new Response(new Uint8Array(fs.readFileSync(own)), {
        headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400' },
      })
    }
  }
  const page = branchRoot('(publicLayer)')
  const site = brand().name
  const w = page ? wordsIn(page, lang) : null
  return snippetResponse(fillSite(w?.title, site) || site, fillSite(w?.description, site))
}
