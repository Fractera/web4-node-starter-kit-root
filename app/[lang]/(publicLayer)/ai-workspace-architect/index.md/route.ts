import { markdownRoute } from '@/lib/aio/md-route'

// The page «Architecture» for agents (the Markdown twin of /<lang>/ai-workspace-architect): the folder ai-workspace-architect/ takes this address away from [slug]/index.md.
const md = markdownRoute('/ai-workspace-architect')

export const revalidate = 300
export const dynamicParams = true
export const generateStaticParams = md.generateStaticParams
export const GET = md.GET
