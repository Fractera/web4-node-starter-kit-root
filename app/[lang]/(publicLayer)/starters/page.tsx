import { brand } from '@/lib/brand'
import { INDEXED_LANGUAGES } from '@/config/translations/translations.config'
import { SKILL_PAGE_LANGS } from '@/lib/menu/own-pages'
import { BareShell } from '@/lib/branch-page'
import { buildAlternates } from '@/lib/seo/alternates'
import { StartersHub } from '../_widgets/static/widget-static-starters'
import { hubWords } from '../_widgets/static/widget-static-starters/words'
import { NextPages } from '../_widgets/static/widget-static-next-pages'
import { StarterCards } from './_components/starters-view'
import { resolveStarters } from './_libs/resolve'

// /<lang>/starters — the router of Fractera's own starters (Roma to the core, Telegram 1977, 1979, 2026-12-24), and under them the first page of the store's list, newest first
// (root step 1-4). The next pages of that list and its sections stay where they were (`_libs/starters-page.tsx`).
type Params = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Params) {
  const { lang } = await params
  const w = hubWords(lang), url = `${brand().siteUrl}/${lang}/starters`
  return {
    title: { absolute: `${w.title} | ${brand().name}` },
    description: w.description,
    keywords: w.keywords,
    robots: { index: INDEXED_LANGUAGES.includes(lang), follow: true },
    alternates: buildAlternates(lang, '/starters', [...SKILL_PAGE_LANGS]),
    openGraph: { title: w.title, description: w.description, url, type: 'website', images: [{ url: `${url}/snippet.png`, width: 1200, height: 630 }] },
  }
}

export default async function Page({ params }: Params) {
  const { lang } = await params
  // The store down with nothing held (root step 1-9): the page stands without that section, never an error.
  const view = await resolveStarters(lang, []).catch(() => null)
  const store = view?.kind === 'list' && view.starters.length ? <StarterCards view={view} lang={lang} priority={false} /> : null
  return <BareShell><StartersHub lang={lang} store={store} /><NextPages lang={lang} current="starters" /></BareShell>
}
