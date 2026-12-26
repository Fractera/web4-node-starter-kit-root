import '@fontsource-variable/source-serif-4/wght.css'
import { notFound } from 'next/navigation'
import { createContentPage } from '@/lib/content/create-content-page'
import { branchChild, branchChildren, wordsIn, type TreePage } from '@/lib/page-tree'
import { BUILDING, buildingHref } from '@/lib/menu/own-pages'
import { buildingWords, secondWord } from '../../_widgets/static/widget-static-next-pages/words'
import { StartActions } from '../../_widgets/static/widget-static-next-pages/start-actions'
import { REPO } from '../../_widgets/static/widget-static-architecture/parts'
import { Soon } from '../../_widgets/static/widget-static-building'
import { PARTS } from '../../_widgets/static/widget-static-building/parts'
import s from '../../ai-workspace-architect/_components/document.module.css'
import { snippetPath } from '@/lib/snippet/page-snippet'

// The documents of the page «Building» (Roma to the core, Telegram 2079, 2026-12-25): one route for every folder ../_pages/<slug>/, in the look of the documents of the
// architecture. The button «Read more» appears under a part by itself once the folder of that part stands here; a thing still to come says so at the foot.
const BRANCH = ['(publicLayer)', BUILDING]

function build(page: TreePage) {
  const subPath = `/${BUILDING}/${page.slug}`, all = branchChildren(...BRANCH), after = all[all.findIndex((p) => p.slug === page.slug) + 1], soon = PARTS.some((p) => p.slug === page.slug && p.soon)
  return createContentPage({
    data: { overrides: page.overrides, meta: page.meta },
    meta: { subPath, ogImage: snippetPath(subPath) },
    slots: (lang) => ({ headerActions: <StartActions lang={lang} second={{ label: secondWord('building', lang), href: buildingHref(lang) }} />, beforeBack: <>{soon ? <Soon lang={lang} paper /> : null}<StartActions lang={lang} foot /></> }),
    resolve: (lang) => { const w = wordsIn(page, lang); return { ...w, keywords: w.keywords ?? '' } },
    chrome: (lang, c) => ({
      breadcrumbs: [{ label: buildingWords(lang).name, href: buildingHref(lang) }, { label: c.title }],
      backHref: buildingHref(lang),
      backLabel: buildingWords(lang).name,
      ...(after ? { next: { href: `/${lang}/${BUILDING}/${after.slug}`, label: lang === 'ru' ? 'Следующая часть' : 'Next part', title: wordsIn(after, lang).title } } : {}),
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
    <div data-block="bd090" data-page={`/${lang}/${BUILDING}/${slug}`} className={s.paper}>
      <Content params={Promise.resolve({ lang })} />
    </div>
  )
}
