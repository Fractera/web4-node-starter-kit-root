import { notFound } from 'next/navigation'
import { createContentPost } from '@/lib/content/create-content-post'
import { author } from '@/lib/author'
import { PostFigure, PostHero } from '../_components/post-hero'
import { StartActions } from '../../_widgets/static/widget-static-next-pages/start-actions'
import { secondWord } from '../../_widgets/static/widget-static-next-pages/words'
import { blogUi, postOf, postWords, type Post } from '../_libs/posts'

// A post of the blog: one route for every folder ../_pages/<slug>/ (root step 1-3), drawn on its first visit and kept for 5 minutes.
// The post engine is the element's own `createContentPost` (BlogPosting structured data, the date, the reading time, the hero, the FAQ).
/** The h2 a widget of the body stands under. */
function headingOf(body: readonly unknown[], widget: string): string | undefined {
  const list = body as readonly { kind?: string; text?: string }[], at = list.findIndex((b) => b.kind === widget)
  return list.slice(0, Math.max(at, 0)).findLast((b) => b.kind === 'text-h2')?.text
}

/** What a search engine and a messenger show: whole sentences while they fit in 180 characters (a post's own description runs to 459). */
function brief(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text]
  let out = sentences[0]
  for (const s of sentences.slice(1)) { if ((out + s).trim().length > 180) break; out += s }
  return out.trim()
}

function postRoute(post: Post) {
  return createContentPost({
    format: 'blog',
    subPath: `/blog/${post.slug}`,
    data: { overrides: post.page.overrides, meta: post.page.meta },
    resolve: (lang) => {
      const w = postWords(post, lang)
      return {
        title: w.title,
        subtitle: w.subtitle,
        description: brief(w.description),
        keywords: w.keywords,
        tags: post.meta.tags,
        date: post.meta.date,
        readingMinutes: post.meta.readingMinutes,
        authorName: author().name || undefined,
        body: w.body,
        faq: w.faq,
        ogImage: post.meta.ogImage,
        inLanguage: lang,
        hero: <><StartActions lang={lang} second={{ label: secondWord('posts', lang), href: `/${lang}/blog` }} /><PostHero meta={post.meta} caption={w.heroCaption} label={blogUi(lang).watch} lang={lang} /></>,
      }
    },
    afterBody: (lang) => <StartActions lang={lang} foot />,
    widgets: { 'widget-static-blog-figure': (lang) => { const w = postWords(post, lang); return <PostFigure figure={w.figure} heading={headingOf(w.body, 'widget-static-blog-figure') ?? w.title} /> } },
    chrome: (lang, p) => ({
      breadcrumbs: [{ label: blogUi(lang).crumb, href: `/${lang}/blog` }, { label: p.title }],
      backHref: `/${lang}/blog`,
      backLabel: blogUi(lang).back,
    }),
    titleSuffix: (lang) => blogUi(lang).suffix,
    minLabel: (lang) => blogUi(lang).minRead,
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
  const post = postOf(slug)
  if (!post) return {}
  return postRoute(post).generateMetadata({ params: Promise.resolve({ lang }) })
}

export default async function Page({ params }: Params) {
  const { lang, slug } = await params
  const post = postOf(slug)
  if (!post) notFound()
  const Route = postRoute(post).Page
  return <Route params={Promise.resolve({ lang })} />
}
