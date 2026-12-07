import { rootPage } from '@/lib/branch-page'
import { WIDGETS } from './_widgets'

// The blog's root — /<lang>/blog (root step 1-3). Words — ./_data; posts — ./_pages/<slug>/, drawn by ./[slug].
const page = rootPage({ segments: ['(publicLayer)', 'blog'], subPath: '/blog', titleInBody: true, widgets: WIDGETS })

export const revalidate = 300
export const generateMetadata = page.generateMetadata
export default page.Page
