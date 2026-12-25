// node public/antislop/boards/build.mjs [--check] [--page]: list.mjs + boards.mjs + page.html + page.css + yes.js + gate.md + measured.json
// → index.html and GATE.md. It makes the page out of its sources and never rewrites a source. It refuses: a wrong board (boards.mjs), vermilion
// that does not wait, a pair of colours that is too weak, a gradient, a shadow, a raw colour, an em dash, a heading of the landing that is not
// there word for word, a page that measure.mjs did not measure, whatever it found, and (--check) a stale file. --page writes the page alone.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { BOARD, BOARDS, DIALS, EDGE, GROUND, INK, MILK, NEAR, WAITS, WALL, WINDOWS } from './list.mjs'
import { boards, button, count, defs, OUTLINES, place, problems, wordsOf } from './boards.mjs'
import { NOTES, OPENED, THROWN } from './words.mjs'
import { wcag } from './colour.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p))
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css'), js = read('yes.js').trim(), md = has('gate.md') ? read('gate.md') : ''
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()

// ---- colours: four, milk, and the deep olive of an edge; vermilion waits and does nothing else
const COLOURS = { pistachio: GROUND, ink: INK, board: BOARD, wall: WALL, milk: MILK, waits: WAITS }
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(css.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes/.test(css)) say('page.css: a gradient, a shadow, a blur or an animation')
const MAY = ['.piece.up', '.yes use']
for (const [, sel] of css.matchAll(/([^{}]+)\{[^{}]*var\(--waits\)[^{}]*\}/g)) if (!MAY.includes(sel.replace(/\/\*[\s\S]*?\*\//g, '').trim())) say(`page.css: vermilion on a thing that does not wait: ${sel.trim()}`)
for (const sel of MAY) if (!css.includes(`${sel}{fill:var(--waits)`)) say(`page.css: ${sel} waits and is not vermilion`)
export const PAIRS = [['words on the ground', INK, GROUND, 4.5], ['words on a board', INK, BOARD, 4.5], ['words on a seated piece', INK, MILK, 4.5], ['words on a piece that waits', MILK, WAITS, 4.5], ['words on a call', GROUND, INK, 4.5], ['words at night', MILK, INK, 4.5], ['a hole on its board', INK, BOARD, 3], ['a seated piece on its board', MILK, BOARD, 3], ['the cut line round a lifted piece, on the board', INK, BOARD, 3], ['the cut line round a lifted piece, on the piece', INK, WAITS, 3], ['a lifted piece on the ground', WAITS, GROUND, 3], ['a lifted piece at night, and over its hole', WAITS, INK, 3], ['a board at night', BOARD, INK, 3], ['a thrown out piece on the ground', INK, GROUND, 3]]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${wcag(a, b).toFixed(2)}, needs ${need}`)

// What the page is doing is kept in attributes of the scene and never in a class: a class once meant two things, and the board jumped.
if (/classList|className|setAttribute\('class/.test(js)) say('yes.js: a state in a class')
for (const [, state] of js.matchAll(/scene\.dataset\.(\w+)/g)) for (const [sel] of css.matchAll(new RegExp(`[^{},\\s]*\\[data-${state}[\\]=][^{},\\s]*`, 'g'))) if (!sel.startsWith('#scene')) say(`page.css: the state ${state} is used outside the scene: ${sel}`)

// ---- the drawings
const shown = new Set(), get = (id) => { const b = boards[id]; if (!b) { say(`no board ${id}`); return null } shown.add(id); return b }
const svg = (id) => { const b = get(id); return b ? (b.d?.svg ?? '') + (b.m?.svg ?? '') : '' }
const open = (id, label) => { const b = get(id), a = b.d ?? b.m; return `<div class="board${b.d && b.m ? ' two' : ''}" data-board="${id}" style="--W:${a.b.W}${b.d && b.m ? `;--mW:${b.m.b.W}` : ''}"${label === '' ? ' aria-hidden="true"' : label ? ` role="img" aria-label="${label}"` : ''}>${svg(id)}` }
const outlineOf = (id) => { const c = button(id).d; return `<svg viewBox="0 0 ${c.w} ${c.h}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><use href="#${c.o}"/></svg>` }
const hero = button('hero'), last = button('last')
const vars = (c) => `--px:${c.x};--py:${c.y};--pw:${c.w};--ph:${c.h};--up:${c.up};--dx:0;--dy:${-c.up};--dip:${+(-c.up * 0.9).toFixed(1)}`
const tries = (c) => c.tries.map(([x, y], i) => `#scene[data-at="${i}"]{--dx:${x};--dy:${y}}`).join('')
const PHONE = '(max-width:699px),(max-width:999px) and (orientation:portrait)'
const places = `#scene{${vars(hero.d)}}${tries(hero.d)}.closeup{${vars(last.d)}}@media ${PHONE}{#scene{${vars(hero.m)}}${tries(hero.m)}}@media (max-width:699px){.closeup{${vars(last.m)}}}`

// ---- the page
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = has('fallback.json') ? JSON.parse(read('fallback.json')) : []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Arial: { text: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], big: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] }, Roboto: { text: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], big: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Gabarito Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 900'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const style = small(`${faces}\n${css.replace('/*colours*/', '§')}\n${places}`).replace('§', Object.entries(COLOURS).map(([k, v]) => `--${k}:${v};`).join(''))
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<a\b[^>]*class="btn[^>]*>|<summary><b>)([^<]+)(?=<)/g, (m, o, text) => (NAMES.test(text) ? `${o}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const notes = NOTES.map(([pid, day, text, from]) => `<li ${place('memory', pid)}><time>${day.replace(' ', '&nbsp;')}</time>${pid === OPENED ? `<strong>${text}</strong>` : `<span>${text}</span>`}<small>${from}</small></li>`).join('')
const thrown = THROWN.map(([id, why]) => `<li>{{v ${id}}}<p>${why}</p></li>`).join('')
const fill = { theme: GROUND, notes, thrown, ...DIALS }
const put = (s) => s.replace(/\{\{thrown\}\}/, thrown).replace(/\{\{v (\w+)(?: \| ([^}]+))?\}\}/g, (_, id, label) => `${open(id, label ?? '')}${wordsOf(id)}</div>`).replace(/\{\{begin (\w+)\}\}/g, (_, id) => open(id) + wordsOf(id)).replace(/\{\{svg (\w+)\}\}/g, (_, id) => svg(id)).replace(/\{\{words (\w+)\}\}/g, (_, id) => wordsOf(id)).replace(/\{\{outline (\w+)\}\}/g, (_, id) => outlineOf(id)).replace(/\{\{place (\w+) (\w+)\}\}/g, (_, id, pid) => place(id, pid)).replace(/\{\{defs\}\}/, () => defs()).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const tables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"'))
const index = named(tables(put(src))).replace('/*css*/', () => style).replace('/*js*/', () => js)
for (const id of Object.keys(BOARDS)) if (!shown.has(id)) say(`the board ${id} is not on the page`)
if (index.includes('—')) say('an em dash')

// ---- the landing itself
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="six"', 'id="asks"'), /<li /g) !== 6 || many(src, /\{\{v step\d\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
for (const v of ['d']) if (boards.jobs[v].seen.map((q) => q.state).sort().join() !== 'in,in,in,in,up,up' || boards.jobs[v].seen.filter((q) => q.state === 'up').map((q) => q.id).join() !== 'posts,shops') say('four jobs lie in their holes, posting and paying wait')
for (const q of boards.jobs.d.seen) { const m = boards[q.id].m.seen[0]; if (m.kind !== q.kind || m.state !== q.state) say(`${q.id}: another piece on a phone`) }
for (const [k, v] of Object.entries(DIALS)) if (boards.dials.d.seen.filter((q) => q.id.startsWith(k) && q.state === 'in').length !== v) say(`the dial ${k} shows another number`)
if (!/id="scene" data-scene/.test(src) || !src.includes('href="GATE.md"')) say('the scene or the link to GATE.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(index).replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the report
const words = plain(index.slice(index.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
let doc = md
if (!only) {
  const got = has('measured.json') ? JSON.parse(read('measured.json')) : null
  if (!md) say('no gate.md')
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else {
    got.problems.forEach(say)
    const put2 = { ...got.fill, ...DIALS, ...count, outlines: OUTLINES.size, words, near: NEAR, edge: EDGE, windows: WINDOWS.map((w) => w[0]).join(', '), pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${wcag(a, b).toFixed(2)} | ${need} |`).join('\n') }
    doc = md.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in put2)) say(`GATE.md: not filled ${m}`); return put2[k] })
  }
}
const files = [['../index.html', index], ...(only ? [] : [['../GATE.md', doc]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${JSON.stringify(count)}, ${OUTLINES.size} outlines, ${words} words, ${Math.round(index.length / 1024)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
