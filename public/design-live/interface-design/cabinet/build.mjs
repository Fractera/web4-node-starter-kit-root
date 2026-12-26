// node public/interface-design/cabinet/build.mjs [--check] [--page]: list.mjs + drawers.mjs + words.mjs + page.html + page.css + yes.js + first.md + direction.md
// + system.md + measured.json → index.html, DIRECTION.md and SYSTEM.md. It makes the page out of its sources and never rewrites a source. It refuses: a
// cabinet that could not be built so (drawers.mjs), orange on a thing that does not wait, a pair of colours that is too weak, a gradient, a shadow, a raw
// colour, an em dash, a state in a class, a name with two meanings, a heading of the landing that is not there word for word, a page that measure.mjs
// did not measure, whatever it found, and (--check) a stale file.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { APART, CARCASE, FADE, FRONTS, GIVE, HOLD, HOME, INSIDE, LABEL, LINE, NEAR, NIGHT, NOTES, OUT, SEAM, WAITING, WINDOWS, WORN } from './list.mjs'
import { cabinets, cards, count, draw, house, problems, scene, size } from './drawers.mjs'
import { FOUND, SLOTS } from './words.mjs'
import { wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p))
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css'), js = read('yes.js').trim(), md = has('direction.md') ? read('direction.md') : '', sys = has('system.md') ? read('system.md') : ''
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()

const OAK = { a: 'oak', b: 'oak-shade', c: 'oak-rubbed', d: 'oak-stain' }
// ---- colours: one hue, one accent, and orange waits and does nothing else
const COLOURS = { carcase: CARCASE, inside: INSIDE, label: LABEL, worn: WORN, seam: SEAM, ...Object.fromEntries(Object.entries(FRONTS).map(([k, v]) => [OAK[k], v])), waiting: WAITING }
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(css.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes|border-(?:left|right):|transition:\s*all|border-radius|scale\(/.test(css)) say('page.css: a gradient, a shadow, a blur, a side stripe, a round corner, a change of size or an animation')
const MAY = ['.dr.waits']
for (const [, sel] of css.matchAll(/([^{}]+)\{[^{}]*var\(--waiting\)[^{}]*\}/g)) if (!MAY.includes(sel.replace(/\/\*[\s\S]*?\*\//g, '').trim())) say(`page.css: orange on a thing that does not wait: ${sel.trim()}`)
export const PAIRS = [['words on the ground', LABEL, CARCASE, 4.5], ['quiet words on the ground', WORN, CARCASE, 4.5], ['words at night', LABEL, INSIDE, 4.5], ['quiet words at night', WORN, INSIDE, 4.5], ['words on straw', CARCASE, LABEL, 4.5], ['words on the drawer that waits', CARCASE, WAITING, 4.5], ...Object.entries(FRONTS).flatMap(([k, v]) => [[`words on ${OAK[k]}`, LABEL, v, 4.5], [`quiet words on ${OAK[k]}`, WORN, v, 4.5]]), ['the drawer that waits on the ground', WAITING, CARCASE, 3], ['the drawer that waits at night', WAITING, INSIDE, 3], ['a seam on the ground', SEAM, CARCASE, 3], ['the outline of the last button on its drawer', CARCASE, WAITING, 3]]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${wcag(a, b).toFixed(2)}, needs ${need}`)
export const WHISPER = Object.entries(FRONTS).map(([k, v]) => [k, v, wcag(v, CARCASE)])
for (const [k, , r] of WHISPER) if (r > 1.6 || r < 1.05) say(`${OAK[k]} is no whisper: ${r.toFixed(2)}`)

// What the page is doing is kept in attributes of the scene and never in a class; no name has two meanings.
if (/classList|className|setAttribute\('class/.test(js)) say('yes.js: a state in a class')
const classes = new Set([...`${src}${draw('jobs', SLOTS)}${draw('step1', SLOTS)}${cards()}${house()}`.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' ')))
for (const state of new Set([...js.matchAll(/scene\.dataset\.(\w+)/g)].map((m) => m[1]))) {
  for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!sel.startsWith('#scene')) say(`page.css: the state ${state} is used outside the scene: ${sel}`)
  if (classes.has(state) || new RegExp(`[.#]${state}\\b`).test(css)) say(`the state ${state} is the name of something else too`)
}
for (const [, id] of src.matchAll(/\bid="([\w-]+)"/g)) if (classes.has(id) && id !== 'scene') say(`${id} is an id and a class`)

// ---- the page
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = has('fallback.json') ? JSON.parse(read('fallback.json')) : []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Arial: { text: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], big: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] }, Roboto: { text: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], big: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Work Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 900'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const style = small(`${faces}\n${css.replace('/*colours*/', '§').replaceAll('/*home*/', HOME).replaceAll('/*out*/', OUT).replaceAll('/*fade*/', FADE).replaceAll('/*give*/', GIVE).replaceAll('/*line*/', LINE)}`).replace('§', Object.entries(COLOURS).map(([k, v]) => `--${k}:${v};`).join(''))
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (NAMES.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const found = FOUND.length ? `<div class="found"><p class="big">What the review of our first drawing found.</p><ul role="list">${FOUND.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ul></div>` : ''
const place = scene(), known = new Set(Object.keys(cabinets)), shown = new Set(['hero'])
const hero = '<p id="ask"><span>We open on Saturday at nine.</span> <b>Post it?</b></p><button type="button" id="yes" aria-describedby="ask">Yes</button>'
const fill = { theme: CARCASE, notes: NOTES, found, mark: '<i aria-hidden="true"></i>', where: Object.entries(place).map(([k, v]) => `--${k}:${v}`).join(';'), hero: draw('hero', SLOTS, hero), squint: draw('hero', SLOTS), cards: cards(), house: house() }
const put = (s) => s.replace(/\{\{(draw|size) (\w+)\}\}/g, (m, what, id) => { if (!known.has(id)) { say(`no cabinet ${id}`); return '' } if (what === 'size') return size(id); shown.add(id); return draw(id, SLOTS) }).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const index = named(tables(put(src))).replace('/*css*/', () => style).replace('/*js*/', () => js)
for (const id of known) if (!shown.has(id)) say(`the cabinet ${id} is not on the page`)
if (index.includes('—')) say('an em dash')

// ---- the landing itself
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), heads = [...index.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="moments"', 'id="versus"'), /<li\b/g) !== 3) say('three steps, six rows, seven questions: one is missing')
for (const v of ['d', 'm']) if (cabinets.jobs[v].list.map((q) => q.state).join() !== 'shut,shut,shut,shut,waits,waits') say('four jobs are shut, posting and paying wait')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="DIRECTION.md"')) say('the scene or the link to DIRECTION.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the report
const words = plain(index.slice(index.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
let doc = md, system = sys
if (!only) {
  const got = has('measured.json') ? JSON.parse(read('measured.json')) : null
  if (!md || !sys) say('no direction.md or no system.md')
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else {
    got.problems.forEach(say)
    const row = (k) => cabinets[k].d.list.map((q) => q.h).join(', '), flat = (o, p = '') => Object.fromEntries(Object.entries(o).flatMap(([k, v]) => (Array.isArray(v) ? v.map((x, i) => [`${p}${k}${i}`, x]) : [[p + k, v]]))), values = { ...got.fill, ...flat(got.fill.system), ...flat(got.fill.phone, 'm_'), ...count, words, first: read('first.md').trim(), near: NEAR, hold: HOLD, apart: APART * 100, home: HOME, out: OUT, fade: FADE, whole: FADE + HOME, line: LINE, give: GIVE, notes: NOTES, heights: row('hero'), jobs: row('jobs'), night: NIGHT.map(([t, m]) => `${t} (${m})`).join(', '), windows: WINDOWS.map((w) => w[0]).join(', '), pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${wcag(a, b).toFixed(2)} | ${need} |`).join('\n'), tokens: Object.entries(COLOURS).map(([k, v]) => `--${k}: ${v}`).join('\n'), whisper: WHISPER.map(([k, v, r]) => `${OAK[k]} \`${v}\` ${r.toFixed(2)}`).join(', ') }
    const full = (t, name) => t.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in values)) say(`${name}: not filled ${m}`); return values[k] })
    doc = full(md, 'DIRECTION.md'); system = full(sys, 'SYSTEM.md')
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../DIRECTION.md', doc], ['../SYSTEM.md', system]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${words} words, ${Math.round(index.length / 1024)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
