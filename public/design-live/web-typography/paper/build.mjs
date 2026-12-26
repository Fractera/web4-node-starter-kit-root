// node public/web-typography/paper/build.mjs [--check] [--page]: list.mjs + papers.mjs + words.mjs + hand.mjs + page.html + page.css + yes.js + count.js +
// score.json + direction.md + type.md + tests.json + measured.json → index.html, DIRECTION.md and TYPE.md. It never rewrites a source. It refuses: a paper that
// breaks the rule of the page (papers.mjs), coral on a thing that does not wait, a pair that is too weak, a size that is not on its scale, a gradient, a
// shadow, a raw colour, an em dash, a state in a class, a name with two meanings, a heading of the landing that is not there word for word, font files
// over 200 KB, a page that measure.mjs did not measure, whatever it found, and (--check) a stale file.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { BACK, C, H1, MEASURE, PEN, SCENES, TYPE, WINDOWS } from './list.mjs'
import { count, draw, house, line, notebook, problems, size } from './papers.mjs'
import { letterCount, symbols, written } from './hand.mjs'
import { THEN } from './words.mjs'
import { wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p)), json = (p) => (has(p) ? JSON.parse(read(p)) : null)
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css'), js = read('yes.js').trim().replace('/*then*/', THEN), counter = read('count.js').trim()
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()

// ---- colours
const bare = css.replace(/\/\*[\s\S]*?\*\//g, ''), rules = [...bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]])
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(bare.replace(/#[\w-]+(?=[^{};]*\{)/g, '').replace('stroke:#fff', ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes|border-(?:left|right):|transition:\s*all|text-transform/.test(bare)) say('page.css: a gradient, a shadow, a blur, a side stripe, capitals or an animation')
const MAY = ['section', '.turned,.paper,.huge,.book,.raw,.set', '.waits', '#yes,#undo', '#yes:active', '#yes:hover']
for (const [sel, body] of rules) if (/var\(--(?:wait|deep|glow|waits)\)/.test(body) && !MAY.includes(sel)) say(`page.css: coral on a thing that does not wait: ${sel}`)
export const PAIRS = [
  ['words on the ground', C.milk, C.ground, 4.5], ['second words on the ground', C.pale, C.ground, 4.5], ['words at night', C.milk, C.night, 4.5], ['second words at night', C.pale, C.night, 4.5],
  ...[['the first paper and the turned part', C.milk], ['the second paper', C.milk2], ['the third paper', C.milk3]].flatMap(([w, p]) => [[`print on ${w}`, C.print, p, 4.5], ...(p === C.milk3 ? [] : [[`second words on ${w}`, C.second, p, 4.5], [`the waiting line on ${w}`, C.wait, p, 3]])]),
  ['«Yes»: its word', C.white, C.wait, 4.5], ['«Yes» under a mouse', C.white, C.deep, 4.5], ['«Yes» against its paper', C.wait, C.milk, 3], ['the waiting line on the ground', C.glow, C.ground, 3], ['a call: its words', C.ground, C.milk, 4.5], ['the signed line on its paper', C.second, C.milk, 3], ['the signed line on the third paper', C.second, C.milk3, 3],
]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${(Math.floor(wcag(a, b) * 100) / 100).toFixed(2)}, needs ${need}`)
const two = (r) => (Math.floor(r * 100) / 100).toFixed(2) // never rounded up to a pass

// ---- sizes
TYPE.forEach((t, i) => { const r = t / TYPE[i - 1]; if (i && (r < 1.3 || r > 1.36)) say(`the step from ${TYPE[i - 1]} to ${t} is ${r.toFixed(2)}`) })
if (+css.match(/line-height:([\d.]+);font-variant-numeric/)[1] < 1.4) say('running text is set too tight')

// ---- what the page is doing is kept in attributes of the scene and never in a class; no name has two meanings
if (/classList|className|setAttribute\('class/.test(js + counter)) say('a script: a state in a class')
const drawn = Object.keys(SCENES).map(draw).join(''), classes = new Set([...`${src}${drawn}${notebook()}${house()}`.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' ')))
for (const state of new Set([...js.matchAll(/scene\.dataset\.(\w+)/g)].map((m) => m[1]))) {
  for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!sel.startsWith('#scene')) say(`page.css: the state ${state} is used outside the scene: ${sel}`)
  if (classes.has(state) || new RegExp(`[.#]${state}\\b`).test(css)) say(`the state ${state} is the name of something else too`)
}
for (const [, id] of `${src}${drawn}`.matchAll(/\bid="([\w-]+)"/g)) if (classes.has(id) && id !== 'scene') say(`${id} is an id and a class`)

// ---- the fonts
const FONTS = [['Chivo', 'headlines, buttons', 'chivo-latin-wght-normal.woff2'], ['STIX Two Text', 'everything that is read', 'stix-two-text-latin-wght-normal.woff2']].map(([n, job, f]) => ({ n, job, f, kb: statSync(at(`../../assets/fonts/${f}`)).size / 1024 })), kb = FONTS.reduce((a, f) => a + f.kb, 0)
if (kb > 200) say(`${kb.toFixed(0)} KB of fonts`)
const spare = json('fallback.json') ?? []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { 'Head Spare': ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], 'Head Spare Roboto': ['Roboto Bold', 'Roboto-Bold', 'Roboto'], 'Text Spare': ['Times New Roman', 'TimesNewRomanPSMT', 'Liberation Serif', 'LiberationSerif'], 'Text Spare Noto': ['Noto Serif', 'NotoSerif', 'Noto Serif Regular', 'NotoSerif-Regular'] }
const faces = spare.map((s) => `@font-face{font-family:"${s.name}";src:${LOCAL[s.name].map((q) => `local("${q}")`).join(',')};font-weight:100 900;${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')

// ---- the page
const score = json('score.json'), yeses = (r) => r?.rows.filter((q) => q[1]).length ?? 0
for (const k of ['first', 'last']) if (score?.[k] && score[k].rows.length !== 10) say(`${k}: not ten questions`)
const got = json('measured.json'), total = written('Yes').total
const smaller = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const tokens = `${Object.entries(C).map(([k, v]) => `--${k}:${v};`).join('')}${TYPE.map((n) => `--t${n}:${n / 16}rem;`).join('')}`
const style = smaller(`${faces}\n${css.replace('/*tokens*/', '§').replaceAll('/*measure*/', MEASURE).replace('/*h1d*/', H1.d).replace('/*h1t*/', H1.t).replace('/*h1m*/', H1.m).replace('/*h1s*/', H1.s).replaceAll('*/*back*/)', `*${BACK})`).replaceAll('/*total*/', total)}`).replace('§', tokens)
// pairs of the heaviest cut that the face itself does not kern
const kern = (html) => html.replace(/<h([123])\b([^>]*)>(?=(?:<[^>]+>)*([TY])[aeoruwy])/g, (m, l, more, first) => { if (/class=/.test(more)) say(`a heading with a class of its own: ${m}`); return `<h${l}${more} class="k${first.toLowerCase()}">` })
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/g
const named = (html) => { const b = html.indexOf('<main>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (/Fractera|Telegram|Claude/.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(NAMES, '<span translate="no">$&</span>')}`).replace(/(<h([123])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g, (m, o, l, t, c) => o + t.replace(/<\/span>([.,?!:]+)/g, '$1</span>') + c) }
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const SAMPLE = plain(src.match(/<p>(Life and work[^<]+)<\/p>/)[1]).replace(/'/g, '’')
const fill = { theme: C.ground, house: house(), notebook: notebook(), line: line(true), mark: '<i aria-hidden="true"></i>', sample: SAMPLE, rawCount: got?.fill?.rawCount ?? 0, setCount: got?.fill?.setCount ?? 0, firstYes: yeses(score?.first), lastYes: yeses(score?.last) }
const shown = new Set(), put = (s) => s.replace(/\{\{(draw|size) (\w+)\}\}/g, (m, what, id) => { if (!SCENES[id]) { say(`no scene ${id}`); return '' } if (what === 'size') return size(id); shown.add(id); return draw(id) }).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (k === 'symbols') return m; if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const index = named(kern(tables(put(src)))).replace('{{symbols}}', symbols).replace('/*css*/', () => style).replace('/*js*/', () => js).replace('/*count*/', () => counter)
for (const id of Object.keys(SCENES)) if (!shown.has(id)) say(`the scene ${id} is not on the page`)
if (index.includes('—')) say('an em dash')

// ---- the landing itself
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), heads = [...index.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2].replace(/<[^>]+>/g, ' '))]) // a space in the place of every tag: a word that is cut is not found
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="states"', 'id="versus"'), /<li\b/g) !== 3 || many(draw('jobs'), /<h3>/g) !== 6) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="DIRECTION.md"')) say('the scene or the link to DIRECTION.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.lastIndexOf('</h2>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/<b id="n-\w+">\d+<\/b>|<span>(?:First drawn|Finished)[^<]*<\/span>/g, '').replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the two documents
const text = plain(index.slice(index.indexOf('<main>')).replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const signs = new Set(plain(index.slice(index.indexOf('<main>')).replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g, ' '))).size
let doc = '', table = ''
if (!only) {
  const t = json('tests.json')
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else if (!has('direction.md') || !has('type.md') || !score?.last || !t) say('no direction.md, no type.md, no score.json or no tests.json')
  else {
    got.problems.forEach(say)
    const scored = (r) => r.rows.map(([q, y, w]) => `| ${q} | ${y ? 'yes' : '**no**'} | ${w} |`).join('\n'), name = (f) => f.split('-').map((w) => ({ stix: 'STIX' })[w] ?? w[0].toUpperCase() + w.slice(1)).join(' ')
    const tested = (job) => Object.entries(t[job]).map(([f, m]) => `| ${name(f)} | ${[m.xHeight, job === 'text' ? `${m.openE} / ${m.openC}` : null, m.thin, `${m.Il} / ${m.I1} / ${m.l1}`, m.O0, m.even, m.kern.join(' '), m.missing || 'all there', m.tabular ? 'yes' : 'no', m.weights, m.italic ? `${m.italic} KB` : 'none', `${m.kb} KB`, m.licence, m.failed.join('; ') || 'nothing'].filter((q) => q !== null).join(' | ')} |`).join('\n')
    const values = { ...got.fill, ...Object.fromEntries(Object.entries(count).map(([k, v]) => [`n_${k}`, v])), words: text, signs, letters: letterCount(), measure: MEASURE, windows: WINDOWS.map((w) => w[0]).join(', '), looksAt: WINDOWS.length, total, undo: Math.round(total * BACK), pen: PEN.map((s) => `${s.on} ${s.ms}`).join(', '),
      pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${two(wcag(a, b))} | ${need} |`).join('\n'), coralOnGround: two(wcag(C.wait, C.ground)),
      fonts: FONTS.map((f) => `| ${f.n} | ${f.job} | \`${f.f}\` | ${f.kb.toFixed(1)} KB |`).join('\n'), kb: kb.toFixed(1), textTests: tested('text'), headTests: tested('head'), sameText: `x-height ${t.same.text.xHeight}, Il1 ${t.same.text.Il} / ${t.same.text.I1} / ${t.same.text.l1}, unevenness ${t.same.text.even}`,
      spare: spare.map((s) => `| ${s.name.replace('Spare', 'spare')} (${s.device}) | ${s.stands} | ${s['size-adjust']} | ${s.sum} |`).join('\n'),
      firstRows: scored(score.first), lastRows: scored(score.last), firstYes: yeses(score.first), lastYes: yeses(score.last), firstCommit: score.first.commit, scale: TYPE.map((n, i) => `| ${n} px | ${i ? (n / TYPE[i - 1]).toFixed(2) : ''} |`).join('\n'), h1d: H1.d, h1t: H1.t, h1m: H1.m, h1s: H1.s }
    const full = (s, where) => s.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in values)) say(`${where}: not filled ${m}`); return values[k] })
    doc = full(read('direction.md'), 'DIRECTION.md'); table = full(read('type.md'), 'TYPE.md')
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../DIRECTION.md', doc], ['../TYPE.md', table]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${text} words, ${Math.round(index.length / 1024)} KB, fonts ${kb.toFixed(1)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
