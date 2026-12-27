import path from "node:path"
import type { NextConfig } from "next"

// The node starts this site with the standalone server: it reads PORT and HOSTNAME
// from the environment, which is exactly how the node assigns a port. `next start`
// refuses to run with `output: standalone`, so the passport names the server file.
//
// The ROOT IS THIS FOLDER, named explicitly. Inside a node the site lives in
// WEB4-ITEMS/core/root, and Next, seeing the node's lockfile above, took the node for
// the project root and tried to compile the node's own proxy.ts.
const root = path.resolve(__dirname)

// THE ADDRESSES OF THE OLD SITE (Roma to the core, Telegram 2012, 2026-12-24: «Выбери сам правильное решение»). Google still shows them, 34 of 40 answered 404. Each leads for good to today's page on the same
// subject, never to the home for want of a better one: a search engine takes such a redirect for a 404. The list is the open code of the old site (fractera-easy-starter). No page tells of these today, so they
// stay 404: partners, regional-partners, sponsors, cases, refund, embed. The first match wins, so a branch with `:rest*` stands after its single pages.
const ARCH = "ai-workspace-architect", LOOP = "blog/the-end-of-prompt-engineering"
const OLD: [from: string, to: string][] = [
  ["mcp-info", ARCH], ["architecture", ARCH], ["m2m", ARCH],
  ["ai-development-loop", LOOP], ["product-loop", LOOP],
  ["token-economics", `${ARCH}/zero-token-architecture`],
  ["next-aircraft-carrier", `${ARCH}/nextjs-boilerplate`],
  ["memory", `${ARCH}/ai-agent-memory`],
  ["skills", `${ARCH}/ai-agent-skills`],
  ["license", "terms"],
  ["deployments/local", `${ARCH}/run-ai-agents-locally`],
  ["deployments/mcp", `${ARCH}/ai-agent-orchestrator`],
  ["deployments/:rest*", `${ARCH}/home-server-vs-vps`],
  ["documentation/authentication-roles-and-providers", `${ARCH}/auth-and-roles`],
  ["documentation/multi-agent-workspace-architecture", `${ARCH}/ai-agent-orchestrator`],
  ["documentation/hermes-brain-setup-and-recovery", `${ARCH}/ai-agent-orchestrator`],
  ["documentation/app-config-mcp-connector", "starters/settings"],
  ["documentation/automation-ontology", `${ARCH}/zero-token-architecture`],
  ["documentation/one-button-workspace-ai-consultant", `${ARCH}/ai-agent-skills`],
  ["documentation/:page(build-time-env-and-redeploy|content-engine-architecture|static-first-rendering-economics)", `${ARCH}/nextjs-boilerplate`],
  ["documentation/:rest*", ARCH],
  ["framework/:rest*", ARCH],
  ["news/:page(multilingual-auth-forms|optional-authorization-one-switch)", "starters/auth"],
  ["news/:page(static-safe-app-config-by-ai|universal-multilingual-footer)", "starters/settings"],
  ["news/only-the-architect-changes-your-workspace", `${ARCH}/ai-agent-security`],
  ["news/:page(mcp-coding-decompose-requests-into-pipeline|project-decomposition-frozen-process|architecture-to-development-steps-materializer)", `${ARCH}/ai-project-management`],
  ["news/:page(add-any-language-to-an-existing-site|multilingual-content-architecture|frozen-archetypes-page-groups-without-code|frozen-template-constructor-compose-structures)", `${ARCH}/nextjs-boilerplate`],
  ["news/ai-draft-settings-evolutionary-pipeline", `${ARCH}/ai-agent-skills`],
  ["news/:rest*", "blog"],
]
// Without a language and in every language but Russian — the English page.
const OLD_ADDRESSES = OLD.flatMap(([from, to]) => [
  { source: `/ru/${from}`, destination: `/ru/${to}`, permanent: true },
  { source: `/:lang([a-z]{2})/${from}`, destination: `/en/${to}`, permanent: true },
  { source: `/${from}`, destination: `/en/${to}`, permanent: true },
])

const nextConfig: NextConfig = {
  output: "standalone",
  // 280-9: the node builds this site into a NEIGHBOUR folder (.next-a / .next-b) while the running
  // build keeps serving — no downtime. Unset, it is the usual .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: root,
  // 314-2: данные страниц (JSON дерева) едут в standalone-сборку — запасной источник, когда `ELEMENT_DIR` не задан.
  outputFileTracingIncludes: {
    '/**': ['./app/**/_data/*.json', './app/**/_pages/**/*.json'],
    // 458-3: шрифт сниппетов читается с диска (lib/snippet/render.mjs), сборщик сам его не находит.
    '/[lang]/**': ['./node_modules/@fontsource/inter/files/inter-*-normal.woff'],
  },
  turbopack: { root },
  serverExternalPackages: ["better-sqlite3"],

  // Old addresses live in other people's bookmarks: they answer with a permanent
  // redirect, not a 404.
  // Root 1-63 (Roma 2026-12-12, Telegram 24: «дизайнерскую часть страницы нужно заблокировать индексацию»): the live previews of the design skills are
  // one sample landing in many styles, so they stay out of search; their first screens, the pictures of the skill pages, stay open.
  async headers() {
    return [{ source: "/design-live/:path((?!.*(?:desktop|phone|og)\\.png$).*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
  },

  // The logo of the header, a file of the node's settings, comes small (lib/shell/site-shell-data.ts).
  images: { remotePatterns: [{ protocol: "https", hostname: "*.fractera.ai", pathname: "/api/media/**" }] },

  async redirects() {
    return [
      ...OLD_ADDRESSES,
      // Roma 1737, 1743 (2026-12-24): the pages of the design skills live in English and Russian, the other languages lead to the English one; not permanent, a translation may come.
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/design/:slug([a-z0-9-]+)/:rest*", destination: "/en/design/:slug/:rest*", permanent: false },
      // Roma to the core, 1751, 2079, 2131: the pages Architecture and Building stand in nine languages, their documents in English and Russian.
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/ai-agents-for-websites-and-apps/:rest+", destination: "/en/ai-agents-for-websites-and-apps/:rest+", permanent: false },
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/ai-workspace-architect/:rest+", destination: "/en/ai-workspace-architect/:rest+", permanent: false },
      // Roma to the core, 2622: «Web4-A2A» is read in Russian first; not permanent, the translations come after his word.
      { source: "/:lang(en|de|es|fr|it|pt|tr|zh)/web4-a2a", destination: "/ru/web4-a2a", permanent: false },
      { source: "/:lang(en|de|es|fr|it|pt|tr|zh)/ai-agent-affiliate-program", destination: "/ru/ai-agent-affiliate-program", permanent: false },
      // The architect pages live in the node's core (280), on its own address. The installer
      // writes that address into ARCHITECT_URL; without it the link has nowhere to go and
      // no rule is made, so the page answers 404 instead of pointing at a wrong host.
      ...(process.env.ARCHITECT_URL
        ? [{ source: "/:lang/architect/:path*", destination: process.env.ARCHITECT_URL.replace(/\/+$/, "") + "/:lang/architect/:path*", permanent: false }]
        : []),
    ]
  },

  // The build moment is computed once, here: `/api/health` reports when the site
  // was BUILT, not when the process started.
  env: {
    NEXT_PUBLIC_BUILT_AT: new Date().toISOString(),
  },
}

export default nextConfig
