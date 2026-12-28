import type { BackName } from "../widget-static-fractera-home/back"
import { launchHref } from "@/lib/menu/own-pages"
import type { LaunchWords } from "./words"

// The eight ways of «Launch» and the guide «Add a person», one list for the page, its pages, the tile at their foot and the machine copies (Roma to the core, Telegram 2596, 2026-12-26). No words here.
export type WayId = "computer" | "server" | "domain" | "hq" | "ready" | "all" | "together" | "team"
/** `group` — whose hands: yours, none (ready), together with us. `shot` — the picture of its short screen, by the name of the file Roma drew; `back` — his picture behind it, sharp on the side of the shot. */
export type Way = { id: WayId; slug: string; group: 0 | 1 | 2; shot: string; back: BackName }

export const WAYS: readonly Way[] = [
  { id: "computer", slug: "install-ai-agent-on-your-computer", group: 0, shot: "start", back: "crawl" },
  { id: "server", slug: "ai-agent-on-your-own-server", group: 0, shot: "rent", back: "servers" },
  { id: "domain", slug: "connect-a-domain-to-your-server", group: 0, shot: "records", back: "city" },
  { id: "hq", slug: "hosted-personal-ai-agent", group: 1, shot: "agent", back: "line" },
  { id: "ready", slug: "managed-ai-agent-server", group: 1, shot: "install", back: "parcels" },
  { id: "all", slug: "ai-agent-subscription", group: 1, shot: "hero", back: "banks" },
  { id: "together", slug: "ai-agent-setup-service", group: 2, shot: "screen", back: "flow" },
  { id: "team", slug: "ai-implementation-for-teams", group: 2, shot: "plan", back: "team" },
]
export const PERSON_SLUG = "share-an-ai-agent-with-your-family"
export type PageId = WayId | "person"

/** The folder of the pages of the ways: app/[lang]/(publicLayer)/launch/_pages/<slug>/. */
export const LAUNCH_BRANCH = ["(publicLayer)", "launch"]
export const slugOf = (id: PageId) => (id === "person" ? PERSON_SLUG : WAYS.find((x) => x.id === id)!.slug)
export const wayHref = (lang: string, id: PageId) => `${launchHref(lang)}/${slugOf(id)}`
/** What a way says of itself on the map and on a tile, in the place of whom it fits (Roma, 2836: the starters of the Personal HQ). */
export const lineOf = (w: LaunchWords, x: Way): string | undefined => { const t = w.hub.ways[x.id]; return "line" in t ? t.line : undefined }
export const idOfSlug = (slug: string): PageId | null => (slug === PERSON_SLUG ? "person" : (WAYS.find((x) => x.slug === slug)?.id ?? null))
