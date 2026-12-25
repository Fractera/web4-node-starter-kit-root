import type { PartId } from "./words"

// The nine parts of the page «Building» in Roma's order (2079): the address of the document that tells one part at length, and whether the thing itself is still to come.
export const PARTS: readonly { id: PartId; slug: string; soon?: true }[] = [
  { id: "foundation", slug: "app-development-cost" },
  { id: "design", slug: "website-split-testing" },
  { id: "quiz", slug: "ai-product-requirements" },
  { id: "versions", slug: "mvp-development-with-ai" },
  { id: "reverse", slug: "reverse-engineering-a-website" },
  { id: "site", slug: "high-traffic-website-architecture" },
  { id: "miniapp", slug: "telegram-mini-app-for-business", soon: true },
  { id: "mobile", slug: "react-native-app-and-website", soon: true },
  { id: "agent", slug: "ai-coding-agent-for-each-project" },
]
