import "server-only"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

// THE STARTERS OF THE FRACTERA STORE — read from its PUBLIC door, never copied (root step 1-4).
//
// The store (the element f2f-marketplace) answers keyless with public fields only: no orders, keys or buyers. Root keeps no second
// copy of the catalogue: every list, section and starter page asks the door for exactly what it shows (25 per page, one starter),
// kept by Next under the tag `starters`. Only the architect's «обнови стартеры» (`npm run starters:sync` → `/api/revalidate` with the
// tag) refreshes them — no timer, no push door in v1 (the core's amendment b, 2026-12-07). The door allows 120 requests a minute.
//
// The door (the core, 2026-12-07): GET /api/marketplace/starters?limit=&page=|cursor=&section=&since=&lang= → { starters, nextCursor,
// total, archived } (a page out of range → 404); GET /api/marketplace/starters/<slug>?lang= → { item } (404 archived or unknown);
// GET /api/marketplace/sections → { sections: [{ slug, title{en,ru}, description{en,ru}, order }] }. A starter's `page` field is shown
// framed under root's own header (step 1-7), never as the canonical: it may point to a temporary address — root's own page is canonical.

export const STARTERS_TAG = "starters"
export const STARTERS_PER_PAGE = 25

const STORE = (process.env.STARTERS_STORE_URL || "https://f2f-marketplace.fractera.ai").replace(/\/+$/, "")
const API = `${STORE}/api/marketplace`

export type StarterSection = { slug: string; title: string; description: string; order: number; count: number }

export type Starter = {
  slug: string
  title: string
  summary: string
  section: string
  listedAt: string
  changedAt: string
  price: { amount: number; currency: string; per: string } | null
  gives: string[]
  needs: string[]
  install: string
  author: string
  /** Languages the store holds this starter's own texts in (`texts`): a page in another language is not indexed. */
  langs: string[]
  /** The author's own page (the store field `page`, https only) — shown framed under root's own header, never as the canonical. */
  page: string
  /** The store's cover (https only); empty — root draws its own placeholder. */
  cover: string
}

const httpsOnly = (v: string): string => (/^https:\/\/[^\s"'<>]+$/.test(v) ? v : "")

/** A text the store gives as one string or as `{ en, ru }`: the page language, then English. */
export function pick(v: unknown, lang: string): string {
  if (typeof v === "string") return v
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>
    const hit = o[lang] ?? o.en ?? Object.values(o)[0]
    return typeof hit === "string" ? hit : ""
  }
  return ""
}

const strings = (v: unknown, lang: string): string[] =>
  Array.isArray(v) ? v.map((x) => pick(x, lang)).filter(Boolean) : pick(v, lang) ? [pick(v, lang)] : []

function toStarter(raw: Record<string, unknown>, lang: string): Starter | null {
  const slug = typeof raw.slug === "string" ? raw.slug : ""
  if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(slug)) return null
  const texts = raw.texts && typeof raw.texts === "object" ? (raw.texts as Record<string, { title?: string; summary?: string }>) : {}
  const own = texts[lang] ?? texts.en
  const install = (raw.install && typeof raw.install === "object" ? raw.install : {}) as { needs?: unknown; how?: unknown }
  const price = raw.price as { amount?: unknown; currency?: unknown; per?: unknown } | null
  return {
    slug,
    title: own?.title || pick(raw.title, lang) || slug,
    summary: own?.summary || pick(raw.summary, lang),
    section: typeof raw.section === "string" ? raw.section : "",
    listedAt: typeof raw.listedAt === "string" ? raw.listedAt : "",
    changedAt: typeof raw.changedAt === "string" ? raw.changedAt : "",
    price:
      price && typeof price.amount === "number"
        ? { amount: price.amount, currency: String(price.currency ?? "USD").toUpperCase(), per: String(price.per ?? "") }
        : null,
    gives: strings(raw.gives, lang),
    needs: strings(install.needs, lang),
    install: pick(install.how, lang),
    page: httpsOnly(pick(raw.page, lang)),
    cover: httpsOnly(pick(raw.cover, lang)),
    author: pick((raw.author as { name?: unknown } | undefined)?.name, lang),
    langs: Object.keys(texts).length ? Object.keys(texts) : typeof raw.lang === "string" ? [raw.lang] : ["en"],
  }
}

// 🔒 A STORE ERROR IS NEVER «NOT FOUND» (root step 1-9, the core's preview of 833608f): the door answered 429 while nine languages
// rendered at once, `null` became notFound() and the 404 page was cached. Now only the store's own 404 means missing; a 429, a 5xx, a
// timeout or bad JSON serves the last good answer root holds (`SERVICE_DATA_DIR/starters-cache/`), and with none it throws
// `StarterStoreDown` — an error page is never cached, the next visit asks again. Calls are fewer: the store gives every language's
// texts in one answer (`texts`; measured — the same bytes with and without `lang`), so no address carries `lang`, and one process asks
// one address once a minute however many pages render at the same time.
export class StarterStoreDown extends Error {
  constructor(what: string) {
    super(`the starters store is unavailable: ${what}`)
    this.name = "StarterStoreDown"
  }
}

const MISSING = Symbol("missing")
type Answer = Record<string, unknown> | typeof MISSING

const lastGoodDir = () => join(process.env.SERVICE_DATA_DIR?.trim() || join(process.cwd(), "data"), "starters-cache")
const lastGoodFile = (path: string) => join(lastGoodDir(), path.replace(/[^a-z0-9]+/gi, "_").slice(0, 180) + ".json")

function keepGood(path: string, body: Record<string, unknown>) {
  try {
    mkdirSync(lastGoodDir(), { recursive: true })
    writeFileSync(lastGoodFile(path), JSON.stringify(body))
  } catch {
    /* a read-only disk only loses the fallback */
  }
}

function lastGood(path: string): Record<string, unknown> | null {
  try {
    return JSON.parse(readFileSync(lastGoodFile(path), "utf8")) as Record<string, unknown>
  } catch {
    return null
  }
}

async function ask(path: string): Promise<Answer> {
  let why: string
  try {
    const res = await fetch(`${API}${path}`, { cache: "force-cache", next: { tags: [STARTERS_TAG] }, signal: AbortSignal.timeout(8000) })
    if (res.status === 404) return MISSING
    if (res.ok) {
      const body = (await res.json()) as unknown
      if (body && typeof body === "object") {
        keepGood(path, body as Record<string, unknown>)
        return body as Record<string, unknown>
      }
      why = "not JSON"
    } else why = `HTTP ${res.status}`
  } catch (e) {
    why = e instanceof Error ? e.message : String(e)
  }
  const held = lastGood(path)
  if (held) return held
  throw new StarterStoreDown(`${path} — ${why}`)
}

const inFlight = new Map<string, { at: number; p: Promise<Answer> }>()

/** The store's answer: a body, or `null` only for its own 404. Throws `StarterStoreDown` when it fails and nothing good is held. */
async function door(path: string): Promise<Record<string, unknown> | null> {
  const now = Date.now()
  let hit = inFlight.get(path)
  if (!hit || now - hit.at > 60_000) {
    hit = { at: now, p: ask(path) }
    inFlight.set(path, hit)
    hit.p.catch(() => inFlight.delete(path))
  }
  const got = await hit.p
  return got === MISSING ? null : got
}

const rowsOf = (body: Record<string, unknown> | null, lang: string): Starter[] =>
  (Array.isArray(body?.starters) ? body.starters : [])
    .map((r) => (r && typeof r === "object" ? toStarter(r as Record<string, unknown>, lang) : null))
    .filter((s): s is Starter => s !== null)

/** One page of 25, newest first — the store counts and slices; `null` when the page is past the last one (the store's 404). */
export async function starterPage(lang: string, page: number, section?: string): Promise<{ starters: Starter[]; total: number } | null> {
  const q = new URLSearchParams({ limit: String(STARTERS_PER_PAGE), page: String(page), ...(section ? { section } : {}) })
  const body = await door(`/starters?${q}`)
  if (!body) return null
  return { starters: rowsOf(body, lang), total: typeof body.total === "number" ? body.total : 0 }
}

/** One starter; `null` for an archived or unknown one. Read from the first list page root already holds; only a starter past it asks
 *  its own door. */
export async function starterBySlug(lang: string, slug: string): Promise<Starter | null> {
  if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(slug)) return null
  const first = await starterPage(lang, 1)
  const held = first?.starters.find((s) => s.slug === slug)
  if (held) return held
  const body = await door(`/starters/${slug}`)
  const item = body?.item
  return item && typeof item === "object" ? toStarter(item as Record<string, unknown>, lang) : null
}

/** The store's sections in its order, each with how many starters it holds (an empty one is never drawn — a thin page). */
export async function starterSections(lang: string): Promise<StarterSection[]> {
  const body = await door(`/sections`)
  const rows = Array.isArray(body?.sections) ? body.sections : []
  const out: StarterSection[] = []
  for (const r of rows) {
    if (!r || typeof r !== "object") continue
    const o = r as Record<string, unknown>
    const slug = typeof o.slug === "string" ? o.slug : ""
    if (!/^[a-z0-9][a-z0-9-]{0,60}$/.test(slug) || slug === "page") continue
    out.push({ slug, title: pick(o.title, lang) || slug, description: pick(o.description, lang), order: typeof o.order === "number" ? o.order : 999, count: 0 })
  }
  const counted = await Promise.all(
    out.map(async (s) => ({ ...s, count: (await door(`/starters?${new URLSearchParams({ limit: "1", page: "1", section: s.slug })}`))?.total as number ?? 0 })),
  )
  return counted.sort((a, b) => a.order - b.order)
}

/** Sections that hold starters. */
export async function liveSections(lang: string): Promise<StarterSection[]> {
  return (await starterSections(lang)).filter((s) => s.count > 0)
}

/** Every starter, newest first — for the sitemap only; walks the store's pages. */
export async function allStarters(lang: string): Promise<Starter[]> {
  const out: Starter[] = []
  for (let page = 1; page <= 2000; page++) {
    const p = await starterPage(lang, page)
    if (!p || p.starters.length === 0) break
    out.push(...p.starters)
    if (out.length >= p.total) break
  }
  return out
}

export function pageCount(n: number): number {
  return Math.max(1, Math.ceil(n / STARTERS_PER_PAGE))
}

/** A price in words: «$7» / «7 EUR»; `null` → free. */
export function priceText(p: Starter["price"], free: string): string {
  if (!p || p.amount === 0) return free
  return p.currency === "USD" ? `$${p.amount}` : `${p.amount} ${p.currency}`
}
