import '@fontsource-variable/geologica/wght.css'
import type { CSSProperties } from 'react'
import { notFound } from 'next/navigation'
import { createContentPage } from '@/lib/content/create-content-page'
import { branchChild, branchChildren, wordsIn, type TreePage } from '@/lib/page-tree'
import { nextWords } from '../../_widgets/static/widget-static-next-pages/words'
import { ShowcaseAddSkill } from '../_components/showcase-add-skill.server'
import { ShowcaseCtaEnd, ShowcaseCtaTop } from '../_components/showcase-cta.server'
import { snippetPath } from '@/lib/snippet/page-snippet'

// The nested pages of Design (root 1-63; Roma to the core, Telegram 1732, 2026-12-24): one route for every folder ../_pages/<slug>/, copied one to one from
// design.fractera.ai by the core's script (data/main-agent/pages-port/port.mjs design). /<lang>/design itself is a child of the public branch ([slug]).
const BRANCH = ['(publicLayer)', 'design']
// the fonts of its own site: this one's texts are JetBrains Mono
const LOOK = { '--font-body': '"Geologica Variable"', '--font-heading': '"Geologica Variable"', '--heading-weight': 740, fontWeight: 350 } as CSSProperties

function build(page: TreePage) {
  const subPath = `/design/${page.slug}`, all = branchChildren(...BRANCH), after = all[(all.findIndex((p) => p.slug === page.slug) + 1) % all.length]
  return createContentPage({
    data: { overrides: page.overrides, meta: page.meta },
    meta: { subPath, ogImage: page.meta.ogImage ?? snippetPath(subPath), heroImage: page.meta.heroImage, heroAlt: page.meta.heroAlt, sourceCode: page.meta.sourceCode },
    resolve: (lang) => { const w = wordsIn(page, lang); return { ...w, keywords: w.keywords ?? '' } },
    chrome: (lang, c) => ({
      breadcrumbs: [{ label: nextWords(lang).cards.design.name, href: `/${lang}/design` }, { label: c.title }],
      backHref: `/${lang}/design`,
      backLabel: nextWords(lang).cards.design.name,
      ...(after && after.slug !== page.slug ? { next: { href: `/${lang}/design/${after.slug}`, label: lang === 'ru' ? 'Следующий навык' : 'Next skill', title: wordsIn(after, lang).title } } : {}),
    }),
    slots: (lang) => ({ headerActions: <ShowcaseCtaTop lang={lang} />, beforeFaq: <ShowcaseAddSkill lang={lang} />, beforeBack: <ShowcaseCtaEnd lang={lang} /> }),
  })
}

type Params = { params: Promise<{ lang: string; slug: string }> }

export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params) {
  const { lang, slug } = await params
  const page = branchChild(BRANCH, slug)
  return page ? build(page).generateMetadata({ params: Promise.resolve({ lang }) }) : {}
}

export default async function Page({ params }: Params) {
  const { lang, slug } = await params
  const page = branchChild(BRANCH, slug)
  if (!page) notFound()
  const Content = build(page).Page
  return (
    <div data-block="ds001" data-page={`/${lang}/design/${slug}`} className="contents font-sans" style={LOOK}>
      <Content params={Promise.resolve({ lang })} />
    </div>
  )
}
