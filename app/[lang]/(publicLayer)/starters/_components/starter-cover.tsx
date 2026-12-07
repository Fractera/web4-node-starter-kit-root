// @local — a starter's cover (root step 1-7, Roma 1181): the store's own picture when it gives one, otherwise a placeholder root draws
// itself, with no outside image service. The placeholder is the starter as a node sees it — one element joining a small constellation of
// its brothers: the points and links come from the slug (the same starter always draws the same picture), the colours only from tokens.
import { StaticImage } from '@/components/media/static-image.server'
import { coverImageClass } from '@/components/content-page/cover-cards'

function seeded(slug: string) {
  let h = 2166136261
  for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296
}

function Constellation({ slug }: { slug: string }) {
  const r = seeded(slug)
  const core = { x: 160 + r() * 80, y: 100 + r() * 40 }
  const nodes = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + r() * 0.8
    const d = 60 + r() * 70
    return { x: core.x + Math.cos(a) * d * 1.4, y: core.y + Math.sin(a) * d * 0.8, s: 3 + r() * 4 }
  })
  return (
    <svg data-block="scv01" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full text-primary">
      {nodes.map((n, i) => (
        <line key={`l${i}`} x1={core.x} y1={core.y} x2={n.x} y2={n.y} stroke="currentColor" strokeOpacity={0.25} strokeWidth={1.5} />
      ))}
      {nodes.map((n, i) => (
        <circle key={`n${i}`} cx={n.x} cy={n.y} r={n.s} className="fill-muted-foreground" fillOpacity={0.45} />
      ))}
      <circle cx={core.x} cy={core.y} r={34} fill="currentColor" fillOpacity={0.12} />
      <circle cx={core.x} cy={core.y} r={14} fill="currentColor" />
    </svg>
  )
}

export function StarterCover({ slug, cover, alt, priority, sizes }: { slug: string; cover: string; alt: string; priority?: boolean; sizes: string }) {
  return cover ? (
    <StaticImage src={cover} alt={alt} fill priority={priority} sizes={sizes} className={coverImageClass} />
  ) : (
    <Constellation slug={slug} />
  )
}
