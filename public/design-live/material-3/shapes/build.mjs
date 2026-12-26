// node public/material-3/shapes/build.mjs [--check] [--page]: list.mjs + draw.mjs + words.mjs + page.html + page.css + yes.js + seed.js + audit.json +
// direction.md + measured.json → index.html and DIRECTION.md. It never rewrites a source. It refuses: a shape that breaks the rule of the page (draw.mjs), the
// colour that waits on a thing that does not, a pair that is too weak for any of the seeds, a shadow, a gradient, a raw colour, a raw corner, a state in a
// class, a name with two meanings, a spelled number that nobody counted, a heading of the landing that is not there word for word, a page that measure.mjs did
// not measure, whatever it found, and (--check) a stale file. --page writes only index.html, before it is measured.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { BANDS, C, HERO, ROLES, SCENES, SEED, SEEDS, TIME, TONES, WINDOWS, tones } from './list.mjs'
import { count, draw, problems, size } from './draw.mjs'
import { ease, outline } from './shape.mjs'
import { ASK, THEN } from './words.mjs'
import { lch, palette, toneOf, wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p)), json = (p) => (has(p) ? JSON.parse(read(p)) : null)
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css')
const js = read('yes.js').trim().replace('/*outline*/', () => outline.toString()).replace('/*ease*/', () => ease.toString()).replace('/*time*/', JSON.stringify({ yes: TIME.yes, undo: TIME.undo })).replace('/*hero*/', JSON.stringify({ r: HERO.r, amp: HERO.amp, n: HERO.n })).replace('/*then*/', THEN)
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const two = (r) => (Math.floor(r * 100) / 100).toFixed(2) // never rounded up to a pass

// ---- colours: the tones, the roles, and both again for every seed the visitor may choose
const vars = (o) => Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(';'), roles = (o) => Object.entries(o).map(([k, v]) => `--md-sys-color-${k}:var(--${v})`).join(';')
const tokens = `:root{${vars(C)}}\n:root,#open{${roles(ROLES.day)}}\n.dark{${roles(ROLES.night)}}\n${SEEDS.slice(1).map(([id, , hex]) => `#open[data-seed=${id}]{${vars(tones(hex))}}`).join('\n')}`
const bare = css.replace(/\/\*[\s\S]*?\*\//g, ''), rules = [...bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]])
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(bare.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes|border-(?:left|right):|transition:\s*all|text-transform/.test(bare)) say('page.css: a gradient, a shadow, a blur, a side stripe, capitals or an animation')
if (/border-radius:(?!var\()/.test(bare)) say('page.css: a corner that is not one of the scale')
const MAY = /#yes|#edge|^#ask,#then$|#asks \.lab|^\.ready$/
for (const [sel, body] of rules) if (/var\(--(?:md-sys-color-(?:on-)?tertiary|t\d+)\)/.test(body) && !MAY.test(sel)) say(`page.css: the colour that waits on a thing that does not: ${sel}`)
const pairsOf = (c) => [
  ['words on the ground', c.p10, c.p88, 4.5], ['second words on the ground', c.p30, c.p88, 4.5], ['words on the lighter ground', c.p10, c.p95, 4.5], ['second words on the lighter ground', c.p30, c.p95, 4.5], ['words on a hill', c.p10, c.p84, 4.5], ['second words on a hill', c.p30, c.p84, 4.5],
  ['words at night', c.p95, c.p6, 4.5], ['second words at night', c.p80, c.p6, 4.5], ['words on what is settled', c.p98, c.p48, 4.5], ['words on what waits', c.t98, c.t46, 4.5], ['words on it under the mouse', c.t98, c.t40, 4.5], ['words on what waits at night', c.t20, c.t76, 4.5],
  ['«Yes»', c.t46, c.t98, 4.5], ['«Yes» under a mouse', c.t20, c.t98, 4.5], ['«Yes» under a finger', c.t20, c.t76, 4.5], ['a button to install', c.p88, c.p10, 4.5], ['the same under a mouse', c.p88, c.p30, 4.5],
  ['what waits, on the ground', c.t46, c.p88, 3], ['what waits, on the lighter ground', c.t46, c.p95, 3], ['what waits, on a hill', c.t46, c.p84, 3], ['what waits, at night', c.t76, c.p6, 3], ['what is settled, on the ground', c.p48, c.p88, 3], ['what is settled, on the lighter ground', c.p48, c.p95, 3], ['what is settled, on a hill', c.p48, c.p84, 3], ['what settles at night', c.p60, c.p6, 3],
]
export const PAIRS = pairsOf(C)
for (const [, name, seed] of SEEDS) for (const [what, a, b, need] of pairsOf(tones(seed))) if (wcag(a, b) < need) say(`${name}, ${what}: ${two(wcag(a, b))}, needs ${need}`)
for (const [k, hex] of Object.entries(C)) if (Math.abs(toneOf(hex) - +k.slice(1)) > 0.5) say(`${k} is ${hex}, tone ${toneOf(hex).toFixed(1)}`)
const all = Object.fromEntries(SEEDS.map(([id, , hex]) => [id, tones(hex)])), WORK = { ...Object.fromEntries(BANDS), p80: 'a room in the house', p60: 'what settles at night', p40: 'one of the six jobs', p20: 'one of the six jobs', t40: 'what waits, under a mouse', t20: 'words on it at night' }
const bands = ['p', 't'].flatMap((k) => TONES[k].toReversed().map((n) => `${k}${n}`)).map((k) => { const T = +k.slice(1); if (!WORK[k]) say(`${k} has no work`); return `<li style="--f:var(--${k});--on:var(--${k[0] === 't' ? (T > 60 ? 't20' : 't98') : T > 59 ? (T === 60 ? 'p6' : 'p10') : 'p98'})"><b>${T}</b> <span>${WORK[k]}</span> <span class="hex">${SEEDS.map(([id]) => `<span data-of="${id}">${all[id][k]}</span>`).join('')}</span></li>` }).join('')
const seeds = SEEDS.map(([id, name, hex], i) => `<button type="button" value="${id}" aria-pressed="${!i}"><i style="--dot:${hex}" aria-hidden="true"></i>${name}</button>`).join('')

// ---- what the page is doing is kept in attributes of the scene and never in a class; no name has two meanings
if (/classList|className|setAttribute\('class/.test(js + read('seed.js'))) say('yes.js: a state in a class')
const drawn = Object.keys(SCENES).map(draw).join(''), classes = new Set([...`${src}${drawn}`.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' '))), ids = [...`${src}`.matchAll(/\bid="([\w-]+)"/g)].map((m) => m[1])
for (const state of new Set([...js.matchAll(/scene\.dataset\.(\w+)/g)].map((m) => m[1]).concat('seed'))) {
  for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!/^(#scene|#open)/.test(sel)) say(`page.css: the state ${state} is used outside its place: ${sel}`)
  if (classes.has(state) || ids.includes(state)) say(`the state ${state} is the name of something else too`)
}
for (const id of ids) if ((classes.has(id) && id !== 'scene') || ids.filter((q) => q === id).length > 1) say(`${id} is a name with two meanings`)

// ---- the font
const FONT = 'parkinsans-latin-wght-normal.woff2', kb = statSync(at(`../../assets/fonts/${FONT}`)).size / 1024, spare = json('fallback.json') ?? []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { 'Head Spare': ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], 'Head Spare Roboto': ['Roboto Bold', 'Roboto-Bold', 'Roboto'], 'Text Spare': ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], 'Text Spare Roboto': ['Roboto', 'Roboto-Regular', 'Roboto Regular'] }
const faces = spare.map((s) => `@font-face{font-family:"${s.name}";src:${LOCAL[s.name].map((q) => `local("${q}")`).join(',')};font-weight:100 900;${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')

// ---- the numbers
const audit = json('audit.json'), sum = (r) => r?.rows.reduce((n, q) => n + q[1], 0) ?? 0, PARTS = ['Color tokens', 'Typography', 'Shape', 'Elevation', 'Components', 'Layout', 'Navigation', 'Motion', 'Accessibility', 'Theming']
for (const k of ['first', 'last']) if (audit?.[k] && `${audit[k].rows.map((q) => q[0])}` !== `${PARTS}`) say(`${k}: not the ten parts of the audit`)
const SPELL = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const tally = (id, what) => (what === 'all' ? SCENES[id].list.length : SCENES[id].list.filter((q) => q.state === what).length)
const FREE = [/one link/g, /one tap away/g, /one flow/g, /lunch for eight/gi, /which one do you like/gi, /one with 8 gb/gi, /if you rent one/g, /a wavy one waits/gi, /from one seed/g, /audit of ten parts/g, /one of the six jobs/g]

// ---- the page
const got = json('measured.json')
const smaller = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const style = smaller(`${faces}\n${css.replace('/*tokens*/', () => tokens)}`)
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus|Google)\b/g
const named = (html) => { const b = html.indexOf('<main>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (/Fractera|Telegram|Claude/.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(NAMES, '<span translate="no">$&</span>')}`).replace(/(<h([123])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g, (m, o, l, t, c) => o + t.replace(/<\/span>([.,?!:]+)/g, '$1</span>') + c) }
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const B = HERO.box, fill = { theme: C.p88, ask: ASK, mark: '<i aria-hidden="true"></i>', heroBox: `${-B} ${-B} ${2 * B} ${2 * B}`, heroPath: outline([[0, 0]], HERO.r, HERO.amp, HERO.n, 1, 4), seeds, bands, firstScore: sum(audit?.first), lastScore: sum(audit?.last) }
const shown = new Set(), counted = []
const put = (s) => s.replace(/\{\{(draw|size) (\w+)\}\}/g, (m, what, id) => { if (!SCENES[id]) { say(`no scene ${id}`); return '' } if (what === 'size') return size(id); shown.add(id); return draw(id) })
  .replace(/\{\{([wW])ord (\w+)\.(\w+)\}\}/g, (m, w, id, what) => { const t = SPELL[tally(id, what)]; counted.push(t); return w === 'W' ? t[0].toUpperCase() + t.slice(1) : t })
  .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const index = named(tables(put(src))).replace('/*css*/', () => style).replace('/*js*/', () => js).replace('/*seedjs*/', () => read('seed.js').trim())
for (const id of Object.keys(SCENES)) if (!shown.has(id)) say(`the scene ${id} is not on the page`)
if (index.includes('—')) say('an em dash')
const spoken = plain(index.slice(index.indexOf('<main>')).replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <'))
{ let left = spoken; for (const re of FREE) left = left.replace(re, ''); const loose = left.match(/\b(?:one|two|three|four|five|six|seven|eight|nine|ten)\b/gi) ?? []; for (const w of counted) { const i = loose.findIndex((q) => q.toLowerCase() === w); if (i >= 0) loose.splice(i, 1) } if (loose.length) say(`spelled numbers that nobody counted: ${loose.join(', ')}`) }

// ---- the landing itself
const heads = [...index.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2].replace(/<[^>]+>/g, ' '))]) // a space in the place of every tag: a word that is cut is not found
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.', 'Reminds you at the right time and place', 'Builds sites and shops on your domain', 'Writes posts, tracks competitors, crunches data', 'Runs your projects and to-dos', 'Turns books into courses', 'Shops for you, and you press the pay button', 'Install.', 'Connect your AI.', 'Chat in Telegram.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6) say('six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="DIRECTION.md"')) say('the scene or the link to DIRECTION.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.lastIndexOf('</h2>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/<span>(?:First drawn|Finished)[^<]*<\/span>/g, '').replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the document
const words = spoken.split(/\s+/).filter((q) => /\w/.test(q)).length
let doc = ''
if (!only) {
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else if (!has('direction.md') || !audit?.last) say('no direction.md or no audit.json')
  else {
    got.problems.forEach(say)
    const scored = (r) => r.rows.map(([q, n, w]) => `| ${q} | ${n} | ${n > 6 ? 'pass' : n > 3 ? 'warn' : 'fail'} | ${w} |`).join('\n'), o = lch(SEED), accent = palette(SEED)
    const values = { ...got.fill, ...Object.fromEntries(Object.entries(count).map(([k, v]) => [`n_${k}`, v])), wordCount: words, windows: WINDOWS.map((w) => w[0]).filter((w, i, a) => a.indexOf(w) === i).join(', '), looksAt: WINDOWS.length, yesMs: TIME.yes, undoMs: TIME.undo, kb: kb.toFixed(1), font: FONT, seed: SEED, seedHue: o.H.toFixed(1), seedStrength: o.C.toFixed(3), seedTone: accent.tone.toFixed(1), accentHue: ((o.H + 60) % 360).toFixed(1),
      tones: ['p', 't'].flatMap((k) => TONES[k].map((n) => `| ${k === 'p' ? 'seed' : 'accent'} | ${n} | \`${C[k + n]}\` | ${toneOf(C[k + n]).toFixed(1)} | ${WORK[k + n]} |`)).join('\n'),
      roles: Object.keys(ROLES.day).map((k) => `| \`${k}\` | ${ROLES.day[k]} \`${C[ROLES.day[k]]}\` | ${ROLES.night[k]} \`${C[ROLES.night[k]]}\` |`).join('\n'),
      pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${SEEDS.map(([, , s]) => two(wcag(...pairsOf(tones(s)).find((q) => q[0] === w).slice(1, 3)))).join(' | ')} | ${need} |`).join('\n'),
      spare: spare.map((s) => `| ${s.name} | ${s.device} | ${s['size-adjust']} |`).join('\n'), firstRows: scored(audit.first), lastRows: scored(audit.last), firstScore: sum(audit.first), lastScore: sum(audit.last), firstCommit: audit.first.commit }
    doc = read('direction.md').replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in values)) say(`DIRECTION.md: not filled ${m}`); return values[k] })
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../DIRECTION.md', doc]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${words} words, ${Math.round(index.length / 1024)} KB, font ${kb.toFixed(1)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
