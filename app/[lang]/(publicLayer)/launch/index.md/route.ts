import { markdownRoute } from '@/lib/aio/md-route'

// The page «Launch» for agents. The page itself is a child of the public branch (../[slug]), but this folder of its ways takes the address of its copy away from there.
const route = markdownRoute('/launch')

export const revalidate = 300
export const dynamicParams = true
export const GET = route.GET
export const generateStaticParams = route.generateStaticParams
