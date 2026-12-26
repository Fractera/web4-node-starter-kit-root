import { Building2, Globe, Monitor, Package, QrCode, Send, Server, Sparkles, UsersRound, type LucideIcon } from "lucide-react"
import type { PageId } from "./ways"

/** One mark for a way wherever it stands: the map, its short screen, its page, the tile. */
export const WAY_ICON: Record<PageId, LucideIcon> = { computer: Monitor, server: Server, domain: Globe, hq: Send, ready: Package, all: Sparkles, together: UsersRound, team: Building2, person: QrCode }
