import 'server-only'
import '@fontsource-variable/source-serif-4/wght.css'
import '@fontsource-variable/geologica/wght.css'
import type { Metadata } from 'next'
import { createContentPage } from '@/lib/content/create-content-page'
import { branchChild, branchChildren, wordsIn, type TreePage } from '@/lib/page-tree'
import { startersHref } from '@/lib/menu/own-pages'
import { pictureAlt } from '@/lib/picture-alt'
import { cn } from '@/lib/utils'
import { Chip, ChipDefs } from '../../_widgets/static/widget-static-starters/chip'
import { GIT, HUB_BRANCH, PARTS } from '../../_widgets/static/widget-static-starters/parts'
import chip from '../../_widgets/static/widget-static-starters/starters.module.css'
import { StartActions } from '../../_widgets/static/widget-static-next-pages/start-actions'
import { secondWord } from '../../_widgets/static/widget-static-next-pages/words'
import { hubWords } from '../../_widgets/static/widget-static-starters/words'
import paper from '../../ai-workspace-architect/_components/document.module.css'
import s from '../_components/starter-doc.module.css'
import { startersWords } from './words'
import { snippetPath } from '@/lib/snippet/page-snippet'

// THE PAGE OF ONE STARTER, /<lang>/starters/<slug> (Roma to the core, Telegram 1977, 1987, 2026-12-24): a folder of words starters/_pages/<slug>/, the look of the documents of the
// architecture, its chip as the one picture. The address has the shape of a section of the store, so `[section]/page.tsx` asks here first; no section of the store carries such a slug.
export const starterDoc = (slug: string): TreePage | null => branchChild(HUB_BRANCH, slug) ?? null

export const starterSlugs = (): string[] => branchChildren(...HUB_BRANCH).map((p) => p.slug)

function Cover({ slug, lang, title }: { slug: string; lang: string; title: string }) {
  const part = PARTS.find((p) => p.slug === slug)
  if (!part) return null
  const t = hubWords(lang).parts[part.id]
  return (
    <div data-block="sd001" className={s.cover}>
      <ChipDefs />
      <Chip id={part.id} name={t.name} hue={part.hue} label={pictureAlt(title)} slot={'slot' in t ? t.slot : undefined} className={cn(chip.chip, s.chip)} />
    </div>
  )
}

const NEXT: Record<string, string> = { en: 'Next starter', ru: 'Следующий стартер', de: 'Nächster Starter', es: 'Siguiente starter', fr: 'Starter suivant', it: 'Prossimo starter', pt: 'Próximo starter', tr: 'Sonraki paket', zh: '下一个启动包' }

function build(page: TreePage) {
  const subPath = `/starters/${page.slug}`, all = branchChildren(...HUB_BRANCH), after = all[all.findIndex((p) => p.slug === page.slug) + 1]
  const part = PARTS.find((p) => p.slug === page.slug), name = part?.repo // none — the starter has no public repository: no button of its code, no SoftwareSourceCode
  const repo = part?.guide && name ? GIT + name : undefined // a starter with a site of its own (Roma, 2948): «Guide» leads there, «Code on GitHub» to its repository
  const second = (lang: string) => (part?.guide ? { label: secondWord('guide', lang), href: part.guide } : name ? { label: secondWord('code', lang), href: GIT + name } : undefined)
  return createContentPage({
    data: { overrides: page.overrides, meta: page.meta },
    meta: { subPath, ogImage: snippetPath(subPath), ...(name ? { sourceCode: { id: `Fractera/${name}`, codeRepository: GIT + name, license: 'MIT', category: 'Self-hosted microservice for AI agents and apps' } } : {}) },
    slots: (lang) => ({ headerActions: <StartActions lang={lang} second={second(lang)} repo={repo} />, beforeBack: <StartActions lang={lang} repo={repo} foot /> }),
    resolve: (lang) => { const w = wordsIn(page, lang); return { ...w, keywords: w.keywords ?? '' } },
    hero: (lang) => <Cover slug={page.slug} lang={lang} title={wordsIn(page, lang).title} />,
    chrome: (lang, c) => ({
      breadcrumbs: [{ label: startersWords(lang).crumb, href: startersHref(lang) }, { label: c.title }],
      backHref: startersHref(lang),
      backLabel: startersWords(lang).crumb,
      ...(after ? { next: { href: `/${lang}/starters/${after.slug}`, label: NEXT[lang] ?? NEXT.en, title: wordsIn(after, lang).title } } : {}),
    }),
  })
}

export const starterDocMeta = (page: TreePage, lang: string): Promise<Metadata> => build(page).generateMetadata({ params: Promise.resolve({ lang }) })

export function StarterDoc({ page, lang }: { page: TreePage; lang: string }) {
  const Content = build(page).Page
  return <div data-block="sd002" data-page={`/${lang}/starters/${page.slug}`} className={paper.paper}><Content params={Promise.resolve({ lang })} /></div>
}
