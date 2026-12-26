import { childRoute } from '@/lib/branch-page'
import { WIDGETS } from '../_widgets'

// A way to launch: one route for every folder ../_pages/<slug>/ (Roma to the core, Telegram 2596). /<lang>/launch itself is a child of the public branch ([slug]).
const route = childRoute({ segments: ['(publicLayer)', 'launch'], subPath: '/launch', widgets: WIDGETS })

export const revalidate = 300
export const dynamicParams = true
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
