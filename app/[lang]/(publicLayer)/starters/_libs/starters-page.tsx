import 'server-only'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { StarterPage, StartersList } from '../_components/starters-view'
import { startersLanguages, startersMetadata } from './meta'
import { startersMarkdown } from './markdown'
import { resolveStarters } from './resolve'
import { canFrame } from './frame'
import { StarterStoreDown } from '@/lib/starters/store'

// ONE TEMPLATE FOR EVERY STARTERS ADDRESS (root step 1-4). The five route files (`starters/`, `page/[n]`, `[section]`,
// `[section]/page/[n]`, `[section]/[slug]`) only turn their parameters into a path; `resolve.ts` says what the path is. Separate files
// and not one catch-all, because each address needs its Markdown twin `index.md` and a catch-all segment cannot have children.
export type StartersParams = { lang: string; n?: string; section?: string; slug?: string }

export function pathOf(p: StartersParams): string[] {
  if (p.section && p.slug) return [p.section, p.slug]
  if (p.section && p.n) return [p.section, 'page', p.n]
  if (p.section) return [p.section]
  if (p.n) return ['page', p.n]
  return []
}

/** The page's metadata without its alternates, its own address and the languages it exists in — the page file builds the alternates. */
export async function startersPageMeta(p: StartersParams): Promise<{ metadata: Metadata; subPath: string; langs: string[] } | null> {
  const view = await resolveStarters(p.lang, pathOf(p))
  return view ? { metadata: startersMetadata(p.lang, view), subPath: view.subPath, langs: startersLanguages(view) } : null
}

export async function StartersRoute(p: StartersParams) {
  const view = await resolveStarters(p.lang, pathOf(p))
  if (!view) notFound()
  if (view.kind === 'starter') return <StarterPage view={view} lang={p.lang} framed={await canFrame(view.starter.page)} />
  return <StartersList view={view} lang={p.lang} />
}

export async function startersMarkdownResponse(p: StartersParams): Promise<Response> {
  // The store down with nothing held (root step 1-9): 503 that nobody caches, never a 404.
  const view = await resolveStarters(p.lang, pathOf(p)).catch((e: unknown) => {
    if (e instanceof StarterStoreDown) return 'down' as const
    throw e
  })
  if (view === 'down') return new Response('The starters store is unavailable, try again in a minute', { status: 503, headers: { 'Retry-After': '60', 'Cache-Control': 'no-store' } })
  if (!view) return new Response('Not found', { status: 404 })
  return new Response(startersMarkdown(p.lang, view), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
