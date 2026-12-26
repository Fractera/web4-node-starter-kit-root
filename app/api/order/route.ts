// @api open an order's first payment and read whether it went through
import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth/get-session"
import { brand } from "@/lib/brand"
import { neighbourFetch } from "@/lib/neighbour.mjs"
import { dollars, FIRST, launchWords, PLANS } from "@/app/[lang]/(publicLayer)/_widgets/static/widget-static-launch/words"
import { slugOf } from "@/app/[lang]/(publicLayer)/_widgets/static/widget-static-launch/ways"

// THE PAYMENT DRAWER OF /launch (Roma to the core, Telegram 2461, 2466, 2026-12-26). The sum is counted here, never taken from the browser: the first payment of every order is FIRST dollars.
// 🔒 Test mode until January 1: only the signed-in architect gets a form; the Stripe element refuses a live key for it. The keys live in that element, this door knows none of them.
export const dynamic = "force-dynamic"

const HEADERS = { "Cache-Control": "no-store" }
const KINDS = ["year", "month", "together", "team"] as const
// the window that reads the answer of Stripe stands on the page of the way, no more on /launch (Roma, 2596)
const PAGE = { year: "ready", month: "all", together: "together", team: "team" } as const
const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: HEADERS })

async function refusal(req: NextRequest) {
  const session = await getSession(req)
  if (!session) return no("sign in first", 401)
  return session.roles.includes("architect") ? null : no("payment is not open yet", 403)
}

export async function POST(req: NextRequest) {
  const refused = await refusal(req)
  if (refused) return refused
  const b = (await req.json().catch(() => null)) as { kind?: string; ram?: number; backup?: boolean; lang?: string } | null
  const kind = KINDS.find((k) => k === b?.kind), plan = PLANS.find((p) => p.ram === b?.ram), hosted = kind === "year" || kind === "month"
  if (!kind || (hosted && !plan)) return no("unknown order", 400)
  const lang = /^[a-z]{2}$/.test(b?.lang ?? "") ? (b?.lang as string) : "en", w = launchWords(lang), pay = w.order.pay, first = dollars(FIRST, lang)
  const site = brand().siteUrl
  const name = { year: w.ready.kicker, month: w.all.kicker, together: w.together.kicker, team: w.team.kicker }[kind]
  const what = [name, hosted && plan ? `${plan.ram} ${w.prices.gb}` : "", hosted && b?.backup ? w.prices.switch : "", pay.first].filter(Boolean).join(", ")
  const text = pay.agree.replaceAll("{first}", first).replace("{terms}", `${site}/${lang}/terms`).replace("{refunds}", `${site}/${lang}/refunds`)
  const r = await neighbourFetch("stripe", "/api/stripe-checkout", {
    method: "POST", signal: AbortSignal.timeout(20000),
    body: JSON.stringify({ element: "root", reference: `launch-${kind}${plan ? `-${plan.ram}` : ""}${b?.backup ? "-backup" : ""}-${Date.now()}`, amount: FIRST * 100, currency: "usd", description: `Fractera: ${what}`, ui: "embedded", returnUrl: `${site}/${lang}/launch/${slugOf(PAGE[kind])}?paid={CHECKOUT_SESSION_ID}`, consent: { text } }),
  }).catch(() => null)
  const a = (await r?.json().catch(() => null)) as { clientSecret?: string; publishableKey?: string; error?: string } | null
  if (!r?.ok || !a?.clientSecret || !a.publishableKey) return no(a?.error ?? "the payment service did not answer", 502)
  return NextResponse.json({ ok: true, clientSecret: a.clientSecret, publishableKey: a.publishableKey }, { headers: HEADERS })
}

export async function GET(req: NextRequest) {
  const refused = await refusal(req)
  if (refused) return refused
  const id = req.nextUrl.searchParams.get("id") ?? ""
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(id)) return no("unknown payment", 400)
  const r = await neighbourFetch("stripe", `/api/stripe-status?id=${encodeURIComponent(id)}`, { signal: AbortSignal.timeout(15000) }).catch(() => null)
  const a = (await r?.json().catch(() => null)) as { status?: string } | null
  return r?.ok ? NextResponse.json({ ok: true, paid: a?.status === "paid" }, { headers: HEADERS }) : no("the payment service did not answer", 502)
}
