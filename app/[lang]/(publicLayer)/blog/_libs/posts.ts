import 'server-only'
import { branchChild, branchChildren, wordsIn, type TreePage } from '@/lib/page-tree'
import type { FaqPair, PageItem } from '@/lib/content/page-items'

// THE BLOG'S POSTS — data folders `blog/_pages/<slug>/` (root step 1-3; the architect, 2026-12-07: «вернул блог»). Brought back from
// the core's blog deleted on 2026-09-18 (core commit c3885c84) at the same addresses `/<lang>/blog/<slug>`. A post's words — `<lang>.json`
// (title, subtitle, description, excerpt, body, faq, an optional `figure`); what is not translated — `meta.json` → `post`.

export const BLOG = ['(publicLayer)', 'blog']

export type PostMeta = {
  date: string
  readingMinutes: number
  tags: string[]
  heroVideo?: string
  heroPoster?: string
  heroAspect?: string
  heroCaptions?: string
  heroEmbed?: string
  heroWatch?: string
  heroTitle?: string
  ogImage?: string
}

export type PostWords = {
  title: string
  subtitle: string
  description: string
  excerpt: string
  keywords: string
  heroCaption?: string
  figure?: { src: string; alt: string; caption?: string }
  body: PageItem[]
  faq: FaqPair[]
}

export type Post = { slug: string; meta: PostMeta; page: TreePage }

function asPost(page: TreePage | null): Post | null {
  const meta = (page?.meta as { post?: PostMeta } | undefined)?.post
  return page && meta?.date ? { slug: page.slug, meta, page } : null
}

export function postOf(slug: string): Post | null {
  return slug.includes('/') ? null : asPost(branchChild(BLOG, slug))
}

/** Every post, newest first. */
export function allPosts(): Post[] {
  return branchChildren(...BLOG)
    .map(asPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date))
}

/** A post's words on a language: the translation over the English base, field by field. */
export function postWords(post: Post, lang: string): PostWords {
  const en = post.page.en as unknown as PostWords
  const own = (post.page.overrides[lang] ?? {}) as Partial<PostWords>
  const base = wordsIn(post.page, lang)
  return {
    ...en,
    ...own,
    body: base.body,
    faq: (own.faq ?? en.faq ?? []) as FaqPair[],
    keywords: base.keywords ?? '',
  }
}

// The index's words are the old blog's (c3885c84, `_data/<lang>.ts`): «Building in loops», «Featured», «Read».
export const BLOG_UI: Record<string, { indexTitle: string; featured: string; minRead: string; read: string; back: string; watch: string; crumb: string; suffix: string }> = {
  en: { indexTitle: 'Building in loops', featured: 'Featured', minRead: 'min read', read: 'Read', back: 'Back to all articles', watch: 'Watch the video', crumb: 'Blog', suffix: 'Blog' },
  ru: { indexTitle: 'Разработка циклами', featured: 'Избранное', minRead: 'мин чтения', read: 'Читать', back: 'Ко всем статьям', watch: 'Смотреть видео', crumb: 'Блог', suffix: 'Блог' },
  de: { indexTitle: 'In Loops bauen', featured: 'Empfohlen', minRead: 'Min. Lesezeit', read: 'Lesen', back: 'Zurück zu allen Artikeln', watch: 'Video ansehen', crumb: 'Blog', suffix: 'Blog' },
  es: { indexTitle: 'Construyendo en bucles', featured: 'Destacado', minRead: 'min de lectura', read: 'Leer', back: 'Volver a todos los artículos', watch: 'Ver el vídeo', crumb: 'Blog', suffix: 'Blog' },
  fr: { indexTitle: 'Construire en boucles', featured: 'À la une', minRead: 'min de lecture', read: 'Lire', back: 'Retour à tous les articles', watch: 'Regarder la vidéo', crumb: 'Blog', suffix: 'Blog' },
  it: { indexTitle: 'Costruire in loop', featured: 'In evidenza', minRead: 'min di lettura', read: 'Leggi', back: 'Torna a tutti gli articoli', watch: 'Guarda il video', crumb: 'Blog', suffix: 'Blog' },
  nl: { indexTitle: 'Bouwen in loops', featured: 'Uitgelicht', minRead: 'min. leestijd', read: 'Lees', back: 'Terug naar alle artikelen', watch: 'Bekijk de video', crumb: 'Blog', suffix: 'Blog' },
  pl: { indexTitle: 'Budowanie w pętlach', featured: 'Wyróżnione', minRead: 'min czytania', read: 'Czytaj', back: 'Powrót do wszystkich artykułów', watch: 'Obejrzyj wideo', crumb: 'Blog', suffix: 'Blog' },
  pt: { indexTitle: 'A construir em ciclos', featured: 'Destaque', minRead: 'min de leitura', read: 'Ler', back: 'Voltar a todos os artigos', watch: 'Ver o vídeo', crumb: 'Blog', suffix: 'Blog' },
  tr: { indexTitle: 'Döngülerle inşa etmek', featured: 'Öne çıkan', minRead: 'dk okuma', read: 'Oku', back: 'Tüm yazılara dön', watch: 'Videoyu izle', crumb: 'Blog', suffix: 'Blog' },
}

export const blogUi = (lang: string) => BLOG_UI[lang] ?? BLOG_UI.en
