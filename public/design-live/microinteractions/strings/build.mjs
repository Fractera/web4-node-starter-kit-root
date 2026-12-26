// node public/microinteractions/strings/build.mjs [--check] [--page]: list.mjs + shape.mjs + strings.mjs + words.mjs + page.html + page.css + yes.js +
// score.json + direction.md + states.md + measured.json → index.html, DIRECTION.md and STATES.md. It never rewrites a source. It refuses: a string that breaks
// the rule of the page (strings.mjs), yellow-green on a thing that does not wait, a pair that is too weak, a gradient, a shadow, a raw colour, an em dash, a
// state in a class, a name with two meanings, a spelled number that nobody counted, a heading of the landing that is not there word for word, a page that
// measure.mjs did not measure, whatever it found, and (--check) a stale file. --page writes only index.html, before it is measured.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { BACK, C, SCENES, TIME, TOTAL, WINDOWS } from './list.mjs'
import { count, draw, problems, size } from './strings.mjs'
import { bend, swing } from './shape.mjs'
import { ASK, LABELS, THEN } from './words.mjs'
import { wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p)), json = (p) => (has(p) ? JSON.parse(read(p)) : null)
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css')
const js = read('yes.js').trim().replace('/*bend*/', () => bend.toString()).replace('/*swing*/', () => swing.toString()).replace('/*time*/', JSON.stringify(TIME)).replace('/*then*/', THEN)
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const two = (r) => (Math.floor(r * 100) / 100).toFixed(2) // never rounded up to a pass

// ---- colours
const bare = css.replace(/\/\*[\s\S]*?\*\//g, ''), rules = [...bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]])
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(bare.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes|border-(?:left|right):|transition:\s*all|text-transform/.test(bare)) say('page.css: a gradient, a shadow, a blur, a side stripe, capitals or an animation')
const MAY = ['.strings .is-held,.strings .peg', '#yes,#undo', '#yes:not([aria-disabled]):active', '#scene:has(#yes:not([aria-disabled]):active) .peg']
for (const [sel, body] of rules) if (/var\(--(?:waits|press)\)/.test(body) && !MAY.includes(sel)) say(`page.css: yellow-green on a thing that does not wait: ${sel}`)
export const PAIRS = [
  ['words on the ground', C.words, C.ground, 4.5], ['second words on the ground', C.second, C.ground, 4.5], ['words at night', C.words, C.night, 4.5], ['second words at night', C.second, C.night, 4.5],
  ['words on the pale part, and in the large knot', C.ground, C.words, 4.5], ['second words on the pale part', C.soft, C.words, 4.5], ['lines of the table on the pale part (decoration)', C.quiet, C.words, 1],
  ['«Yes»: its word', C.dark, C.waits, 4.5], ['«Yes» under a finger', C.dark, C.press, 4.5], ['a button to install under a mouse', C.ground, C.second, 4.5],
  ['a string that waits', C.waits, C.ground, 3], ['a string that waits, at night', C.waits, C.night, 3], ['the peg under a finger', C.press, C.ground, 3], ['the hole of a peg', C.dark, C.waits, 3],
  ['a quiet string', C.quiet, C.ground, 3], ['a quiet string at night', C.quiet, C.night, 3], ['a wall, a thin string', C.words, C.ground, 3],
]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${two(wcag(a, b))}, needs ${need}`)

// ---- what the page is doing is kept in attributes of the scene and never in a class; no name has two meanings
if (/classList|className|setAttribute\('class/.test(js)) say('yes.js: a state in a class')
const drawn = Object.keys(SCENES).map(draw).join(''), classes = new Set([...`${src}${drawn}`.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' '))), ids = [...`${src}${drawn}`.matchAll(/\bid="([\w-]+)"/g)].map((m) => m[1])
for (const state of new Set([...js.matchAll(/scene\.dataset\.(\w+)/g)].map((m) => m[1]))) {
  for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!/^(#scene|\[data-move=rise\])/.test(sel)) say(`page.css: the state ${state} is used outside the scene: ${sel}`)
  if (classes.has(state) || ids.includes(state)) say(`the state ${state} is the name of something else too`)
}
for (const id of ids) if ((classes.has(id) && id !== 'scene') || ids.filter((q) => q === id).length > 1) say(`${id} is a name with two meanings`)

// ---- the font
const FONT = 'special-gothic-latin-wdth-normal.woff2', kb = statSync(at(`../../assets/fonts/${FONT}`)).size / 1024, spare = json('fallback.json') ?? []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { 'Head Spare': ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], 'Head Spare Roboto': ['Roboto Bold', 'Roboto-Bold', 'Roboto'], 'Text Spare': ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], 'Text Spare Roboto': ['Roboto', 'Roboto-Regular', 'Roboto Regular'] }
const faces = spare.map((s) => `@font-face{font-family:"${s.name}";src:${LOCAL[s.name].map((q) => `local("${q}")`).join(',')};font-weight:100 900;${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')

// ---- the numbers: every spelled number of the page is counted, or it is hers, or it is part of an invented example
const score = json('score.json'), points = (r) => (r ? Math.round((r.rows.filter((q) => q[1]).length / 8) * 10) : 0)
for (const k of ['first', 'last']) if (score?.[k] && score[k].rows.length !== 8) say(`${k}: not eight questions`)
const SPELL = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const tally = (id, what) => (id === 'score' ? 8 : what === 'moments' ? SCENES[id].moments.length : what === 'all' ? SCENES[id].list.length : SCENES[id].list.filter((q) => q.state === what).length)
const FREE = [/one link/g, /one tap away/g, /one flow/g, /one string/gi, /one thin string through one narrow opening/g, /tickets for two, friday at eight/gi, /which one do you see first/gi, /one with 8 gb/gi, /if you rent one/g, /worked on one thing/g, /one press of/gi, /take row nine/gi]

// ---- the page
const got = json('measured.json'), film = got?.film ?? { answers: 0, moments: SCENES.press.moments }
const smaller = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const style = smaller(`${faces}\n${css.replace('/*tokens*/', '§').replaceAll('/*fade*/', TIME.fade)}`).replace('§', Object.entries(C).map(([k, v]) => `--${k}:${v};`).join(''))
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/g
const named = (html) => { const b = html.indexOf('<main>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (/Fractera|Telegram|Claude/.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(NAMES, '<span translate="no">$&</span>')}`).replace(/(<h([123])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g, (m, o, l, t, c) => o + t.replace(/<\/span>([.,?!:]+)/g, '$1</span>') + c) }
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const fill = { theme: C.ground, ask: ASK, mark: '<i aria-hidden="true"></i>', firstScore: points(score?.first), lastScore: points(score?.last), answers: film.answers, ...Object.fromEntries(film.moments.map((ms, i) => [`at${i}`, ms])) }
const shown = new Set(), counted = []
const put = (s) => s.replace(/\{\{(draw|size) (\w+)\}\}/g, (m, what, id) => { if (!SCENES[id]) { say(`no scene ${id}`); return '' } if (what === 'size') return size(id); shown.add(id); return draw(id) })
  .replace(/\{\{([wW])ord (\w+)\.(\w+)\}\}/g, (m, w, id, what) => { const t = SPELL[tally(id, what)]; counted.push(t); return w === 'W' ? t[0].toUpperCase() + t.slice(1) : t })
  .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const index = named(tables(put(src))).replace('/*css*/', () => style).replace('/*js*/', () => js)
for (const id of Object.keys(SCENES)) if (!shown.has(id)) say(`the scene ${id} is not on the page`)
if (index.includes('—')) say('an em dash')
const spoken = plain(index.slice(index.indexOf('<main>')).replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <'))
{ let left = spoken; for (const re of FREE) left = left.replace(re, ''); const loose = left.match(/\b(?:one|two|three|four|five|six|seven|eight|nine|ten)\b/gi) ?? []; for (const w of counted) { const i = loose.findIndex((q) => q.toLowerCase() === w); if (i >= 0) loose.splice(i, 1) } if (loose.length) say(`spelled numbers that nobody counted: ${loose.join(', ')}`) }

// ---- the landing itself
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), heads = [...index.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2].replace(/<[^>]+>/g, ' '))]) // a space in the place of every tag: a word that is cut is not found
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.', 'Reminds you at the right time and place', 'Builds sites and shops on your domain', 'Writes posts, tracks competitors, crunches data', 'Runs your projects and to-dos', 'Turns books into courses', 'Shops for you, and you press the pay button']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="states"', 'id="versus"'), /<li\b/g) !== 3) say('three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="DIRECTION.md"')) say('the scene or the link to DIRECTION.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.lastIndexOf('</h2>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/<b class="ms"[^>]*>\d+<\/b>|<span>(?:First drawn|Finished)[^<]*<\/span>/g, '').replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the two documents
const words = spoken.split(/\s+/).filter((q) => /\w/.test(q)).length
let doc = '', table = ''
if (!only) {
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else if (!has('direction.md') || !has('states.md') || !score?.last) say('no direction.md, no states.md or no score.json')
  else {
    got.problems.forEach(say)
    const scored = (r) => r.rows.map(([q, y, w]) => `| ${q} | ${y ? 'yes' : '**no**'} | ${w} |`).join('\n')
    const values = { ...got.fill, ...Object.fromEntries(Object.entries(count).map(([k, v]) => [`n_${k}`, v])), wordCount: words, windows: WINDOWS.map((w) => w[0]).join(', '), looksAt: WINDOWS.length, total: TOTAL, undo: BACK, fade: TIME.fade, half: TIME.half, share: Math.round(TIME.share * 100), clear: TIME.clear, pullMs: TIME.pull,
      pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${two(wcag(a, b))} | ${need > 1 ? need : 'none'} |`).join('\n'), kb: kb.toFixed(1), font: FONT,
      spare: spare.map((s) => `| ${s.name} | ${s.device} | ${s['size-adjust']} |`).join('\n'),
      firstRows: scored(score.first), lastRows: scored(score.last), firstYes: score.first.rows.filter((q) => q[1]).length, lastYes: score.last.rows.filter((q) => q[1]).length, firstScore: points(score.first), lastScore: points(score.last), firstCommit: score.first.commit }
    const full = (s, where) => s.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in values)) say(`${where}: not filled ${m}`); return values[k] })
    doc = full(read('direction.md'), 'DIRECTION.md'); table = full(read('states.md'), 'STATES.md')
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../DIRECTION.md', doc], ['../STATES.md', table]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${words} words, ${Math.round(index.length / 1024)} KB, font ${kb.toFixed(1)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
