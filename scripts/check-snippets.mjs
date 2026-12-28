#!/usr/bin/env node
// Every public page shows its own drawing in a messenger, never a bare card of words (Roma to the core, Telegram 2120, 2026-12-25: «неправильный снипет без иллюстрации»). Red stops the build:
// a page of Architecture, Building, Starters or one of the header (Launch too, 2354) whose drawing does not stand on disk, or a hand-made card of another size. `--self-test` proves that the check does turn red.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..'), LAYER = join(ROOT, 'app/[lang]/(publicLayer)')
const slugs = (branch) => readdirSync(join(LAYER, branch, '_pages'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
const parts = Object.fromEntries([...readFileSync(join(LAYER, '_widgets/static/widget-static-building/parts.ts'), 'utf8').matchAll(/id: "([^"]+)", slug: "([^"]+)"/g)].map((m) => [m[2], m[1]]))
// a way to launch shows the picture of its short screen, the guide «Add a person» the phone with its code (2596)
const ways = Object.fromEntries([...readFileSync(join(LAYER, '_widgets/static/widget-static-launch/ways.ts'), 'utf8').matchAll(/slug: "([^"]+)", group: \d, shot: "([^"]+)"/g)].map((m) => [m[1], m[2]]))
for (const s of slugs('launch')) ways[s] ??= 'phone'
const pages = {
  architecture: slugs('ai-workspace-architect').map((s) => [`/ai-workspace-architect/${s}`, `architecture/main/${s}.webp`]),
  building: slugs('ai-agents-for-websites-and-apps').map((s) => [`/ai-agents-for-websites-and-apps/${s}`, `building/main/${parts[s]}.webp`]),
  launch: Object.entries(ways).map(([s, shot]) => [`/launch/${s}`, `launch/launch-${shot}.webp`]),
  starters: slugs('starters').map((s) => [`/starters/${s}`, `starters/${s}.jpg`]),
  first: [['/ai-workspace-architect', 'architecture/main/microservices-for-ai-agents.webp'], ['/starters', 'starters/core.jpg'], ['/projects', 'starters/projects.jpg'], ['/geochron', 'starters/geochron.jpg'], ['/launch ru', 'launch/scene-ru.webp'], ['/launch en', 'launch/scene-en.webp'], ...['home', 'building'].flatMap((f) => ['en', 'ru'].map((l) => [`/${f} ${l}`, `${f}/snippet/${l}.png`]))],
}
const png = (file) => { const b = readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)] }

function look(has) {
  const bad = [], all = Object.values(pages).flat()
  if (pages.architecture.length < 16 || pages.building.length < 9 || pages.starters.length < 17 || pages.launch.length !== 9) bad.push('fewer pages read than stand on the site')
  for (const [page, file] of all) {
    const f = join(ROOT, 'public', file)
    if (!has(f)) { bad.push(`${page}: no drawing public/${file}`); continue }
    if (file.endsWith('.png') && png(f).join('×') !== '1200×630') bad.push(`${page}: the card is ${png(f).join('×')}, 1200×630 is owed`)
  }
  return { bad, count: all.length }
}

if (process.argv.includes('--self-test')) {
  // on Windows join() writes «\\»: without the turn no drawing ever counted as gone, and every push was red there from 25 to 28 December
  const gone = Object.values(pages).flat().map(([, f]) => f), deaf = gone.filter((g) => !look((f) => !f.replaceAll('\\', '/').endsWith(g) && existsSync(f)).bad.length)
  if (deaf.length) { console.error('===SNIPPETS_SELF_TEST_FAILED===', deaf.join('; ')); process.exit(1) }
  console.log(`===SNIPPETS_SELF_TEST_OK=== red for each of ${gone.length} drawings when it is gone`)
} else {
  const { bad, count } = look(existsSync)
  if (bad.length) { console.error(`===SNIPPETS_FAILED=== ${bad.length}\n  ${bad.join('\n  ')}`); process.exit(1) }
  console.log(`===SNIPPETS_OK=== ${count} cards, each with a drawing`)
}
