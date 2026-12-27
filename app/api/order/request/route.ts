// @api keep a visitor's order request and tell the owner
import { NextRequest, NextResponse } from "next/server"
import { takeOrder } from "@/lib/orders/order-request"
import { brand } from "@/lib/brand"
import { dollars, FIRST, HQ, launchWords, PLANS, TOGETHER } from "@/app/[lang]/(publicLayer)/_widgets/static/widget-static-launch/words"

// Open to everyone, so it is narrow (Roma, Telegram 2504): only this site's own pages, five requests an hour from one address, sixty a day in all; what was chosen is written by the server from its own lists.
export const dynamic = "force-dynamic"

const HEADERS = { "Cache-Control": "no-store" }, HOUR = 3600_000
const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: HEADERS })
const seen: { at: number; ip: string }[] = []

function tooMany(ip: string): boolean {
  const now = Date.now()
  while (seen.length && now - seen[0].at > 24 * HOUR) seen.shift()
  if (seen.length >= 60 || seen.filter((x) => x.ip === ip && now - x.at < HOUR).length >= 5) return true
  seen.push({ at: now, ip })
  return false
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin") ?? "", local = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) && !req.headers.get("cf-connecting-ip")
  if (origin !== brand().siteUrl && !local) return no("only from this site", 403)
  const b = (await req.json().catch(() => null)) as { kind?: string; ram?: number; backup?: boolean; lang?: string; email?: string } | null
  const email = typeof b?.email === "string" ? b.email.trim() : ""
  if (email.length > 254 || !/^[^\s@<>"',;:()]+@[^\s@<>"',;:()]+\.[^\s@<>"',;:()]{2,}$/.test(email)) return no("bad email", 400)
  // the owner reads Russian: what was chosen is named in Russian, whatever the language of the page
  const w = launchWords("ru"), p = w.prices, plan = PLANS.find((x) => x.ram === b?.ram), n = b?.backup === true ? 1 : 0
  const size = plan ? `${plan.ram} ${p.gb}${n ? ", с резервным копированием" : ""}` : ""
  const what = b?.kind === "year" && plan ? `${w.ready.kicker}, ${size}, ${dollars(plan.year[n], "ru")} ${p.year}` : b?.kind === "month" && plan ? `${w.all.kicker}, ${size}, ${dollars(plan.month[n], "ru")} ${p.month}`
    : b?.kind === "hq" ? `${w.hq.kicker}, ${dollars(HQ, "ru")} ${p.month}` : b?.kind === "together" ? `${w.together.kicker}, ${dollars(TOGETHER, "ru")}` : b?.kind === "team" ? `${w.team.kicker}, бронь первой встречи за ${dollars(FIRST, "ru")}` : ""
  if (!what || !b?.kind) return no("unknown order", 400)
  if (tooMany(req.headers.get("cf-connecting-ip") ?? "local")) return no("too many requests", 429)
  try {
    await takeOrder({ kind: b.kind, ram: plan?.ram ?? null, backup: n === 1, lang: /^[a-z]{2}$/.test(b.lang ?? "") ? (b.lang as string) : "en", email, what })
  } catch (e) {
    console.error("[order-request] not kept:", (e as Error).message)
    return no("not kept", 500)
  }
  return NextResponse.json({ ok: true }, { headers: HEADERS })
}
