// @local — the starters' list and a starter's page (root step 1-4): one route's parts, built from shadcn and the page frame
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { H2, P, Small } from '@/components/ui/typography'
import { buttonVariants } from '@/components/ui/button'
import { PageShell } from '@/components/content-page/page-shell'
import { PageHeader } from '@/components/content-page/page-header.server'
import { cn } from '@/lib/utils'
import { priceText, type Starter } from '@/lib/starters/store'
import type { ListView, StarterView } from '../_libs/resolve'
import { fill, startersWords } from '../_libs/words'

const day = (iso: string, lang: string) =>
  iso ? new Date(iso).toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : ''

const href = (lang: string, sub: string) => `/${lang}${sub}`
const pageHref = (lang: string, base: string, n: number) => href(lang, n === 1 ? base : `${base}/page/${n}`)

function StarterCard({ s, lang }: { s: Starter; lang: string }) {
  const w = startersWords(lang)
  return (
    <li data-block="stc01">
      <Link data-block="stc02" href={href(lang, `/starters/${s.section}/${s.slug}`)} className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Card data-block="stc03" className="h-full transition-colors hover:bg-accent/40">
          <CardHeader data-block="stc04">
            <Small data-block="stc05" className="text-muted-foreground">{day(s.listedAt, lang)}</Small>
            <CardTitle data-block="stc06" className="text-lg text-balance">{s.title}</CardTitle>
            <CardDescription data-block="stc07" className="text-pretty">{s.summary}</CardDescription>
          </CardHeader>
          <CardFooter data-block="stc08" className="mt-auto">
            <Badge data-block="stc09" variant="secondary" className="tabular-nums">{priceText(s.price, w.free)}</Badge>
          </CardFooter>
        </Card>
      </Link>
    </li>
  )
}

export function StartersList({ view, lang }: { view: ListView; lang: string }) {
  const w = startersWords(lang)
  const title = view.section ? view.section.title : w.all
  const crumbs = [{ label: w.crumb, href: href(lang, '/starters') }, ...(view.section ? [{ label: view.section.title }] : [])]
  return (
    <PageShell>
      <PageHeader
        lang={lang}
        breadcrumbs={crumbs}
        title={view.page > 1 ? `${title} — ${fill(w.page, { n: view.page })}` : title}
        subtitle={view.section?.description || (view.section ? fill(w.sectionDescription, { section: view.section.title }) : w.description)}
      />
      {view.sections.length > 0 ? (
        <nav data-block="stl01" aria-label={w.sections} className="mt-6 flex flex-wrap gap-2">
          <Link data-block="stl02" href={href(lang, '/starters')} className={cn(buttonVariants({ variant: view.section ? 'outline' : 'default', size: 'sm' }))}>{w.all}</Link>
          {view.sections.map((s) => (
            <Link data-block="stl03" key={s.slug} href={href(lang, `/starters/${s.slug}`)} className={cn(buttonVariants({ variant: view.section?.slug === s.slug ? 'default' : 'outline', size: 'sm' }))}>
              {s.title} <span data-block="stl04" className="tabular-nums opacity-60">{s.count}</span>
            </Link>
          ))}
        </nav>
      ) : null}
      {view.starters.length === 0 ? (
        <P data-block="stl05" className="mt-10 text-muted-foreground">{w.empty}</P>
      ) : (
        <ul data-block="stl06" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {view.starters.map((s) => <StarterCard key={s.slug} s={s} lang={lang} />)}
        </ul>
      )}
      {view.pages > 1 ? (
        <Pagination data-block="stl07" className="mt-10">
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
    </PageShell>
  )
}

export function StarterPage({ view, lang }: { view: StarterView; lang: string }) {
  const w = startersWords(lang)
  const s = view.starter
  return (
    <PageShell columnAs="article">
      <PageHeader
        lang={lang}
        breadcrumbs={[{ label: w.crumb, href: href(lang, '/starters') }, { label: view.section.title, href: href(lang, `/starters/${view.section.slug}`) }, { label: s.title }]}
        title={s.title}
        subtitle={s.summary}
        metaItems={[<span key="p" className="tabular-nums">{w.price}: {priceText(s.price, w.free)}</span>, <span key="d">{w.listed} {day(s.listedAt, lang)}</span>, ...(s.author ? [<span key="a">{s.author}</span>] : [])]}
      />
      {s.gives.length > 0 ? (
        <section data-block="stp01" className="mt-10">
          <H2 data-block="stp02">{w.gives}</H2>
          <ul data-block="stp03" className="mt-4 list-disc pl-6">{s.gives.map((g) => <li data-block="stp04" key={g}><P data-block="stp05" className="m-0">{g}</P></li>)}</ul>
        </section>
      ) : null}
      <section data-block="stp06" className="mt-10">
        <H2 data-block="stp07">{w.install}</H2>
        {s.needs.length > 0 ? <ul data-block="stp08" className="mt-4 list-disc pl-6">{s.needs.map((n) => <li data-block="stp09" key={n}><P data-block="stp10" className="m-0">{n}</P></li>)}</ul> : null}
        <Card data-block="stp11" className="mt-6">
          <CardHeader data-block="stp12">
            <CardTitle data-block="stp13" className="text-lg">{w.marketplace}</CardTitle>
          </CardHeader>
          <CardContent data-block="stp14">
            <P data-block="stp15" className="m-0 text-pretty">{s.install || w.installDefault}</P>
          </CardContent>
        </Card>
      </section>
      <Link data-block="stp16" href={href(lang, '/starters')} className={cn(buttonVariants({ variant: 'link' }), 'mt-10 px-0')}>← {w.back}</Link>
    </PageShell>
  )
}
