// The day each public page last changed, for `lastmod` of the sitemap (Roma to the core, Telegram 2004, 2005, 2026-12-24). A search engine believes `lastmod` only when it is true, so the date moves only
// when the WORDS of the page move: this script keeps a fingerprint of them beside the date in lib/seo/lastmod.json. Runs in the prebuild; words unchanged — the file is unchanged.
// `--from-git` takes the first dates from the history. A page drawn by a widget has its words in the widget: WIDGETS below.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..'), PUB = 'app/[lang]/(publicLayer)', W = `${PUB}/_widgets/static`
const OUT = path.join(ROOT, 'lib/seo/lastmod.json'), LANG = 'en'
const WIDGETS = { '': 'widget-static-fractera-home', '/projects': 'widget-static-fractera-projects', '/geochron': 'widget-static-geochron', '/ai-workspace-architect': 'widget-static-architecture', '/ai-agents-for-websites-and-apps': 'widget-static-building', '/starters': 'widget-static-starters', '/design': 'widget-static-showcase-home' }

const abs = (p) => path.join(ROOT, p), dirs = (p) => (fs.existsSync(abs(p)) ? fs.readdirSync(abs(p), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort() : [])
/** The files a widget keeps its words in: words*.ts, words*.json and the folder words/. */
const wordFiles = (dir) => (fs.existsSync(abs(dir)) ? fs.readdirSync(abs(dir), { recursive: true }).map(String).filter((f) => /(^|\/)words[^/]*\.(ts|json)$|(^|\/)words\/.*\.(ts|json)$/.test(f)).sort().map((f) => `${dir}/${f}`) : [])

const pages = {}
for (const [branch, base] of [['_pages', ''], ['ai-workspace-architect/_pages', '/ai-workspace-architect'], ['ai-agents-for-websites-and-apps/_pages', '/ai-agents-for-websites-and-apps'], ['launch/_pages', '/launch'], ['starters/_pages', '/starters'], ['design/_pages', '/design'], ['blog/_pages', '/blog']]) {
  for (const slug of dirs(`${PUB}/${branch}`)) pages[`${base}/${slug}`] = [`${PUB}/${branch}/${slug}/${LANG}.json`]
}
// the pages of the ways take their words from the files of «Launch»: the English one is what search sees
for (const slug of dirs(`${PUB}/launch/_pages`)) pages[`/launch/${slug}`].push(`${W}/widget-static-launch/words-${LANG}.json`)
for (const [sub, w] of Object.entries(WIDGETS)) pages[sub] = [...(pages[sub] ?? []), ...wordFiles(`${W}/${w}`)]

const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}, today = new Date().toISOString().slice(0, 10), next = {}
const fromGit = (files) => { try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: ROOT, encoding: 'utf8' }).trim() } catch { return '' } }
let moved = 0
for (const sub of Object.keys(pages).sort()) {
  const files = pages[sub].filter((f) => fs.existsSync(abs(f)))
  if (!files.length) continue
  const print = createHash('sha256').update(files.map((f) => fs.readFileSync(abs(f), 'utf8')).join('\0')).digest('hex').slice(0, 12)
  if (old[sub]?.print === print) next[sub] = old[sub]
  else { moved++; next[sub] = { date: (process.argv.includes('--from-git') && fromGit(files)) || today, print } }
}
const text = JSON.stringify(next, null, 1) + '\n'
if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== text) fs.writeFileSync(OUT, text)
console.log(`===LASTMOD_OK=== ${Object.keys(next).length} pages, ${moved} with a new date`)
