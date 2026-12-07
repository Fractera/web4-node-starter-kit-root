// @local — the blog's list of posts, restored 1:1 from the core's blog (c3885c84, `_widgets/static/post-list`): a featured card with its
// cover, then cards with a 4:3 cover; one route's widget. Root step 1-3 (Roma, Telegram 1161: «был потрясающий хороший дизайн»).
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StaticImage } from "@/components/media/static-image.server"
import { Badge } from "@/components/ui/badge"
import { H2, H3, P, Small } from "@/components/ui/typography"
import { allPosts, blogUi, postWords } from "../../../_libs/posts"

// The date is formatted here: its form depends on the page language and is part of the look.
function formatDate(iso: string, lang: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
}

export function BlogList({ lang }: { lang: string }) {
  const ui = blogUi(lang)
  // The card draws the post's own file (`heroPoster`), not the absolute address for social networks (old step 506.2).
  const posts = allPosts().map((p) => {
    const w = postWords(p, lang)
    return { slug: p.slug, title: w.title, excerpt: w.excerpt, image: p.meta.heroPoster ?? p.meta.ogImage ?? "", date: p.meta.date, readingMinutes: p.meta.readingMinutes, tags: p.meta.tags }
  })
  const [featured, ...rest] = posts

  return (
    <div data-block="bls01" className="flex flex-col gap-12">
      {featured && (
        <Link
          data-block="bls02"
          href={`/${lang}/blog/${featured.slug}`}
          className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-border transition-colors hover:border-foreground/30 md:grid-cols-2"
        >
          <div data-block="bls03" className="relative aspect-video overflow-hidden bg-muted md:aspect-auto">
            {/* The featured card stands on the first screen: `priority`. */}
            <StaticImage src={featured.image} alt={featured.title} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
            <Badge data-block="bls04" className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold">{ui.featured}</Badge>
          </div>
          <div data-block="bls05" className="flex flex-col gap-4 p-8 md:p-10">
            <div data-block="bls06" className="flex flex-wrap items-center gap-2">
              {featured.tags.slice(0, 2).map((t) => (
                <Badge data-block="bls07" key={t} variant="outline" className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">{t}</Badge>
              ))}
            </div>
            <H2 data-block="bls08">{featured.title}</H2>
            <P data-block="bls09">{featured.excerpt}</P>
            <div data-block="bls10" className="mt-auto flex items-center gap-3 pt-2 text-sm text-muted-foreground">
              <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
              <span aria-hidden>·</span>
              <span>{featured.readingMinutes} {ui.minRead}</span>
              <span data-block="bls11" className="ml-auto inline-flex items-center gap-1.5 font-medium text-primary">
                {ui.read}
                <ArrowRight className="size-3.5" strokeWidth={2.5} />
              </span>
            </div>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <div data-block="bls12" className="flex flex-col gap-5">
          {rest.map((post) => (
            <Link
              data-block="bls13"
              key={post.slug}
              href={`/${lang}/blog/${post.slug}`}
              className="group grid grid-cols-[8rem_1fr] items-stretch gap-4 overflow-hidden rounded-2xl border border-border transition-colors hover:border-foreground/30 sm:grid-cols-[12rem_1fr] sm:gap-6"
            >
              {/* A fixed 4:3 cover on the left keeps every card the same height at any width. */}
              <div data-block="bls14" className="relative aspect-[4/3] overflow-hidden bg-muted">
                <StaticImage src={post.image} alt={post.title} fill sizes="(max-width: 640px) 6rem, 12rem" className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
              </div>
              <div data-block="bls15" className="flex min-w-0 flex-col gap-1.5 py-3 pr-5 sm:gap-2 sm:py-4 sm:pr-6">
                <H3 data-block="bls16" variant="ui" className="line-clamp-1">{post.title}</H3>
                <Small data-block="bls17" className="line-clamp-2">{post.excerpt}</Small>
                <div data-block="bls18" className="mt-auto flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingMinutes} {ui.minRead}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
