import { markdownRoute } from '@/lib/aio/md-route'

// The blog's list for agents (markdown twin of /<lang>/blog, root step 1-3).
const md = markdownRoute('/blog')

export const revalidate = 300
export const dynamicParams = true
export const generateStaticParams = md.generateStaticParams
export const GET = md.GET
