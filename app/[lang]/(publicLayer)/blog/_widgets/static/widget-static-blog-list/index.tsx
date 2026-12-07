// @local — the blog's list of posts (root step 1-3), newest first; one route's widget built from shadcn Card and typography
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Small } from '@/components/ui/typography'
import { allPosts, blogUi, postWords } from '../../../_libs/posts'

const day = (iso: string, lang: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export function BlogList({ lang }: { lang: string }) {
  const ui = blogUi(lang)
  return (
    <ul data-block="bls01" className="mt-8 grid gap-6">
      {allPosts().map((post) => {
        const w = postWords(post, lang)
        return (
          <li data-block="bls02" key={post.slug}>
            <Link data-block="bls03" href={`/${lang}/blog/${post.slug}`} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Card data-block="bls04" className="transition-colors hover:bg-accent/40">
                <CardHeader data-block="bls05">
                  <Small data-block="bls06" className="text-muted-foreground">{day(post.meta.date, lang)} · {post.meta.readingMinutes} {ui.minRead}</Small>
                  <CardTitle data-block="bls07" className="text-xl text-balance">{w.title}</CardTitle>
                  <CardDescription data-block="bls08" className="text-pretty">{w.excerpt}</CardDescription>
                </CardHeader>
                <CardContent data-block="bls09" className="flex flex-wrap gap-2">
                  {post.meta.tags.slice(0, 4).map((t) => <Badge data-block="bls10" key={t} variant="secondary">{t}</Badge>)}
                </CardContent>
              </Card>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
