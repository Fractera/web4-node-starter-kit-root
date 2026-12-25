// node public/waza-ui/row/build.mjs [--check] [--page]: list.mjs + rows.mjs + words.mjs + page.html + page.css + yes.js + direction.md + measured.json
// → index.html and DIRECTION.md. It makes the page out of its sources and never rewrites a source. It refuses: a row that could not stand or lean so
// (rows.mjs), raspberry that does not wait, a pair of colours that is too weak, a gradient, a shadow, a raw colour, an em dash, a state in a class, a
// heading of the landing that is not there word for word, a page that measure.mjs did not measure, whatever it found, and (--check) a stale file.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { GO, GROUND, INK, MILK, NEAR, NOTES, REMINDERS, ROWS, TIP, UP, WAITS, WINDOWS } from './list.mjs'
import { count, draw, moves, motion, plate, problems, rows } from './rows.mjs'
import { FIVE, FOUND, OPENINGS } from './words.mjs'
import { wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p))
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css'), js = read('yes.js').trim(), md = has('direction.md') ? read('direction.md') : ''
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()

// ---- colours: four, and raspberry waits and does nothing else
const COLOURS = { turquoise: GROUND, ink: INK, milk: MILK, waits: WAITS }
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(css.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes|border-(?:left|right):|transition:\s*all/.test(css)) say('page.css: a gradient, a shadow, a blur, a side stripe or an animation')
const MAY = ['.p.waits', '#yes']
for (const [, sel] of css.matchAll(/([^{}]+)\{[^{}]*var\(--waits\)[^{}]*\}/g)) if (!MAY.includes(sel.replace(/\/\*[\s\S]*?\*\//g, '').trim())) say(`page.css: raspberry on a thing that does not wait: ${sel.trim()}`)
for (const sel of MAY) if (!new RegExp(`${sel.replace('.', '\\.')}\\{[^}]*background:var\\(--waits\\)`).test(css)) say(`page.css: ${sel} waits and is not raspberry`)
export const PAIRS = [['words on the ground', INK, GROUND, 4.5], ['words on a plate that waits', MILK, WAITS, 4.5], ['words on a dark plate', MILK, INK, 4.5], ['words on a milk plate, and at night', INK, MILK, 4.5], ['words on a call', GROUND, INK, 4.5], ['a dark plate on the ground', INK, GROUND, 3], ['a plate that waits on the ground', WAITS, GROUND, 3], ['the outline of a milk plate on the ground', INK, GROUND, 3], ['the outline of a milk plate on the plate', INK, MILK, 3], ['a milk plate at night', MILK, INK, 3], ['the outline of a plate that waits at night', MILK, INK, 3]]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${wcag(a, b).toFixed(2)}, needs ${need}`)

// What the page is doing is kept in attributes of the scene and never in a class.
if (/classList|className|setAttribute\('class/.test(js)) say('yes.js: a state in a class')
for (const [, state] of js.matchAll(/scene\.dataset\.(\w+)/g)) for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!sel.startsWith('#scene')) say(`page.css: the state ${state} is used outside the scene: ${sel}`)

// a name has one meaning: the classes of the rows carry their own prefix, and no state shares a name with a class
const classes = new Set([...src.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' ')))
for (const id of Object.keys(ROWS)) if (new RegExp(`\\.${id}\\b`).test(css) && !classes.has(id) && id !== 'hero') say(`page.css: .${id} is the name of a row and of something else`)
for (const [, state] of js.matchAll(/scene\.dataset\.(\w+)/g)) if (classes.has(state) || new RegExp(`\\.${state}\\b`).test(css)) say(`the state ${state} is a class too`)

// ---- the drawings
const slots = { ...Object.fromEntries(Object.entries(OPENINGS).map(([k, t]) => [k, `<span>“${t}”</span>`])), ...Object.fromEntries(Object.entries(FIVE).map(([k, [q, a]]) => [k, `<h3>${q}</h3><p>${a}</p>`])), go: '<a class="go" href="https://fractera.ai">Get Fractera free</a>' }
const shown = new Set()
const open = (id, label) => { const r = rows[id]; if (!r) { say(`no row ${id}`); return '' } shown.add(id); const { d, m } = r, words = ['hours', 'seven', 'five', 'last', 'memory'].includes(id); return `<div class="row row-${id}${d && !m && id !== 'five' ? ' only-d' : ''}${m && !d ? ' only-m' : ''}" style="--H:${(d ?? m).H}${d && m ? `;--mH:${m.H}` : ''}"${label ? ` role="img" aria-label="${label}"` : words ? '' : ' aria-hidden="true"'}>${draw(id, slots)}` }
shown.add('hero')
const track = rows.hero.d.plates.map((q, i) => (i ? `<i class="p n${i}" style="${plate('hero', i).style}"></i>` : '')).join('')
if (rows.hero.d.plates.length - 1 !== REMINDERS || rows.hero.m.plates.length - 1 !== REMINDERS) say('five reminders and another number of plates')
for (const v of ['d', 'm']) { const [y, ...o] = rows.hero[v].plates; if (o.some((q) => q.h >= y.h || q.t >= y.t)) say('the yes is not the tallest plate of the first row') }

// ---- the page
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = has('fallback.json') ? JSON.parse(read('fallback.json')) : []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Arial: { text: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], big: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] }, Roboto: { text: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], big: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Reddit Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 900'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const style = small(`${faces}\n${css.replace('/*colours*/', '§').replace('/*go*/', GO).replace('/*up*/', UP).replace('/*tip*/', TIP)}\n${motion()}`).replace('§', Object.entries(COLOURS).map(([k, v]) => `--${k}:${v};`).join(''))
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (NAMES.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const found = FOUND.length ? `<div class="found"><p class="big">What its own review found on our first drawing.</p><ul role="list">${FOUND.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ul></div>` : ''
const fill = { theme: GROUND, notes: NOTES, track, found, mark: '<i aria-hidden="true"></i>', yes: `style="${plate('hero', 0).style}"` }
const put = (s) => s.replace(/\{\{row (\w+)(?: \| ([^}]+))?\}\}/g, (_, id, label) => `${open(id, label)}</div>`).replace(/\{\{begin (\w+)\}\}/g, (_, id) => open(id)).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const index = named(tables(put(src))).replace('/*css*/', () => style).replace('/*js*/', () => js)
for (const id of Object.keys(ROWS)) if (!shown.has(id)) say(`the row ${id} is not on the page`)
if (index.includes('—')) say('an em dash')

// ---- the landing itself
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="six"', 'id="memory"'), /<li\b/g) !== 6 || many(part('class="moments"', 'id="versus"'), /<li\b/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
for (const list of [rows.jobs.d.plates, [...rows.done.m.plates, ...rows.wait.m.plates]]) if (list.map((q) => q.state).join() !== 'leans,leans,leans,lies,waits,waits') say('four jobs have gone over, posting and paying wait')
if (rows.memory.d.plates.length !== NOTES || rows.memory.m.plates.length !== NOTES) say('another number of notes')
if (rows.hours.d.plates.filter((q) => q.state !== 'waits').length !== 8 || rows.night.m.plates.length !== 8) say('23:40 to 06:40, a plate an hour, is eight plates')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="DIRECTION.md"')) say('the scene or the link to DIRECTION.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the report
const words = plain(index.slice(index.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
let doc = md
if (!only) {
  const got = has('measured.json') ? JSON.parse(read('measured.json')) : null
  if (!md) say('no direction.md')
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else {
    got.problems.forEach(say)
    const put2 = { ...got.fill, ...count, words, near: NEAR, go: GO, up: UP, tip: TIP, notes: NOTES, yesLean: Math.round(moves.d[0].a), windows: WINDOWS.map((w) => w[0]).join(', '), pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${wcag(a, b).toFixed(2)} | ${need} |`).join('\n') }
    doc = md.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in put2)) say(`DIRECTION.md: not filled ${m}`); return put2[k] })
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../DIRECTION.md', doc]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${words} words, ${Math.round(index.length / 1024)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
