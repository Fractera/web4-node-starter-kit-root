// @local — the showcase's home (step 3-11): the core's page approved by Roma on 2026-12-12 («Жду публикацию»), served as it was drawn.
import { pictureAlt } from '@/lib/picture-alt'
import { preload } from 'react-dom'
import { brand } from '@/lib/brand'
import { launchHref } from '@/lib/menu/own-pages'
import { startWord } from '../widget-static-next-pages/start-actions'
import { langOf, partOf, wordsOf } from './say'
import { cards, cardHtml, liveCount, LIVE, type Lang } from './cards'
import { HomeIsland } from './home-island.client'
import { blurred, filmTag, noHotfix, HOME_IMG_CSS, HOME_SNAP_CSS } from './home-html'
import { versioned } from './versioned'
import { Faq } from '@/components/sections/section-faq'
import { faqOf } from './faq'
import { anchorsHtml, pagerHtml, pagesCss } from './pages'

// THE HOME IS THE CORE'S DRAWING, NOT OURS (RECIPE.md of from-core/home): its HTML parts (hero, story, library, recipe) stand here word
// for word, scoped under `.dsp.home` by the package's how.css and home.css; only the cards are ours — this element's catalog in the
// package's card look — and every «108» is the number of those cards. The page is whole without JavaScript (all cards seen, the poster
// stands); the island adds the film, the sort, the stars and the scenes. `npm run home:import` brings a new package.
const COUNT = /(?<=[\s>])108(?=[\s<])/g
const DATE = '2026-12-12'

/**
 * The first sort button flips (step 3-17; Roma 758, 760; spec from-core/cta/SPEC-3.md, the core's fix of c58d0bb): the package draws it —
 * `data-sort="added"`, span.sfull (the full words) and span.sshort (the short ones, shown on a phone by its home.css; renamed from .lf/.ls, which collided with the story's .ls overlay — the core's fix of 2026-12-14), no icon.
 * Here it gets both states' words in data-* and its aria-label (the full words of the order shown); the island flips them.
 */
const attr = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
function flipButton(library: string, oldest: string, newest: string, short: [string, string]): string {
  const from = 'data-sort="added">'
  if (!library.includes(from)) throw new Error('the package has no sort button data-sort="added"')
  return library.replace(from, `data-sort="added" data-dir="old" data-old="${attr(oldest)}" data-new="${attr(newest)}" data-old-s="${attr(short[0])}" data-new-s="${attr(short[1])}" aria-label="${attr(oldest)}">`)
}

/** Each top container of the drawing gets its address for the «Live site» highlight. */
function addressed(html: string, from: number): string {
  let i = from
  return html.replace(/<(header|section|article) class="/g, (_m, tag) => `<${tag} data-block="h${(i++).toString(36).padStart(4, '0')}" class="`)
}

/** The picture of the first screen is called by the h1 it stands beside (lib/picture-alt.ts; Roma, 1925). */
function calledByTitle(hero: string): string {
  const h1 = hero.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '')
  return h1 ? hero.replace(/(<div class="fm"><img [^>]*?alt=")[^"]*"/, (_m, a) => `${a}${pictureAlt(h1).replace(/"/g, '&quot;')}"`) : hero
}

/** The three of the first screen stand in one row on a computer (Roma to the core, 2372). */
const THREE_CSS = '@media (min-width:68rem){.dsp.home .hero .acts{flex-wrap:nowrap;width:max-content}}'

/** The first button of the first screen starts Fractera and leads to «Launch»; the drawing's own «Choose a skill» stands beside it, quiet (Roma to the core, 2362). */
function startFirst(hero: string, lang: string): string {
  const from = '<a class="cta" href="#skills">'
  if (!hero.includes(from)) throw new Error('the package has no button <a class="cta" href="#skills">')
  // the drawing's «See how it works» leads to the home: three buttons are the standard (2372)
  return hero.replace(/<a class="cta gh" href="\/[a-z]{2}">[^<]*<\/a>/, '').replace(from, `<a class="cta" data-launch href="${launchHref(lang)}">${startWord(lang)}</a><a class="cta gh" href="#skills">`)
}

export async function ShowcaseHome({ lang }: { lang: string }) {
  const l: Lang = langOf(lang), pics = l === 'ru' ? 'ru' : 'en'
  const part = partOf(l)
  const w = (wordsOf(l) as unknown as { home: { metaTitle: string; metaText: string; film: string; cat: string; sorts: string[]; newest: string; short: [string, string] } }).home
  const all = cards(l)
  const n = '108' // the number is Roma's (2405): the cards are those that have or get a live page
  const grid = all.map((c, i) => cardHtml(c, i, l)).join('')
  // The build-time pass (home-html.ts): the hotfix leaves, the film gets its own tag, every picture its blurred placeholder.
  const html = await blurred(filmTag(
    addressed(startFirst(calledByTitle(noHotfix(part.hero)), lang), 100) +
    addressed(part.story, 200) +
    addressed(flipButton(part.library, w.sorts[0], w.newest, w.short).replace('{{CARDS}}', grid).replace('{{ANCHORS}}', anchorsHtml(all.length)).replace('{{PAGER}}', pagerHtml(all.length, part.pager)), 300),
  ))
  const site = brand().siteUrl
  const at = (p: string) => (/^https?:/.test(p) ? p : `${site}${p}`)
  const poster = `/design-page/film/poster-${pics}.webp`
  preload(poster, { as: 'image', type: 'image/webp', fetchPriority: 'high' })

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: w.metaTitle.replace(/\s\|\s[^|]+$/, ''),
    description: w.metaText,
    url: `${site}/${l}/design`,
    inLanguage: l,
    mainEntity: {
      '@type': 'ItemList',
      name: w.cat.replace(COUNT, n),
      numberOfItems: all.length,
      itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: at(c.href), name: c.name })),
    },
    video: {
      '@type': 'VideoObject',
      name: w.film,
      description: w.metaText,
      thumbnailUrl: at(poster),
      contentUrl: at(`/design-page/film/loop-${pics}.mp4`),
      uploadDate: DATE,
      duration: 'PT30S',
      inLanguage: l,
    },
  }

  return (
    <>
      <link rel="stylesheet" href={versioned('/design-page/how.css')} precedence="default" />
      <link rel="stylesheet" href={versioned('/design-page/home.css')} precedence="default" />
      <style href="home-img" precedence="default">{HOME_IMG_CSS + HOME_SNAP_CSS + pagesCss(all.length) + THREE_CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <div className="dsp home" data-block="hm001" dangerouslySetInnerHTML={{ __html: html.replace(COUNT, n).replace(LIVE, liveCount(all)) }} />
      <div data-block="hm003" data-app-column style={{ '--font-body': 'Geologica', '--font-heading': 'Geologica', '--heading-weight': 740, fontWeight: 350 } as React.CSSProperties} className="font-sans"><div data-block="hm004" className="mx-auto w-full max-w-3xl px-6 pb-16"><Faq title={faqOf(l).title} items={faqOf(l).items} /></div></div>
      <HomeIsland searchSrc={versioned('/design-page/search.js')} />
    </>
  )
}
