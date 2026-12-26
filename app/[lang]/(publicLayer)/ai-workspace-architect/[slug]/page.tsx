import '@fontsource-variable/source-serif-4/wght.css'
import { notFound } from 'next/navigation'
import { createContentPage } from '@/lib/content/create-content-page'
import { branchChild, branchChildren, wordsIn, type TreePage } from '@/lib/page-tree'
import { ARCHITECTURE, architectureHref } from '@/lib/menu/own-pages'
import { architectureWords, secondWord } from '../../_widgets/static/widget-static-next-pages/words'
import { StartActions } from '../../_widgets/static/widget-static-next-pages/start-actions'
import { REPO } from '../../_widgets/static/widget-static-architecture/parts'
import s from '../_components/document.module.css'
import { snippetPath } from '@/lib/snippet/page-snippet'

// The nested pages of the architecture (root 1-69; Roma to the core, Telegram 1753, 1771, 1795, 2026-12-24): one route for every folder ../_pages/<slug>/, a document each,
// in one look (../_components/document.module.css). /<lang>/ai-workspace-architect itself is a child of the public branch ([slug]); its button «Read more» appears
// under a part by itself once the folder of that part stands here.
const BRANCH = ['(publicLayer)', ARCHITECTURE]

function build(page: TreePage) {
  const subPath = `/${ARCHITECTURE}/${page.slug}`, all = branchChildren(...BRANCH), after = all[all.findIndex((p) => p.slug === page.slug) + 1]
  return createContentPage({
    data: { overrides: page.overrides, meta: page.meta },
    meta: { subPath, ogImage: snippetPath(subPath) },
    slots: (lang) => ({ headerActions: <StartActions lang={lang} second={{ label: secondWord('architecture', lang), href: architectureHref(lang) }} />, beforeBack: <StartActions lang={lang} foot /> }),
    resolve: (lang) => { const w = wordsIn(page, lang); return { ...w, keywords: w.keywords ?? '' } },
    chrome: (lang, c) => ({
      breadcrumbs: [{ label: architectureWords(lang).name, href: architectureHref(lang) }, { label: c.title }],
      backHref: architectureHref(lang),
      backLabel: architectureWords(lang).name,
      ...(after ? { next: { href: `/${lang}/${ARCHITECTURE}/${after.slug}`, label: lang === 'ru' ? 'Следующая часть' : 'Next part', title: wordsIn(after, lang).title } } : {}),
    }),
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
    <div data-block="ad001" data-page={`/${lang}/${ARCHITECTURE}/${slug}`} className={s.paper}>
      <Content params={Promise.resolve({ lang })} />
    </div>
  )
}
