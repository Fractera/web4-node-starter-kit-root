// @local — the starters' list and a starter's page (root step 1-4; redrawn in 1-7, Roma 1181: «the starters mirror the blog»). The list is
// the blog's list (`blog/_widgets/static/widget-static-blog-list`): a featured card with its cover, then cards with a 4:3 cover. A starter's
// page is root's own short header (crumbs, title, summary, price — the text search reads) and under it the author's own page, full width.
import { pictureAlt } from "@/lib/picture-alt"
import { ExternalLink } from 'lucide-react'
import { CoverRowCard, FeaturedCoverCard } from '@/components/content-page/cover-cards'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { P } from '@/components/ui/typography'
import { buttonVariants } from '@/components/ui/button'
import { PageShell } from '@/components/content-page/page-shell'
import { PageHeader } from '@/components/content-page/page-header.server'
import { cn } from '@/lib/utils'
import { priceText, type Starter } from '@/lib/starters/store'
import type { ListView, StarterView } from '../_libs/resolve'
import { fill, startersWords } from '../_libs/words'
import { StartActions } from '../../_widgets/static/widget-static-next-pages/start-actions'
import { secondWord } from '../../_widgets/static/widget-static-next-pages/words'
import { StarterCover } from './starter-cover'

const day = (iso: string, lang: string) =>
  iso ? new Date(iso).toLocaleDateString(lang, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : ''

const href = (lang: string, sub: string) => `/${lang}${sub}`
const pageHref = (lang: string, base: string, n: number) => href(lang, n === 1 ? base : `${base}/page/${n}`)
const starterHref = (lang: string, s: Starter) => href(lang, `/starters/${s.section}/${s.slug}`)

function Meta({ s, lang }: { s: Starter; lang: string }) {
  return (
    <>
      <time dateTime={s.listedAt}>{day(s.listedAt, lang)}</time>
      <span aria-hidden>·</span>
      <span className="tabular-nums">{priceText(s.price, startersWords(lang).free)}</span>
    </>
  )
}

/** The starters of one list page as cards: the lists of the store, and the section «from the store» at the foot of /<lang>/starters (Roma to the core, 1977). */
export function StarterCards({ view, lang, priority = true }: { view: ListView; lang: string; priority?: boolean }) {
  const w = startersWords(lang)
  const sectionTitle = (slug: string) => view.sections.find((x) => x.slug === slug)?.title ?? ''
  // Only the first page leads with a featured card, as the blog does; later pages are plain rows.
  const [featured, ...rest] = view.page === 1 ? view.starters : [undefined, ...view.starters]
  return (
    <div data-block="stl06" className="flex flex-col gap-12">
      {featured ? (
        <FeaturedCoverCard
          data-block="stl12"
          href={starterHref(lang, featured)}
          cover={<StarterCover slug={featured.slug} cover={featured.cover} alt={pictureAlt(featured.title)} priority={priority} sizes="(max-width: 768px) 100vw, 50vw" />}
          badge={w.featured}
          tags={sectionTitle(featured.section) ? [sectionTitle(featured.section)] : []}
          title={featured.title}
          excerpt={featured.summary}
          meta={<Meta s={featured} lang={lang} />}
          cta={w.more}
        />
      ) : null}
      {rest.length > 0 ? (
        <div data-block="stl22" className="flex flex-col gap-5">
          {rest.map((s) =>
            s ? (
              <CoverRowCard
                data-block="stc01"
                key={s.slug}
                href={starterHref(lang, s)}
                cover={<StarterCover slug={s.slug} cover={s.cover} alt={pictureAlt(s.title)} sizes="(max-width: 640px) 6rem, 12rem" />}
                title={s.title}
                excerpt={s.summary}
                meta={<Meta s={s} lang={lang} />}
              />
            ) : null,
          )}
        </div>
      ) : null}
    </div>
  )
}

export function StartersList({ view, lang }: { view: ListView; lang: string }) {
  const w = startersWords(lang)
  const title = view.section ? view.section.title : w.all
  const crumbs = [{ label: w.crumb, href: href(lang, '/starters') }, ...(view.section ? [{ label: view.section.title }] : [])]
  return (
    <PageShell className="flex flex-col gap-12">
      <div data-block="stl01">
        <PageHeader
          lang={lang}
          breadcrumbs={crumbs}
          title={view.page > 1 ? `${title} — ${fill(w.page, { n: view.page })}` : title}
          subtitle={view.section?.description || (view.section ? fill(w.sectionDescription, { section: view.section.title }) : w.description)}
        />
        <div data-block="stl13" className="mt-6"><StartActions lang={lang} second={{ label: secondWord('choose', lang), href: href(lang, '/starters') }} /></div>
      </div>
      {view.starters.length === 0 ? (
        <P data-block="stl05" className="text-muted-foreground">{w.empty}</P>
      ) : (
        <StarterCards view={view} lang={lang} />
      )}
      {view.pages > 1 ? (
        <Pagination data-block="stl07">
          <PaginationContent data-block="stl08">
            {view.page > 1 ? <PaginationItem data-block="stl09"><PaginationPrevious href={pageHref(lang, view.base, view.page - 1)} label={w.prev} rel="prev" /></PaginationItem> : null}
            {Array.from({ length: view.pages }, (_, i) => i + 1)
              .filter((n) => n === 1 || n === view.pages || Math.abs(n - view.page) <= 2)
              .map((n) => (
                <PaginationItem data-block="stl10" key={n}>
                  <PaginationLink href={pageHref(lang, view.base, n)} isActive={n === view.page} className="tabular-nums">{n}</PaginationLink>
                </PaginationItem>
              ))}
            {view.page < view.pages ? <PaginationItem data-block="stl11"><PaginationNext href={pageHref(lang, view.base, view.page + 1)} label={w.next} rel="next" /></PaginationItem> : null}
          </PaginationContent>
        </Pagination>
      ) : null}
      <StartActions lang={lang} foot />
    </PageShell>
  )
}

/** The author's own page under root's block: full width, sandboxed — scripts and forms run, the top window is never navigated, popups
 *  open only in a new tab. When the page forbids framing (or is unreachable) only the link stays. */
function AuthorPage({ s, lang, framed }: { s: Starter; lang: string; framed: boolean }) {
  const w = startersWords(lang)
  if (!s.page) return null
  const link = (
    <a data-block="stp20" href={s.page} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: 'link' }), 'h-auto gap-1.5 px-0')}>
      {w.openAuthor}
      <ExternalLink className="size-3.5" />
    </a>
  )
  return (
    <section data-block="stp21" className="border-t border-border">
      {framed ? (
        <iframe
          data-block="stp22"
          src={s.page}
          title={`${w.authorFrame}: ${s.title}`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          className="block h-[85svh] min-h-[32rem] w-full bg-background"
        />
      ) : (
        <div data-app-column data-block="stp23" className="px-6 pt-8">
          <P data-block="stp24" className="text-muted-foreground">{w.noFrame}</P>
        </div>
      )}
      <div data-app-column data-block="stp25" className="px-6 py-6">{link}<StartActions lang={lang} foot /></div>
    </section>
  )
}

export function StarterPage({ view, lang, framed }: { view: StarterView; lang: string; framed: boolean }) {
  const w = startersWords(lang)
  const s = view.starter
  return (
    <PageShell
      columnAs="article"
      className="pb-10"
      outro={<AuthorPage s={s} lang={lang} framed={framed} />}
    >
      <div data-block="stp01">
        <PageHeader
          lang={lang}
          breadcrumbs={[{ label: w.crumb, href: href(lang, '/starters') }, { label: view.section.title, href: href(lang, `/starters/${view.section.slug}`) }, { label: s.title }]}
          title={s.title}
          subtitle={s.summary}
          metaItems={[<span key="p" className="tabular-nums">{w.price}: {priceText(s.price, w.free)}</span>, ...(s.author ? [<span key="a">{s.author}</span>] : [])]}
        />
        <div data-block="stp02" className="mt-6"><StartActions lang={lang} second={{ label: secondWord('choose', lang), href: href(lang, '/starters') }} /></div>
      </div>
    </PageShell>
  )
}
