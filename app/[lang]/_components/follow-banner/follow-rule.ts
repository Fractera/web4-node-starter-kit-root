// WHEN THE «FOLLOW US» STRIP IS SHOWN (Roma to the core, Telegram 2607, 2614, 2703, 2026-12-27): on the first visit, after each of the next two reloads, the next day, then three times a week after it was closed and twice a
// month after; closed the ninth time — never again. Whoever went to Telegram or X has done what it asks for and never sees it again. Pure, so it is tested without a browser (follow-rule.test.mjs).
export const FOLLOW_KEY = "fractera-follow-strip"
const DAY = 24 * 60 * 60 * 1000
/** how many days it stays away after it was closed once, twice, three times…; nothing — the page has only to be opened again */
export const FOLLOW_PAUSE_DAYS = [0, 0, 1, 7, 7, 7, 30, 30] as const

export type FollowMemory = { closed: number; at: number; gone: boolean }
const FRESH: FollowMemory = { closed: 0, at: 0, gone: false }

/** What the browser remembers; anything unreadable counts as a first visit. */
export function readMemory(raw: string | null): FollowMemory {
  try {
    const m = JSON.parse(raw ?? "") as Partial<FollowMemory> | null
    return m && Number.isFinite(m.closed) && Number.isFinite(m.at) ? { closed: Number(m.closed), at: Number(m.at), gone: m.gone === true } : FRESH
  } catch {
    return FRESH
  }
}

/** «The next day» is the visitor's next morning and not twenty-four hours. */
const nextDay = (at: number, now: number) => now > at && new Date(at).toDateString() !== new Date(now).toDateString()

export function mayShow(m: FollowMemory, now: number): boolean {
  if (m.gone) return false
  if (m.closed <= 0) return true
  const days = FOLLOW_PAUSE_DAYS[m.closed - 1]
  if (days === undefined) return false
  return days === 1 ? nextDay(m.at, now) : now - m.at >= days * DAY
}

/** The working pages behind sign-in are not «the site»: the strip stays off them. */
const INNER = new Set(["account", "admin", "finance", "messenger-h2a", "prototypes", "staff", "guest"])
export const isPublicPath = (path: string) => !INNER.has(path.split("/")[2] ?? "")
