import { markdownRoute } from '@/lib/aio/md-route'

// The page «Design» for agents (the Markdown twin of /<lang>/design): the folder design/ takes this address away from [slug]/index.md.
const md = markdownRoute('/design')

export const revalidate = 300
export const dynamicParams = true
export const generateStaticParams = md.generateStaticParams
export const GET = md.GET
