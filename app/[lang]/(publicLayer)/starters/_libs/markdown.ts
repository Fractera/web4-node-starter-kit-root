import { priceText } from '@/lib/starters/store'
import type { View } from './resolve'
import { fill, startersWords } from './words'

// A starters page for agents (its `index.md` twin, root step 1-4): the same facts as the page, no site chrome.
export function startersMarkdown(lang: string, view: View): string {
  const w = startersWords(lang)
  if (view.kind === 'starter') {
    const s = view.starter
    return [
      `# ${s.title}`, '', `> ${s.summary}`, '',
      `- ${w.price}: ${priceText(s.price, w.free)}`, `- ${w.listed}: ${s.listedAt.slice(0, 10)}`, `- ${view.section.title}: /${lang}/starters/${view.section.slug}`, '',
      ...(s.gives.length ? [`## ${w.gives}`, '', ...s.gives.map((g) => `- ${g}`), ''] : []),
      ...(s.page ? [`[${w.openAuthor}](${s.page})`, ''] : []),
      `## ${w.install}`, '', ...s.needs.map((n) => `- ${n}`), '', `**${w.marketplace}.** ${s.install || w.installDefault}`, '',
    ].join('\n')
  }
  const head = view.section ? view.section.title : w.all
  return [
    `# ${view.page > 1 ? `${head} — ${fill(w.page, { n: view.page })}` : head}`, '',
    `> ${view.section?.description || (view.section ? fill(w.sectionDescription, { section: view.section.title }) : w.description)}`, '',
    ...view.starters.map((s) => `- [${s.title}](/${lang}/starters/${s.section}/${s.slug}) — ${priceText(s.price, w.free)}. ${s.summary}`),
    '',
    ...(view.page < view.pages ? [`[${w.next}](/${lang}${view.base}/page/${view.page + 1})`, ''] : []),
  ].join('\n')
}
