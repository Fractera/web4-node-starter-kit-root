// @part content-cover-cards — the cards of a list with covers: a featured card (cover left, words right) and a row card (a 4:3 cover left)
// Born in root step 1-7 (Roma 1181: «the starters mirror the blog»): the blog's list and the starters' list draw the same cards, so the
// look lives here once. The route gives the cover (a picture or a drawn placeholder), the words and the meta line; the card is a link.
import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { H2, H3, P, Small } from '@/components/ui/typography'

/** The class of a cover picture inside these cards: fills the box, dims a little until the card is hovered. */
export const coverImageClass = 'h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100'

type Card = {
  href: string
  /** The cover: a `StaticImage` with `fill`, or a drawn placeholder filling its box. */
  cover: ReactNode
  title: string
  excerpt: string
  /** The meta line — a date, a reading time, a price — already joined by the route. */
  meta: ReactNode
  'data-block'?: string
}

export function FeaturedCoverCard({ badge, tags = [], cta, ...c }: Card & { badge: string; tags?: string[]; cta: string }) {
  return (
    <Link
      data-block={c['data-block'] ?? 'ccc01'}
      href={c.href}
      className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-border transition-colors hover:border-foreground/30 md:grid-cols-2"
    >
      <div data-block="ccc02" className="relative aspect-video overflow-hidden bg-muted md:aspect-auto md:min-h-72">
        {c.cover}
        <Badge data-block="ccc03" className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold">{badge}</Badge>
      </div>
      <div data-block="ccc04" className="flex flex-col gap-4 p-8 md:p-10">
        {tags.length > 0 ? (
          <div data-block="ccc05" className="flex flex-wrap items-center gap-2">
            {tags.map((t) => (
              <Badge data-block="ccc06" key={t} variant="outline" className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">{t}</Badge>
            ))}
          </div>
        ) : null}
        <H2 data-block="ccc07">{c.title}</H2>
        <P data-block="ccc08">{c.excerpt}</P>
        <div data-block="ccc09" className="mt-auto flex items-center gap-3 pt-2 text-sm text-muted-foreground">
          {c.meta}
          <span data-block="ccc10" className="ml-auto inline-flex items-center gap-1.5 font-medium text-primary">
            {cta}
            <ArrowRight className="size-3.5" strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function CoverRowCard(c: Card) {
  return (
    <Link
      data-block={c['data-block'] ?? 'ccc11'}
      href={c.href}
      className="group grid grid-cols-[8rem_1fr] items-stretch gap-4 overflow-hidden rounded-2xl border border-border transition-colors hover:border-foreground/30 sm:grid-cols-[12rem_1fr] sm:gap-6"
    >
      {/* A fixed 4:3 cover on the left keeps every card the same height at any width. */}
      <div data-block="ccc12" className="relative aspect-[4/3] overflow-hidden bg-muted">{c.cover}</div>
      <div data-block="ccc13" className="flex min-w-0 flex-col gap-1.5 py-3 pr-5 sm:gap-2 sm:py-4 sm:pr-6">
        <H3 data-block="ccc14" variant="ui" className="line-clamp-1">{c.title}</H3>
        <Small data-block="ccc15" className="line-clamp-2">{c.excerpt}</Small>
        <div data-block="ccc16" className="mt-auto flex items-center gap-2 pt-1 text-xs text-muted-foreground">{c.meta}</div>
      </div>
    </Link>
  )
}
