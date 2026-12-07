import type { ReactNode } from 'react'
import { BlogList } from './static/widget-static-blog-list'

// The blog branch's widgets (root step 1-3). `widget-static-blog-figure` is drawn by the post route with the post's own picture
// (`[slug]/page.tsx`); it stands here so a post's body may name it, and draws nothing outside a post.
export const WIDGETS: Record<string, (lang: string) => ReactNode> = {
  'widget-static-blog-list': (lang) => <BlogList lang={lang} />,
  'widget-static-blog-figure': () => null,
}
