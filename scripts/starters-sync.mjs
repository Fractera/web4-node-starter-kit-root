// `npm run starters:sync` — the architect's «обнови стартеры» (root step 1-4). Model-free.
//
// 1. Asks the store's public door what changed since the last sync (`since=`), and what is archived.
// 2. Expires the store's answers kept under the tag `starters` and the pages (`POST /api/revalidate` with `{ "tag": "starters" }`,
//    the key in the header, never in the address) — the next visit reads the store again; no rebuild.
// 3. Visits the lists, every changed starter and the newest page's starters once in every language, so the first visitor gets a drawn page, and prints what it saw.
// The time of this sync is kept in SERVICE_DATA_DIR/starters-sync.json. No timer, no push door (the core's amendment b, 2026-12-07).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..')
function env(name) {
  if (process.env[name]?.trim()) return process.env[name].trim()
  const f = join(ROOT, '.env.local')
  if (!existsSync(f)) return ''
  const m = readFileSync(f, 'utf8').match(new RegExp(`^${name}=(.*)$`, 'm'))
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''
}

const STORE = (env('STARTERS_STORE_URL') || 'https://f2f-marketplace.fractera.ai').replace(/\/+$/, '') + '/api/marketplace'
const PORT = env('PORT') || '3000'
const SITE = `http://127.0.0.1:${PORT}`
const DATA = env('SERVICE_DATA_DIR') || join(ROOT, 'data')
const STATE = join(DATA, 'starters-sync.json')
// Every language of the site (APP-CONFIG `languages.supported`), so no language keeps a page drawn before the fix (root step 1-9).
const LANGS = (() => {
  try {
    const l = JSON.parse(readFileSync(join(ROOT, 'APP-CONFIG/app-config.json'), 'utf8')).languages?.supported
    return Array.isArray(l) && l.length ? l : ['en', 'ru']
  } catch {
    return ['en', 'ru']
  }
})()

const last = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')).at ?? null : null
const startedAt = new Date().toISOString()

async function json(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (!r.ok) throw new Error(`${url} → ${r.status}`)
  return r.json()
}

try {
  const q = new URLSearchParams({ limit: '25', page: '1', ...(last ? { since: last } : {}) })
  const changed = await json(`${STORE}/starters?${q}`).catch((e) => (String(e).includes('→ 404') ? { starters: [], total: 0, archived: [] } : Promise.reject(e)))
  const all = await json(`${STORE}/starters?limit=25&page=1`)
  const rows = changed.starters ?? []

  const secret = env('REVALIDATE_SECRET')
  const rv = await fetch(`${SITE}/api/revalidate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(secret ? { authorization: `Bearer ${secret}` } : {}) },
    body: JSON.stringify({ tag: 'starters' }),
  })
  if (!rv.ok) throw new Error(`/api/revalidate → ${rv.status} ${(await rv.text()).slice(0, 120)}`)

  // The changed starters and the newest page's starters in every language: a page cached during a store failure is drawn again now.
  const toVisit = [...new Map([...rows, ...(all.starters ?? [])].map((s) => [s.slug, s])).values()]
  const visits = LANGS.flatMap((l) => [`/${l}/starters`, ...toVisit.map((s) => `/${l}/starters/${s.section}/${s.slug}`)])
  const seen = []
  for (const path of visits) {
    const r = await fetch(`${SITE}${path}`, { signal: AbortSignal.timeout(30000) }).catch(() => null)
    seen.push(`${r ? r.status : 'ERR'} ${path}`)
  }

  mkdirSync(DATA, { recursive: true })
  writeFileSync(STATE, JSON.stringify({ at: startedAt, total: all.total ?? null, changed: rows.map((s) => s.slug) }, null, 2) + '\n')
  console.log(`===STARTERS_SYNC_OK=== in the store: ${all.total ?? '?'}; changed since ${last ?? 'the start'}: ${rows.length}${rows.length ? ' — ' + rows.map((s) => s.slug).join(', ') : ''}; archived: ${(changed.archived ?? []).length}`)
  for (const line of seen) console.log('  ' + line)
} catch (e) {
  console.error(`===STARTERS_SYNC_FAILED=== ${e instanceof Error ? e.message : String(e)}`)
  process.exit(1)
}
