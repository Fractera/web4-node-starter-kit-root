// node public/nexu-io-design-brief/wheels/build.mjs [--check] — wheels.mjs + page.html + page.css + turn.js → index.html.
// It refuses: a word on the line that is not whole, two words that touch, a word wider than its wheel, a value of the eight wheels that
// is not in the skill's own list or one that is missing, a colour outside the brief, a pair of text and ground under 4.5 : 1, a token of
// DESIGN.md that the style does not use, and (--check) a stale page. values.json holds the skill's lists, copied from its SKILL.md.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as L from './wheels.mjs'
import { band, count, listed, problems, wide } from './drum.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html')
const read = (f) => readFileSync(join(HERE, f), 'utf8'), check = process.argv.includes('--check')
const src = read('page.html'), css = read('page.css'), values = JSON.parse(read('values.json'))

// The eight wheels against the skill's list, both ways
const eight = L.BRIEF.flatMap((d) => d.wheels)
for (const [key, list] of Object.entries(values)) {
  const w = eight.find((q) => q.key === key)
  if (!w) { problems.push(`no wheel for ${key}`); continue }
  for (const v of w.words) if (!list.includes(v)) problems.push(`${key}=${v} is not in the skill's list`)
  for (const v of list) if (!w.words.includes(v)) problems.push(`${key}=${v} is missing on its wheel`)
}

// What stands under the eight wheels
const NOTES = {
  palette: 'Warm grounds, dark brown words.', accent: 'The line and the main button, nothing else.', typography: 'This text.',
  display: 'We asked for clash_display. Its licence keeps the file out of public code, so the wheel went one step on.',
  layout: 'Rows of unequal length.', mood: 'Flat, and no shadows.',
  density: 'Left open. The rule: always balanced, 72 px between sections.', exclude: 'Left open. The rule: none, unless someone asks.',
}
const keys = (d) => `<ol class="keys">${d.wheels.map((w) => `<li><b>${w.key}</b>${NOTES[w.key]}</li>`).join('')}</ol>`

const all = [L.HERO, ...L.JOBS, L.MEMORY, L.WHERE, L.TELEGRAM, L.CLAUDE, L.HOURS, L.STEPS, L.ASKS, ...L.BRIEF, L.LAST]
const drums = {}, lines = {}
for (const d of all) {
  const live = d.id === 'hero', down = live ? ['line', 1] : d.id === 'last' ? [0, 'line'] : [0, 1]
  const a = wide(d, { live, down }), b = band(d, { live })
  lines[d.id] = a.line
  const names = `<ul class="sr">${d.wheels.map((w) => `<li>${listed(w)}.</li>`).join('')}</ul>`
  drums[d.id] = a.svg + b.svg + names + (d.wheels[0].key ? keys(d) : '')
  d.H = a.H; d.Hp = b.H
}
let html = src.replace(/\{\{drum ([\w-]+)\}\}/g, (_, id) => { if (!drums[id]) problems.push(`no drum ${id}`); return drums[id] ?? '' })
  .replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
const left = html.match(/\{\{[^}]*\}\}/)
if (left) problems.push(`not filled: ${left[0]}`)

// The text over a line ends where the line of its drum lies
for (const [id, sel] of [['memory', '#memory{--up:'], ['telegram', '.low{--up:'], ['claude', '.low{--up:']]) {
  const at = +css.split(sel)[1].match(/\* (\d+)\)/)[1]
  if (Math.abs(at - lines[id]) > 2) problems.push(`${id}: the line lies at ${lines[id].toFixed(1)}, the style says ${at}`)
}

// Colours: only the brief's six, and every pair of words and ground
const color = Object.fromEntries([...css.matchAll(/--(\w+):(#[0-9A-F]{6})/g)].map((m) => [m[1], m[2]]))
const BRIEF_COLOURS = ['#FFFBEB', '#FEF3C7', '#451A03', '#92400E', '#10B981', '#059669']
for (const h of `${css} ${src} ${read('turn.js')}`.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?=[;} ])/gi) ?? []) if (!BRIEF_COLOURS.includes(h.toUpperCase())) problems.push(`the colour ${h} is not in the brief`)
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [['ink', 'ground'], ['ink', 'surface'], ['ink', 'accent'], ['ground', 'ink'], ['surface', 'ink'], ['ground', 'brown'], ['surface', 'brown']]
const seen = PAIRS.map(([a, b]) => ratio(color[a], color[b]))
PAIRS.forEach(([a, b], i) => { if (seen[i] < 4.5) problems.push(`${a} on ${b}: ${seen[i].toFixed(2)}`) })
const design = readFileSync(join(HERE, '..', 'DESIGN.md'), 'utf8')
for (const h of BRIEF_COLOURS) if (!design.includes(h) || !css.includes(h)) problems.push(`${h} is not in both DESIGN.md and the style`)
for (const s of ['72px', '40px', '1200px', 'clamp(2rem,5vw,3.5rem)', '1rem/1.6']) if (!css.includes(s) || !design.replace(/, /g, ',').includes(s)) problems.push(`${s} is not in both DESIGN.md and the style`)

const pc = (n) => `${Math.round(n * 1e4) / 100}%`, go = L.LAST
const place = `.go{--gx:${pc(go.spot.x / 1440)};--gy:${pc(go.spot.y / go.H)};--px:${pc(go.spotP.x / 390)};--py:${pc(go.spotP.y / go.Hp)}}`
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/([{;,}])\n/g, '$1').replace(/;\n?}/g, '}').trim()
// The spare faces: what stands on the screen until our fonts arrive, resized by fallback.py to take the same room
const LOCAL = {
  Arial: { 400: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], 700: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] },
  Roboto: { 400: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], 700: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] },
}
const spare = JSON.parse(read('fallback.json'))
if (spare.length !== 8) problems.push(`${spare.length} spare faces instead of 8`)
const faces = spare.map((f) => `@font-face{font-family:"${f.family} Fallback${f.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[f.device][f.weight].map((n) => `local("${n}")`).join(',')};font-weight:${f.weight === 700 ? '600 1000' : '100 500'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${f[k]}`).join(';')}}`).join('')
html = html.replace('/*css*/', () => small(faces + css + place)).replace('/*js*/', () => read('turn.js').trim())
const words = src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}|<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\w/.test(w)).length

// The scripts after this one (sizes and blurs of pictures, the shared band) write into index.html too: they are left out of the comparison.
const plain = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) { if (!existsSync(OUT) || plain(readFileSync(OUT, 'utf8')) !== plain(html)) problems.push('index.html is stale') }
else if (!problems.length || process.argv.includes('--draft')) writeFileSync(OUT, html)
console.log(`${all.length} drums, ${count.wheels} wheels, ${count.words} words on them, ${count.drawn} drawn in two ways, ${count.gaps} gaps measured, narrowest ${count.narrowest.toFixed(1)}, ${words} words of text, lowest contrast ${Math.min(...seen).toFixed(2)}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((n) => '  - ' + n).join('\n') + '\n===WHEELS_FAILED===' : '===WHEELS_OK===')
process.exit(problems.length ? 1 : 0)
