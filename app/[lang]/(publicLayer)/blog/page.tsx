import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildAlternates, urlFor } from '@/lib/seo/alternates'
import { alternatesLanguages, isIndexable } from '@/lib/seo/translation-state'
import { brand } from '@/lib/brand'
import { branchRoot, wordsIn } from '@/lib/page-tree'
import { snippetPath } from '@/lib/snippet/page-snippet'
import { PageHeader } from '@/components/content-page/page-header.server'
import { PageShell } from '@/components/content-page/page-shell'
import { BlogList } from './_widgets/static/widget-static-blog-list'
import { StartActions } from '../_widgets/static/widget-static-next-pages/start-actions'
import { secondWord } from '../_widgets/static/widget-static-next-pages/words'
import { allPosts, BLOG, blogUi } from './_libs/posts'

// The blog's index — /<lang>/blog, restored as the core's blog drew it (c3885c84, `blog/_components/index.tsx`; root step 1-3, Roma,
// Telegram 1161): the shared shell, the header with its crumb, «Building in loops» and the intro, then the list of posts with covers.
// The words of the page (meta title and description) — ./_data/<lang>.json; posts — ./_pages/<slug>/, drawn by ./[slug].
export const revalidate = 300

type Params = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params
  const page = branchRoot(...BLOG)
  if (!page) return {}
  const w = wordsIn(page, lang), image = snippetPath('/blog').replace('{lang}', lang)
  return {
    title: w.title,
    description: w.description,
    alternates: buildAlternates(lang, '/blog', alternatesLanguages(lang, page)),
    robots: { index: isIndexable(lang, page), follow: true },
    openGraph: { title: w.title, description: w.description, siteName: brand().name, locale: lang, url: urlFor(lang, '/blog'), images: [{ url: image, width: 1200, height: 630, alt: w.title }] },
    twitter: { card: 'summary_large_image', title: w.title, description: w.description, images: [image] },
  }
}

export default async function BlogIndex({ params }: Params) {
  const { lang } = await params
  const page = branchRoot(...BLOG)
  if (!page) notFound()
  const ui = blogUi(lang), latest = allPosts()[0]
  return (
    <PageShell className="flex flex-col gap-12">
      <div data-block="bli01">
        <PageHeader lang={lang} breadcrumbs={[{ label: ui.crumb }]} title={ui.indexTitle} subtitle={wordsIn(page, lang).description} />
        <div data-block="bli02" className="mt-6"><StartActions lang={lang} second={latest ? { label: secondWord('latest', lang), href: `/${lang}/blog/${latest.slug}` } : undefined} /></div>
      </div>
      <BlogList lang={lang} />
      <StartActions lang={lang} foot />
    </PageShell>
  )
}
