import 'server-only'
import { liveSections, pageCount, starterBySlug, starterPage, type Starter, type StarterSection } from '@/lib/starters/store'

// WHICH STARTERS PAGE AN ADDRESS IS (root step 1-4; skill `use-route-parameters`).
//   /<lang>/starters                         every starter, newest first, page 1
//   /<lang>/starters/page/<n>                every starter, page n (n ≥ 2)
//   /<lang>/starters/<section>               a section's starters, page 1
//   /<lang>/starters/<section>/page/<n>      a section's starters, page n
//   /<lang>/starters/<section>/<slug>        one starter
// Anything else, a page past the last one, an empty or unknown section, a starter in another section — 404: no thin pages.

export type ListView = {
  kind: 'list'
  section: StarterSection | null
  page: number
  pages: number
  starters: Starter[]
  total: number
  sections: StarterSection[]
  /** Address without the language: '/starters', '/starters/page/2', '/starters/<section>/page/3'. */
  subPath: string
  base: string
}
export type StarterView = { kind: 'starter'; starter: Starter; section: StarterSection; subPath: string }
export type View = ListView | StarterView

const N = /^[1-9][0-9]{0,5}$/

async function list(lang: string, section: StarterSection | null, page: number, sections: StarterSection[]): Promise<ListView | null> {
  const got = await starterPage(lang, page, section?.slug)
  if (!got || got.starters.length === 0) return null
  const pages = pageCount(got.total)
  if (page > pages) return null
  const base = section ? `/starters/${section.slug}` : '/starters'
  return { kind: 'list', section, page, pages, total: got.total, starters: got.starters, sections, base, subPath: page === 1 ? base : `${base}/page/${page}` }
}

export async function resolveStarters(lang: string, path: string[]): Promise<View | null> {
  const sections = await liveSections(lang)
  // An empty catalogue still answers /starters (the header's button leads here): an empty list, not a 404.
  if (path.length === 0) return (await list(lang, null, 1, sections)) ?? { kind: 'list', section: null, page: 1, pages: 1, total: 0, starters: [], sections, base: '/starters', subPath: '/starters' }
  if (path.length === 2 && path[0] === 'page') return N.test(path[1]) && path[1] !== '1' ? list(lang, null, Number(path[1]), sections) : null
  const section = sections.find((s) => s.slug === path[0]) ?? null
  if (!section) return null
  if (path.length === 1) return list(lang, section, 1, sections)
  if (path.length === 3 && path[1] === 'page') return N.test(path[2]) && path[2] !== '1' ? list(lang, section, Number(path[2]), sections) : null
  if (path.length === 2) {
    const starter = await starterBySlug(lang, path[1])
    return starter && starter.section === section.slug ? { kind: 'starter', starter, section, subPath: `/starters/${section.slug}/${starter.slug}` } : null
  }
  return null
}
