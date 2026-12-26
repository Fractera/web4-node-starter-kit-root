// node public/refactoring-ui/sky/build.mjs [--check] [--page]: list.mjs + balloons.mjs + words.mjs + page.html + page.css + yes.js + score.json +
// first.md + direction.md + scales.md + measured.json → index.html, DIRECTION.md and SCALES.md. It never rewrites a source. It refuses: a balloon that breaks
// the rule of the page (balloons.mjs), a hue in the greys beyond their tint, colour on a thing that does not wait, a pair that is too weak, a spacing or a
// size that is not on its scale, a gradient, a shadow, a raw colour, an em dash, a state in a class, a name with two meanings, a heading of the landing
// that is not there word for word, a page that measure.mjs did not measure, whatever it found, and (--check) a stale file.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { CLEAR, COLOUR, EDGE, FADE, GREY, NEAR, PALE, PULL, RED, RISE, SCENES, SINK, SPACE, TYPE, WAIT, WINDOWS } from './list.mjs'
import { count, draw, house, problems, rise, scenes, size, small, tags } from './balloons.mjs'
import { ASK, WORDS } from './words.mjs'
import { hue, wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p))
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css'), js = read('yes.js').trim()
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()

// ---- colours: greys with one tint, and one colour with one job
const COLOURS = { ...Object.fromEntries(Object.entries(GREY).map(([k, v]) => [`g${k}`, v])), wait: WAIT[500], 'wait-deep': WAIT[700], 'wait-night': WAIT[300] }
for (const [k, v] of Object.entries(GREY)) if (hue(v) > 26 || hue(v) < 3) say(`the grey ${k} is ${hue(v) < 3 ? 'pure' : 'a colour'}: ${v}`)
if (!COLOUR && Object.values(COLOURS).some((v) => hue(v) > 26)) say('a colour in the page of greys')
const bare = css.replace(/\/\*[\s\S]*?\*\//g, '')
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(bare.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes|border-(?:left|right):|transition:\s*all|text-transform/.test(bare)) say('page.css: a gradient, a shadow, a blur, a side stripe, capitals or an animation')
const MAY = [':root', '.night', '#yes,#undo', '#yes:active', '#yes:hover']
for (const [, sel] of bare.matchAll(/([^{}]+)\{[^{}]*var\(--wait(?:-\w+)?\)[^{}]*\}/g)) if (!MAY.includes(sel.trim())) say(`page.css: the colour on a thing that does not wait: ${sel.trim()}`)
for (const [, sel] of bare.matchAll(/([^{}]+)\{[^{}]*var\(--held\)[^{}]*\}/g)) if (!['.held', '.held>.skin path', '.cord'].includes(sel.trim())) say(`page.css: the colour of a held balloon on ${sel.trim()}`)
const [G, W] = [GREY, WAIT]
export const PAIRS = [
  ['words on the ground', G[900], G[100], 4.5], ['second words on the ground', G[600], G[100], 4.5], ['words on the paler ground', G[900], G[50], 4.5], ['second words on the paler ground', G[600], G[50], 4.5],
  ...[200, 300, 400].map((k) => [`words on a balloon that has gone, ${k}`, G[900], G[k], 4.5]), ['words on a held balloon and on «Yes»', G[50], W[500], 4.5], ['«Yes» under a mouse', G[50], W[700], 4.5],
  ['words at night', G[50], G[900], 4.5], ['second words at night', G[300], G[900], 4.5], ...[600, 700].map((k) => [`words on a balloon of the night, ${k}`, G[50], G[k], 4.5]), ['words on a held balloon at night', G[900], W[300], 4.5],
  ['a call: its words', G[100], G[900], 4.5], ['a held balloon and its cord on the ground', W[500], G[100], 3], ['a held balloon and its cord on the paler ground', W[500], G[50], 3], ['a held balloon at night', W[300], G[900], 3],
  ['the outline of a balloon on the ground', G[500], G[100], 3], ['the outline on the paler ground', G[500], G[50], 3], ['the outline at night', G[500], G[900], 3],
]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${(Math.floor(wcag(a, b) * 100) / 100).toFixed(2)}, needs ${need}`)
const two = (r) => (Math.floor(r * 100) / 100).toFixed(2) // never rounded up to a pass

// ---- scales: every distance and every size is a step
const seenSpace = {}, seenType = {}
for (const [, prop, value] of bare.matchAll(/(?<![\w-])((?:margin|padding|gap|row-gap|column-gap)(?:-\w+)?):([^;}]+)/g)) {
  let rest = value.replace('!important', '')
  rest = rest.replace(/calc\((-?\d+)\*var\(--u\)\)/g, (m, n) => (SPACE.includes(Math.abs(n)) ? '' : m)).replace(/calc\(-1\*var\(--side\)\)|var\(--side\)|var\(--edge\)|\bauto\b/g, '')
  rest = rest.replace(/var\(--s(\d+)\)/g, (m, n) => { if (!SPACE.includes(+n)) return m; seenSpace[n] = (seenSpace[n] ?? 0) + 1; return '' }).replace(/-?(\d+)px/g, (m, n) => (SPACE.includes(+n) ? '' : m)).replace(/\b0\b/g, '')
  if (rest.trim()) say(`page.css: ${prop}:${value} is not on the scale`)
}
for (const [, v] of bare.matchAll(/font-size:([^;}]+)/g)) { const t = v.match(/^var\(--t(\d+)\)$/); if (t && TYPE.includes(+t[1])) seenType[t[1]] = (seenType[t[1]] ?? 0) + 1; else if (!/^(?:inherit|var\(--(?:body|h2)\)|1\.[34]em|(?:max\([\d.]+rem,)?calc\((?:\d+|var\(--F\))\*var\(--u\)\)\)?)$/.test(v)) say(`page.css: font-size:${v} is not on the scale`) }
TYPE.forEach((t, i) => { const r = t / TYPE[i - 1]; if (i && (r < 1.1 || r > 1.26)) say(`the step from ${TYPE[i - 1]} to ${t} is ${r.toFixed(2)}`) })
if (!SPACE.includes(+css.match(/--side:calc\((\d+)\*var\(--u\)\)/)[1]) || !css.includes(`--edge:${EDGE}px`)) say('a side margin is not on the scale')

// ---- what the page is doing is kept in attributes of the scene and never in a class; no name has two meanings
if (/classList|className|setAttribute\('class/.test(js)) say('yes.js: a state in a class')
const note = '<figcaption>“Which paint did we use in the hall?”</figcaption><p class="found">Warm white, matt.</p><p class="from"><time>12 May</time>, from your voice note</p>'
const mem = tags(note.replace('Which paint did we use in the hall?', 'What bread does Grandma like?').replace('Warm white, matt.', 'Rye, without caraway seeds.').replace('12 May', '12 December'))
const drawn = Object.keys(SCENES).map((id) => draw(id, WORDS, id === 'hero' ? ASK : '')).join('')
const classes = new Set([...`${src}${drawn}${mem.html}${house()}`.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' ')))
for (const state of new Set([...js.matchAll(/scene\.dataset\.(\w+)/g)].map((m) => m[1]))) {
  for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!sel.startsWith('#scene')) say(`page.css: the state ${state} is used outside the scene: ${sel}`)
  if (classes.has(state) || new RegExp(`[.#]${state}\\b`).test(css)) say(`the state ${state} is the name of something else too`)
}
for (const [, id] of src.matchAll(/\bid="([\w-]+)"/g)) if (classes.has(id) && id !== 'scene') say(`${id} is an id and a class`)

// ---- the skill's own run
const score = has('score.json') ? JSON.parse(read('score.json')) : null
const points = (r) => { const y = r.rows.filter((q) => q[1]).length; return { yes: y, score: Math.round((y / 8) * 10) } }
for (const k of ['grey', 'colour']) if (score?.[k] && score[k].rows.length !== 8) say(`${k}: not eight questions`)
const first = score?.grey ? points(score.grey) : null, last = score?.colour ? points(score.colour) : null
const run = `<div class="run"><figure${COLOUR ? '' : ' class="alone"'}>${small(PALE, GREY)}<figcaption>Our first screen as it was in greys.</figcaption></figure>${COLOUR ? `<figure>${small(RED, GREY)}<figcaption>And with its one colour.</figcaption></figure>` : ''}
    <div class="score"><h3>Greys first, colour last.</h3>${first ? `<p>The skill asks eight questions of a page. We counted the answers ourselves.</p><p class="big">In greys: ${first.yes} of 8.${last ? ` <br>Finished: ${last.yes} of 8.` : ''}</p>` : ''}<p>If a page needs its colour to be understood, it is not ready for it.</p></div>
    <ol class="seen" role="list"><li><b>Seen first</b> The balloon that is held.</li><li><b>Seen second</b> The headline.</li><li><b>Seen third</b> The dark button.</li></ol></div>`

// ---- the page
const smaller = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = has('fallback.json') ? JSON.parse(read('fallback.json')) : []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Arial: { text: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], big: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] }, Roboto: { text: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], big: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Red Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '300 650' : '651 900'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const tokens = Object.entries(COLOURS).map(([k, v]) => `--${k}:${v};`).join(''), scales = `${SPACE.map((n) => `--s${n}:${n}px;`).join('')}${TYPE.slice(0, -2).map((n) => `--t${n}:${n / 16}rem;`).join('')}`
const style = smaller(`${faces}\n${css.replace('/*colours*/', '§').replace('/*scales*/', '¶').replaceAll('/*pull*/', PULL).replaceAll('/*fade*/', FADE).replaceAll('/*rise*/', RISE).replaceAll('/*sink*/', SINK).replaceAll('/*whole*/', FADE + RISE)}`).replace('§', tokens).replace('¶', scales)
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (NAMES.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const known = new Set(Object.keys(scenes)), shown = new Set(['hero']), middle = (id) => ['d', 't', 'm'].map((v) => `--${v === 'd' ? '' : v}cx:${scenes[id].at[v].list.find((b) => b.state === 'held').cx}`).join(';')
const fill = { theme: GREY[100], hero: draw('hero', WORDS, ASK), house: house(), memory: mem.html, rise: rise(), run, mark: '<i aria-hidden="true"></i>' }
const put = (s) => s.replace('{{size memory}}', mem.size).replace(/\{\{(draw|size) (\w+)\}\}/g, (m, what, id) => { if (!known.has(id)) { say(`no scene ${id}`); return '' } if (what === 'size') return size(id) + (['hero', 'last'].includes(id) ? `;${middle(id)}` : ''); shown.add(id); return draw(id, WORDS) }).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const index = named(tables(put(src))).replace('/*css*/', () => style).replace('/*js*/', () => js)
for (const id of known) if (!shown.has(id)) say(`the scene ${id} is not on the page`)
if (index.includes('—')) say('an em dash')

// ---- the landing itself
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), heads = [...index.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="moments"', 'id="versus"'), /<li\b/g) !== 3) say('three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="DIRECTION.md"')) say('the scene or the link to DIRECTION.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the two documents
const words = plain(index.slice(index.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
let doc = '', table = ''
if (!only) {
  const got = has('measured.json') ? JSON.parse(read('measured.json')) : null
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else if (!has('direction.md') || !has('scales.md') || !first || (COLOUR && !last)) say('no direction.md, no scales.md or no score')
  else {
    got.problems.forEach(say)
    const rows = (r) => r.rows.map(([q, y, t]) => `| ${q} | ${y ? 'yes' : '**no**'} | ${t} |`).join('\n'), hold = scenes.hero.at.d.list.find((b) => b.state === 'held')
    const values = { ...got.fill, ...Object.fromEntries(Object.entries(count).map(([k, v]) => [`n_${k}`, v])), words, first: read('first.md').trim(), near: NEAR, clear: CLEAR, edge: EDGE, fade: FADE, rise: RISE, sink: SINK, whole: FADE + RISE, pull: PULL, windows: WINDOWS.map((w) => w[0]).join(', '), looksAt: WINDOWS.length,
      tall: Math.round((hold.h / 900) * 100), pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${two(wcag(a, b))} | ${need} |`).join('\n'),
      greyRows: rows(score.grey), greyYes: first.yes, greyScore: first.score, greyCommit: score.grey.commit, ...(last ? { redRows: rows(score.colour), redYes: last.yes, redScore: last.score } : {}),
      dayAtNight: two(wcag(WAIT[500], GREY[900])), greyWait: two(wcag(PALE[500], GREY[100])), greyDark: two(wcag(GREY[400], GREY[100])), greyOf: PALE[500],
      space: SPACE.map((n) => `| ${n} px | ${seenSpace[n] ?? 0} |`).join('\n'), type: TYPE.map((n, i) => `| ${n} px | ${i ? (n / TYPE[i - 1]).toFixed(2) : ''} | ${seenType[n] ?? 0} |`).join('\n'),
      greys: Object.entries(GREY).map(([k, v]) => `| ${k} | \`${v}\` | ${hue(v)} | ${two(wcag(v, GREY[100]))} | ${many(css, new RegExp(`var\\(--g${k}\\)`, 'g'))} |`).join('\n'), reds: Object.entries(RED).map(([k, v]) => `| ${k} | \`${v}\` | \`${PALE[k]}\` | ${two(wcag(v, GREY[100]))} | ${two(wcag(v, GREY[900]))} | ${{ 300: 'waits, at night', 500: 'waits, by day', 700: '«Yes» under a mouse' }[k] ?? 'not used'} |`).join('\n'),
      sizes: Object.entries(scenes).map(([id, s]) => `| ${id} | ${s.at.d.list.map((b) => `${b.w}${b.state === 'held' ? ' held' : ''}`).join(', ')} | ${s.at.m.list.map((b) => b.w).join(', ')} |`).join('\n') }
    const full = (t, name) => t.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in values)) say(`${name}: not filled ${m}`); return values[k] })
    doc = full(read('direction.md'), 'DIRECTION.md'); table = full(read('scales.md'), 'SCALES.md')
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../DIRECTION.md', doc], ['../SCALES.md', table]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${words} words, ${Math.round(index.length / 1024)} KB, key ${key}, ${COLOUR ? 'with its colour' : 'in greys'}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
