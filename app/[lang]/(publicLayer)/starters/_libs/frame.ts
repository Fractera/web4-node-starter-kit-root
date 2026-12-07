import 'server-only'
import { STARTERS_TAG } from '@/lib/starters/store'

// MAY THE AUTHOR'S PAGE BE FRAMED? (root step 1-7, Roma 1181). Asked once per address on the server and kept by Next under the tag
// `starters` (refreshed with the lists by `npm run starters:sync`). A page that sends `X-Frame-Options` or a CSP `frame-ancestors`
// without `*` would draw an empty frame — the starter's page then shows only the plain link. An unreachable page counts as «no»:
// a link to a dead address is honest, an empty frame is not.
export async function canFrame(url: string): Promise<boolean> {
  if (!url) return false
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', cache: 'force-cache', next: { tags: [STARTERS_TAG] }, signal: AbortSignal.timeout(6000) })
    if (!res.ok) return false
    if (res.headers.get('x-frame-options')) return false
    const ancestors = /frame-ancestors([^;]*)/i.exec(res.headers.get('content-security-policy') ?? '')
    return !ancestors || /(^|\s)\*(\s|$)/.test(ancestors[1])
  } catch {
    return false
  }
}
