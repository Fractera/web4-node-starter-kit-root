import { buildAlternates } from '@/lib/seo/alternates'
import { StartersRoute, startersPageMeta } from '../../../_libs/starters-page'

// /<lang>/starters/<section>/page/<n> (root step 1-4; the template — `starters/_libs/starters-page.tsx`).
type Params = { params: Promise<{ lang: string; section: string; n: string }> }

export const dynamicParams = true
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params) {
  const p = await params
  const m = await startersPageMeta(p)
  return m ? { ...m.metadata, alternates: buildAlternates(p.lang, m.subPath, m.langs) } : {}
}

export default async function Page({ params }: Params) {
  return <StartersRoute {...await params} />
}
