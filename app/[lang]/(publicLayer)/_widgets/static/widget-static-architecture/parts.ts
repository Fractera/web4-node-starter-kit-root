import type { OwnPage } from "@/lib/menu/own-pages"
import type { PartId } from "./words"
import starterNames from "./starter-names.json"

// The sixteen parts of the architecture in their order: the address of the page that tells one part at length, the place where its claim is checked and the open
// repository a person takes it from (Roma, Telegram 1780: every microservice is a starter anybody can adapt).
const GIT = "https://github.com/Fractera/"
const CORE = `${GIT}web4-node-starter-kit/blob/main/`
export const REPO = `${GIT}web4-node-starter-kit`

/** A link and the words it shows: a file or a repository, the same in every language. */
export type Place = [label: string | { en: string; ru: string }, href: string]
export const placeLabel = (label: Place[0], lang: string) => (typeof label === "string" ? label : lang === "ru" ? label.ru : NAMES[lang]?.[label.en] ?? label.en)
/** The names of the starters' pages in the seven later languages (Roma to the core, 2131), as those pages call themselves. */
const NAMES: Record<string, Record<string, string>> = starterNames
const repo = (name: string): Place => [name, GIT + name]
const file = (path: string): Place => [path, CORE + path]
/** A skill of the CORE's repository, by its name: this element has no such skill. */
const skill = (name: string): Place => file(`.claude/skills/${name}/SKILL.md`)

/** The page of this site about the same starter: what it takes, what it returns, how it differs from others (Roma to the core, 2004). */
const starter = (slug: string, en: string, ru: string): Place => [{ en, ru }, `/{lang}/starters/${slug}`]

export const PARTS: { id: PartId; slug: string; check: Place[]; take: Place[]; /** the pages of this site that tell of the same thing (Roma, 1801) */ pages?: OwnPage[] }[] = [
  { id: "microservices", slug: "microservices-for-ai-agents", check: [file("WEB4-ITEMS-REGISTRY/web4-items.json")], take: [repo("fractera-custom-item-starter")] },
  { id: "orchestrator", slug: "ai-agent-orchestrator", check: [file("package.json")], take: [repo("web4-node-starter-kit")] },
  { id: "claude", slug: "claude-code-agents", check: [["scripts/check-instruction.mjs", `${GIT}fractera-custom-item-starter/blob/main/scripts/check-instruction.mjs`]], take: [repo("fractera-custom-item-starter")] },
  { id: "zero", slug: "zero-token-architecture", check: [skill("repeated-work-to-scripts")], take: [repo("fractera-native-item-starter"), starter("service-template", "AI microservice starter template", "Шаблон ИИ-микросервиса")] },
  { id: "models", slug: "which-ai-model-for-which-task", check: [file("lib/agent-kit/modes.cjs")], take: [repo("web4-node-starter-kit")] },
  { id: "memory", slug: "ai-agent-memory", check: [["README.md", `${GIT}fractera-memory-starter#using-the-memory`]], take: [repo("fractera-memory-starter"), starter("memory", "Long-term memory starter", "Стартер долгой памяти")] },
  { id: "graph", slug: "knowledge-graph-without-llm", check: [["fractera-embeddings-starter", `${GIT}fractera-embeddings-starter#the-model`]], take: [repo("fractera-graph-lightrag-starter"), starter("knowledge-graph", "LightRAG starter", "Стартер LightRAG")] },
  { id: "auth", slug: "auth-and-roles", check: [file("lib/roles.ts")], take: [repo("fractera-auth-starter"), starter("auth", "Next.js auth starter", "Стартер авторизации")] },
  { id: "next", slug: "nextjs-boilerplate", check: [file("scripts/check-static.mjs")], take: [repo("fractera-custom-item-starter")] },
  { id: "projects", slug: "ai-project-management", check: [["Projects", "/{lang}/projects"], ["Geochron", "/{lang}/geochron"]], take: [repo("fractera-projects"), repo("fractera-geochron")], pages: ["projects", "geochron"] },
  { id: "skills", slug: "ai-agent-skills", check: [file("lib/agent-kit/skills/catalog/cards.jsonl")], take: [repo("fractera-design")], pages: ["design"] },
  { id: "teams", slug: "ai-workspace-for-teams", check: [skill("integrator")], take: [repo("fractera-custom-item-starter")] },
  { id: "market", slug: "ai-microservices-marketplace", check: [["fractera.ai/starters", "/{lang}/starters"]], take: [repo("fractera-market-client-starter"), starter("marketplace", "AI marketplace client starter", "Стартер клиента маркетплейса")] },
  { id: "thousand", slug: "run-ai-agents-locally", check: [file("lib/server-port.cjs")], take: [repo("fractera-custom-item-starter")] },
  { id: "vps", slug: "home-server-vs-vps", check: [["scripts/dedicated-server", `${GIT}web4-node-starter-kit/tree/main/scripts/dedicated-server`]], take: [repo("web4-node-starter-kit")] },
  { id: "security", slug: "ai-agent-security", check: [file("scripts/dedicated-server/redteam.sh")], take: [file("scripts/dedicated-server/fractera-element.sh")] },
]
