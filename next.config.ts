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
      { source: "/:lang/architecture", destination: "/:lang/m2m", permanent: true },
      // Roma 1737, 1743 (2026-12-24): the pages of the design skills live in English and Russian, the other languages lead to the English one; not permanent, a translation may come.
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/design/:slug([a-z0-9-]+)/:rest*", destination: "/en/design/:slug/:rest*", permanent: false },
      // Roma to the core, 1751 (2026-12-24): the architecture is written in English and Russian.
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/ai-workspace-architect/:rest*", destination: "/en/ai-workspace-architect/:rest*", permanent: false },
      // Roma to the core, 1977 (2026-12-24): the page of the starters is written in English and Russian; the lists and the starters of the store under it keep their languages.
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/starters", destination: "/en/starters", permanent: false },
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/starters/:slug(auth|database|file-storage|embeddings|vector-database|knowledge-graph|memory|settings|marketplace|payments|cache|service-template)/:rest*", destination: "/en/starters/:slug/:rest*", permanent: false },
      { source: "/:lang(de|es|fr|it|pt|tr|zh)/starters/index.md", destination: "/en/starters/index.md", permanent: false },
      { source: "/:lang/architecture/index.md", destination: "/:lang/m2m/index.md", permanent: true },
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
