// @local — the blog's list of posts, restored 1:1 from the core's blog (c3885c84, `_widgets/static/post-list`): a featured card with its
// cover, then cards with a 4:3 cover; one route's widget; the cards are the shared part `content-cover-cards` (step 1-7). Root step 1-3 (Roma, Telegram 1161: «был потрясающий хороший дизайн»).
import { pictureAlt } from "@/lib/picture-alt"
import { StaticImage } from "@/components/media/static-image.server"
import { CoverRowCard, FeaturedCoverCard, coverImageClass } from "@/components/content-page/cover-cards"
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

  const meta = (p: (typeof posts)[number]) => (
    <>
      <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
      <span aria-hidden>·</span>
      <span>{p.readingMinutes} {ui.minRead}</span>
    </>
  )

  return (
    <div data-block="bls01" className="flex flex-col gap-12">
      {featured && (
        <FeaturedCoverCard
          data-block="bls02"
          href={`/${lang}/blog/${featured.slug}`}
          // The featured card stands on the first screen: `priority`.
          cover={<StaticImage src={featured.image} alt={pictureAlt(featured.title)} fill priority sizes="(max-width: 768px) 100vw, 50vw" className={coverImageClass} />}
          badge={ui.featured}
          tags={featured.tags.slice(0, 2)}
          title={featured.title}
          excerpt={featured.excerpt}
          meta={meta(featured)}
          cta={ui.read}
        />
      )}

      {rest.length > 0 && (
        <div data-block="bls12" className="flex flex-col gap-5">
          {rest.map((post) => (
            <CoverRowCard
              data-block="bls13"
              key={post.slug}
              href={`/${lang}/blog/${post.slug}`}
              cover={<StaticImage src={post.image} alt={pictureAlt(post.title)} fill sizes="(max-width: 640px) 6rem, 12rem" className={coverImageClass} />}
              title={post.title}
              excerpt={post.excerpt}
              meta={meta(post)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
