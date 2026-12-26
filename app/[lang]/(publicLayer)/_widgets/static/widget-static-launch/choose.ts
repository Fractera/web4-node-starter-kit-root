import type { WayId } from "./ways"

// The helper of «Launch» (Roma, 2596: «внизу этой страницы должно быть помощник который позволяет выбрать»): four answers, one way, no model. The rules follow the facts of the ways:
// only «all inclusive» has the intelligence in its price; other people need a server with a name of its own (the guide «Add a person»); a helper installs on the visitor's own computer.
export type Answers = { who?: number; hands?: number; when?: number; ai?: number }
export const QUESTIONS = ["who", "hands", "when", "ai"] as const

/** The way for these answers, or null while they do not decide yet. */
export function choose({ who, hands, when, ai }: Answers): WayId | null {
  if (who === 2) return "team"
  if (ai === 1) return "all"
  if (who === undefined || hands === undefined || when === undefined || ai === undefined) return null
  const people = who === 1, day = when === 0, site = when === 2
  if (hands === 0) return people || site ? "domain" : day ? "computer" : "server"
  if (hands === 1) return people || !day ? "ready" : "together"
  return people || site ? "ready" : "hq"
}

/** What to look at beside it: the nearest way with less of your own work, or a cheaper one. */
export const NEXT_TO: Record<WayId, WayId> = { computer: "together", server: "hq", domain: "ready", hq: "all", ready: "domain", all: "hq", together: "computer", team: "ready" }
