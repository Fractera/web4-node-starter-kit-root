#!/usr/bin/env node
// Every section of /starters has a page of its own with a full description (Roma to the core, Telegram 2064, 2067, 2026-12-25: «Жду гарантию того что все представлены секции имеют свою
// собственную страницу с описанием»). Red stops the build. The list of the sections is read from the widget itself, so a new section cannot be forgotten here.
// Owed: a `slug` of its own, the words in English and Russian (title, description, at least 9 headings, 3 tables, 450 words, questions), the link picture. A language not written yet is named, not red:
// there the button leads to the older page (`written` in parts.ts). `--self-test` proves that the check does turn red.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..'), HUB = join(ROOT, 'app/[lang]/(publicLayer)')
const PARTS = join(HUB, '_widgets/static/widget-static-starters/parts.ts'), PAGES = join(HUB, 'starters/_pages')
const OWED = ['en', 'ru'], LATER = ['de', 'es', 'fr', 'it', 'pt', 'tr', 'zh']

const sections = (source) => [...source.matchAll(/^\s*\{ id: "([^"]+)", group: .*$/gm)].map((m) => ({ id: m[1], slug: m[0].match(/\bslug: "([^"]+)"/)?.[1] }))
const words = (body) => JSON.stringify(body.map(({ bid, kind, ...rest }) => rest)).replace(/[[\]{}":,|`]/g, ' ').split(/\s+/).filter(Boolean).length

function look(source, read, has) {
  const bad = [], debt = [], seen = new Map(), all = sections(source)
  if (all.length < 17) bad.push(`only ${all.length} sections read from parts.ts, at least 17 stand on the page`)
  for (const { id, slug } of all) {
    if (!slug) { bad.push(`${id}: no page of its own (no slug in parts.ts)`); continue }
    if (seen.has(slug)) bad.push(`${id}: shares the page ${slug} with ${seen.get(slug)}`)
    seen.set(slug, id)
    for (const l of OWED) {
      const w = read(slug, l)
      if (!w) { bad.push(`${id}: no page /${l}/starters/${slug}`); continue }
      const body = w.body ?? [], n = (kind) => body.filter((b) => b.kind === kind).length
      if (!w.title || !w.description) bad.push(`${id}/${l}: no title or description`)
      if (n('text-h2') < 9) bad.push(`${id}/${l}: ${n('text-h2')} headings, at least 9 are owed`)
      if (n('text-table') < 3) bad.push(`${id}/${l}: ${n('text-table')} tables, at least 3 are owed`)
      if (words(body) < 450) bad.push(`${id}/${l}: ${words(body)} words, at least 450 are owed`)
      if (!body.some((b) => b.kind === 'section-faq' && b.items?.length)) bad.push(`${id}/${l}: no questions and answers`)
    }
    if (!has(slug)) bad.push(`${id}: no link picture public/starters/${slug}.jpg`)
    const later = LATER.filter((l) => !read(slug, l)?.body)
    if (later.length) debt.push(`${slug}: ${later.join(' ')}`)
  }
  return { bad, debt, count: all.length }
}

const source = readFileSync(PARTS, 'utf8')
const read = (slug, l) => { const f = join(PAGES, slug, `${l}.json`); return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null }
const has = (slug) => existsSync(join(ROOT, 'public/starters', `${slug}.jpg`))

if (process.argv.includes('--self-test')) {
  const first = sections(source)[0].slug
  const cases = {
    'a section without a slug': look(source.replace(/ slug: "[^"]+",/, ''), read, has),
    'a page that is gone': look(source, (s, l) => (s === first && l === 'ru' ? null : read(s, l)), has),
    'a page without a description': look(source, (s, l) => (s === first ? { title: 'x', description: 'y', body: [] } : read(s, l)), has),
  }
  const deaf = Object.entries(cases).filter(([, r]) => !r.bad.length).map(([k]) => k)
  if (deaf.length || look(source, read, has).bad.length) { console.error('===STARTER_PAGES_SELF_TEST_FAILED===', deaf.join('; ')); process.exit(1) }
  console.log('===STARTER_PAGES_SELF_TEST_OK=== red in all', Object.keys(cases).length, 'broken cases, green on the real page')
} else {
  const { bad, debt, count } = look(source, read, has)
  if (debt.length) console.log(`languages still to be written: ${debt.join(' · ')}`)
  if (bad.length) { console.error(`===STARTER_PAGES_FAILED=== ${bad.length}\n  ${bad.join('\n  ')}`); process.exit(1) }
  console.log(`===STARTER_PAGES_OK=== ${count} sections, each with a page of its own`)
}
