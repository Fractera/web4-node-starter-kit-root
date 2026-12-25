import { markdownRoute } from '@/lib/aio/md-route'

// The page «Building» for agents (the Markdown twin); its folder takes this address away from [slug]/index.md (Roma to the core, 2079).
const md = markdownRoute('/ai-agents-for-websites-and-apps')

export const revalidate = 300
export const dynamicParams = true
export const generateStaticParams = md.generateStaticParams
export const GET = md.GET
