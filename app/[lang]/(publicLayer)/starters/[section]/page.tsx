import { buildAlternates } from '@/lib/seo/alternates'
import { StarterDoc, starterDoc, starterDocMeta } from '../_libs/starter-doc'
import { StartersRoute, startersPageMeta } from '../_libs/starters-page'

// /<lang>/starters/<slug> — a starter of the project with a page of its own (starters/_pages/<slug>/, Roma to the core, 1987); else /<lang>/starters/<section> (root step 1-4; the template — `starters/_libs/starters-page.tsx`).
type Params = { params: Promise<{ lang: string; section: string }> }

export const dynamicParams = true
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params) {
  const p = await params
  const doc = starterDoc(p.section)
  if (doc) return starterDocMeta(doc, p.lang)
  const m = await startersPageMeta(p)
  return m ? { ...m.metadata, alternates: buildAlternates(p.lang, m.subPath, m.langs) } : {}
}

export default async function Page({ params }: Params) {
  const p = await params, doc = starterDoc(p.section)
  return doc ? <StarterDoc page={doc} lang={p.lang} /> : <StartersRoute {...p} />
}
