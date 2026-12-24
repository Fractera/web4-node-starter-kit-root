import { Image as ImageIcon } from 'lucide-react'
import { StaticImage } from '@/components/media/static-image.server'

// A FIGURE OF A DOCUMENT (root 1-69; Roma to the core, Telegram 1795, 2026-12-24). The place comes first, the picture later: without `src` it is one and the same quiet
// sheet with the caption under it, and the whole page is laid out already; what the picture shows (`alt`) is told there too (1822). What to draw is never written here: the order for a picture lives outside the page.
export type FigureProps = { itemKey?: string; caption: string; src?: string; alt?: string }

export function Figure({ caption, src, alt }: FigureProps) {
  return (
    <figure data-block="fg001" className="my-10">
      {src ? <StaticImage src={src} alt={alt ?? caption} sizes="(max-width: 48rem) 100vw, 46rem" className="h-auto w-full rounded-lg" /> : (
        <div data-block="fg002" {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })} className="grid aspect-video place-items-center rounded-lg border border-border bg-muted text-muted-foreground"><ImageIcon aria-hidden className="size-10" strokeWidth={1.25} /></div>
      )}
      <figcaption data-block="fg003" className="mt-3 text-sm leading-normal text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}

export { Figure as Section }
export type Shape = { caption: string; src?: string; alt?: string }
export { markdown } from './markdown'
