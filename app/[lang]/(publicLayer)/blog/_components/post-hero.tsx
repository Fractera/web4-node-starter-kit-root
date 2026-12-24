// @local — a blog post's hero (root step 1-3): its own video with a cover picture, or a YouTube facade; one route's part
import { pictureAlt } from '@/lib/picture-alt'
import { VideoCover } from '@/components/media/video-cover.client'
import { VideoFacade } from '@/components/media/video-facade.client'
import { StaticImage } from '@/components/media/static-image.server'
import type { PostMeta } from '../_libs/posts'

// Ported from the core's old blog (`blog/_lib/post.tsx`, c3885c84): before the press a plain optimised picture stands, the `video`
// tag comes only when asked (the cover saved 61 KB there). A post with an embed shows the YouTube facade — nothing loads from YouTube
// until the press. Colours are tokens only (the old violet glow was a literal colour and is dropped).
export function PostHero({ meta, caption, label, lang }: { meta: PostMeta; caption?: string; label: string; lang: string }) {
  if (meta.heroEmbed && meta.heroWatch && meta.heroPoster) {
    return (
      <div data-block="bph01" className="my-8">
        <VideoFacade embedSrc={meta.heroEmbed} watchHref={meta.heroWatch} poster={meta.heroPoster} title={meta.heroTitle ?? ''} label={label} />
      </div>
    )
  }
  if (!meta.heroVideo) return null
  return (
    <figure data-block="bph02" className="my-8 flex flex-col gap-3">
      <div data-block="bph03" className="overflow-hidden rounded-2xl border border-border" style={meta.heroAspect ? { aspectRatio: meta.heroAspect } : undefined}>
        <VideoCover
          src={meta.heroVideo}
          poster={meta.heroPoster}
          captions={meta.heroCaptions}
          lang={lang}
          label={label}
          cover={meta.heroPoster ? <StaticImage src={meta.heroPoster} alt="" priority sizes="(max-width: 768px) 100vw, 48rem" className="h-full w-full object-cover" /> : null}
        />
      </div>
      {caption ? <figcaption data-block="bph04" className="text-center text-sm text-muted-foreground">{caption}</figcaption> : null}
    </figure>
  )
}

/** The picture a post names in its words (`figure`) — the body places it with `widget-static-blog-figure`. */
export function PostFigure({ figure, heading }: { figure?: { src: string; alt: string; caption?: string }; /** the h2 it stands under */ heading: string }) {
  if (!figure) return null
  return (
    <figure data-block="bpf01" className="my-8 flex flex-col gap-3">
      <div data-block="bpf02" className="overflow-hidden rounded-2xl border border-border">
        <StaticImage src={figure.src} alt={pictureAlt(heading)} sizes="(max-width: 768px) 100vw, 48rem" className="h-auto w-full" />
      </div>
      {figure.caption ? <figcaption data-block="bpf03" className="text-center text-sm text-muted-foreground">{figure.caption}</figcaption> : null}
    </figure>
  )
}
