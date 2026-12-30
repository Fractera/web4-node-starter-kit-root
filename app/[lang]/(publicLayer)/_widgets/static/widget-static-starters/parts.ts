import { ARCHITECTURE, architectureHref, docLang, startersHref } from "@/lib/menu/own-pages"
import { branchChild } from "@/lib/page-tree"
import type { GroupId, PartId } from "./words"

// The starters of the project in the order of the page, the empty native one first (Roma, 3157): the repository of each, the colour of its chip, the page of this site that tells of it at length.
export const GIT = "https://github.com/Fractera/"
export const REPO = `${GIT}web4-node-starter-kit`
/** The pages of the single starters: starters/_pages/<slug>/. Until a page stands there, the button leads to `page`. */
export const HUB_BRANCH = ["(publicLayer)", "starters"]

export type Part = { id: PartId; group: GroupId; /** left out while the starter has no public repository: no button of the code then */ repo?: string; /** the starter's own site with its guide: its page leads there, and «Code on GitHub» to the starter's repository */ guide?: string; hue: string; slug?: string; page: string }

const ARCH = `/${ARCHITECTURE}`
export const PARTS: Part[] = [
  { id: "native", group: "make", repo: "fractera-native-item-starter", hue: "#5cc8ff", slug: "service-template", page: `${ARCH}/microservices-for-ai-agents` },
  { id: "hq", group: "yours", repo: "fractera-custom-item-starter", hue: "#ffa14a", slug: "personal-hq", page: "" },
  { id: "core", group: "base", repo: "web4-node-starter-kit", hue: "#8fb6ff", slug: "core", page: ARCH },
  { id: "auth", group: "base", repo: "fractera-auth-starter", hue: "#58e6b0", slug: "auth", page: `${ARCH}/auth-and-roles` },
  { id: "data", group: "keep", repo: "fractera-data-starter", hue: "#58e6b0", slug: "database", page: ARCH },
  { id: "storage", group: "keep", repo: "fractera-storage-starter", hue: "#5cc8ff", slug: "file-storage", page: ARCH },
  { id: "embeddings", group: "think", repo: "fractera-embeddings-starter", hue: "#58e6b0", slug: "embeddings", page: `${ARCH}/knowledge-graph-without-llm` },
  { id: "vectors", group: "think", repo: "fractera-vectors-starter", hue: "#5cc8ff", slug: "vector-database", page: `${ARCH}/knowledge-graph-without-llm` },
  { id: "graph", group: "think", repo: "fractera-graph-lightrag-starter", hue: "#b58cff", slug: "knowledge-graph", page: `${ARCH}/knowledge-graph-without-llm` },
  { id: "memory", group: "think", repo: "fractera-memory-starter", hue: "#b58cff", slug: "memory", page: `${ARCH}/ai-agent-memory` },
  { id: "config", group: "run", repo: "fractera-config-starter", hue: "#ff8fd0", slug: "settings", page: ARCH },
  { id: "market", group: "run", repo: "fractera-market-client-starter", hue: "#58e6b0", slug: "marketplace", page: `${ARCH}/ai-microservices-marketplace` },
  { id: "browser", group: "tools", repo: "fractera-browser-starter", hue: "#8fb6ff", slug: "browser", page: ARCH },
  { id: "mail", group: "tools", repo: "fractera-mail-starter", guide: "https://mail.fractera.ai", hue: "#ffb45c", slug: "mail", page: ARCH },
  { id: "posts", group: "tools", hue: "#ff8fd0", slug: "social-media", page: ARCH },
  { id: "rivals", group: "tools", hue: "#58e6b0", slug: "competitor-monitoring", page: ARCH },
  { id: "projects", group: "ready", repo: "fractera-projects", hue: "#ff8fd0", slug: "projects", page: "/projects" },
  { id: "geochron", group: "ready", repo: "fractera-geochron", hue: "#ffb45c", slug: "geochron", page: "/geochron" },
  { id: "design", group: "ready", repo: "fractera-design", hue: "#5cc8ff", slug: "design", page: "/design" },
  { id: "stripe", group: "later", repo: "fractera-stripe-starter", hue: "#b58cff", slug: "payments", page: ARCH },
  { id: "cache", group: "later", repo: "fractera-redis-cache-starter", hue: "#ffd9a4", slug: "cache", page: ARCH },
]

/** Does the starter's own page stand in this language? */
const written = (slug: string, lang: string) => { const page = branchChild(HUB_BRANCH, slug); return !!page && (lang === "en" || !!page.overrides[lang]?.body) }

/** Where «Read more» leads: the starter's own page as soon as its folder stands, before that the page that tells of the same thing. */
export const partHref = (p: Part, lang: string) =>
  p.slug && written(p.slug, lang) ? `${startersHref(lang)}/${p.slug}` : p.page === ARCH ? architectureHref(lang) : p.page.startsWith(ARCH) ? `/${docLang(lang)}/${ARCHITECTURE}${p.page.slice(ARCH.length)}` : `/${lang}${p.page}`
