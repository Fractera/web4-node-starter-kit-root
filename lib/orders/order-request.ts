import "server-only"
import { randomUUID } from "node:crypto"
import { coreUrl } from "@/lib/a2a/log"
import { elementId } from "@/lib/cron/wake"
import { db } from "@/lib/db"

// A REQUEST FROM THE WINDOW OF AN ORDER ON /launch (Roma to the core, Telegram 2504, 2026-12-26: «я хочу чтобы на мой почту Gmail приходило письмо с текстом: ура Рома, кто-то нажал кнопку оплатить»).
// First the row, then the word to the owner: a letter through Resend while this element has its key (RESEND_API_KEY, typed by the owner in a secure form), else — or when the letter fails — the core's notice door,
// which brings the same words into the main chat in Telegram. The buyer's address goes to the owner only; the letter is plain text, so nothing typed by a stranger is ever markup.
export type OrderRequest = { kind: string; ram: number | null; backup: boolean; lang: string; email: string; what: string }

// The table is made here by one statement of its own: the data element runs one statement a call, so the whole SCHEMA of lib/db is refused there («more than one statement», seen live on 2026-12-26).
// told: mail | telegram | none.
const TABLE = `CREATE TABLE IF NOT EXISTS launch_orders (id TEXT PRIMARY KEY NOT NULL, kind TEXT NOT NULL, ram INTEGER, backup INTEGER NOT NULL DEFAULT 0, lang TEXT NOT NULL, email TEXT NOT NULL, what TEXT NOT NULL,
  told TEXT NOT NULL DEFAULT 'none', created_at TEXT NOT NULL DEFAULT (datetime('now')))`
let table: Promise<unknown> | null = null
const ready = () => (table ??= Promise.resolve(db.exec(TABLE)).catch((e) => { table = null; throw e }))

const OWNER = "admin@fractera.ai", FROM = `Fractera <${OWNER}>`

async function letter(subject: string, text: string, replyTo: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY?.trim()
  if (!key) return false
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", signal: AbortSignal.timeout(12000),
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [OWNER], reply_to: replyTo, subject, text }),
  }).catch(() => null)
  if (!r?.ok) console.error(`[order-request] the letter was not sent: ${r ? `Resend answered ${r.status}` : "no answer"}`)
  return r?.ok === true
}

async function notice(text: string): Promise<boolean> {
  const core = coreUrl(), key = process.env.SETTINGS_SECRET?.trim(), from = elementId()
  if (!core || !key || !from) return false
  const r = await fetch(`${core}/api/node/notice`, {
    method: "POST", signal: AbortSignal.timeout(20000),
    headers: { "Content-Type": "application/json", "X-Node-Key": key },
    body: JSON.stringify({ from, kind: "work", text }),
  }).catch(() => null)
  return r?.ok === true
}

/** True when this address left the same request within the last ten minutes: a second press is not a second letter. */
async function again(o: OrderRequest): Promise<boolean> {
  const row = await db.prepare("SELECT id FROM launch_orders WHERE email = ? AND what = ? AND created_at > datetime('now', '-10 minutes')").get(o.email, o.what)
  return Boolean(row)
}

export async function takeOrder(o: OrderRequest): Promise<void> {
  await ready()
  if (await again(o)) return
  const id = randomUUID()
  await db.prepare("INSERT INTO launch_orders (id, kind, ram, backup, lang, email, what) VALUES (?, ?, ?, ?, ?, ?, ?)").run(id, o.kind, o.ram, o.backup ? 1 : 0, o.lang, o.email, o.what)
  const when = new Intl.DateTimeFormat("ru", { dateStyle: "long", timeStyle: "short", timeZone: "Atlantic/Canary" }).format(new Date())
  const text = ["Ура, Рома! Кто-то нажал кнопку «Оплатить» твой сервис.", "", `Этот человек выбрал: ${o.what}`, `Почта: ${o.email}`, `Язык сайта: ${o.lang}`, `Когда: ${when}, по Канарам`, "", "Он знает, что оплата откроется 1 января и что ты ему напишешь."].join("\n")
  const told = (await letter(`Ура, Рома! Выбрали: ${o.what}`, `${text}\nОтветь на это письмо, и ответ уйдёт ему.`, o.email)) ? "mail" : (await notice(text)) ? "telegram" : "none"
  await db.prepare("UPDATE launch_orders SET told = ? WHERE id = ?").run(told, id)
  if (told === "none") console.error(`[order-request] ${id} is kept, but the owner was not told`)
}
