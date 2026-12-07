import 'server-only'
import type { Metadata } from 'next'
import { brand } from '@/lib/brand'
import { INDEXED_LANGUAGES, SUPPORTED_LANGUAGES } from '@/config/translations/translations.config'
import type { View } from './resolve'
import { fill, startersWords } from './words'

// Metadata of a starters page (root step 1-4). Every page is its own canonical (a list page 2 is not page 1); a list is offered in
// every indexed language (its chrome is translated); a starter only in the languages the store wrote it in — the rest `noindex`.
export function startersMetadata(lang: string, view: View): Metadata {
  const w = startersWords(lang)
  const site = brand().name
  if (view.kind === 'starter') {
    const s = view.starter
    const indexable = INDEXED_LANGUAGES.includes(lang) && s.langs.includes(lang)
    return {
      title: { absolute: `${s.title} | ${w.title} | ${site}` },
      description: s.summary,
      robots: { index: indexable, follow: true },
      openGraph: { title: s.title, description: s.summary, url: `${brand().siteUrl}/${lang}${view.subPath}`, type: 'website' },
    }
  }
  const head = view.section ? view.section.title : w.title
  const title = view.page > 1 ? `${head} — ${fill(w.page, { n: view.page })}` : head
  const description = view.section ? view.section.description || fill(w.sectionDescription, { section: view.section.title }) : w.description
  return {
    title: { absolute: `${title} | ${site}` },
    description,
    robots: { index: INDEXED_LANGUAGES.includes(lang) && view.total > 0, follow: true },
    openGraph: { title, description, url: `${brand().siteUrl}/${lang}${view.subPath}`, type: 'website' },
  }
}

/** The languages a starters page really exists in — its hreflang set (the page file passes it to `buildAlternates`). */
export function startersLanguages(view: View): string[] {
  return view.kind === 'starter' ? SUPPORTED_LANGUAGES.filter((l) => view.starter.langs.includes(l)) : [...SUPPORTED_LANGUAGES]
}
