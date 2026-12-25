// node public/wshobson-tailwind-design-system/pipe/build.mjs [--check] [--draft] — tokens.css + list.mjs + page.html + page.css + yes.js → index.html,
// tokens.md → TOKENS.md. The stylesheet is compiled by the Tailwind 4 of this repository's node_modules; nothing is installed or changed.
// It refuses what draw.mjs refuses, and also: a colour, a radius or a duration written outside tokens.css, a level that points past the next
// one, a token nobody uses, a pair under 4.5 : 1, a colour outside sRGB, a heading of the landing that is not there word for word, a length
// of pipe that stands on the page in another order than in the list, a number in the words that the list does not give, and (--check) a stale file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { LIST, TRUE, V } from './list.mjs'
import { chain, count, draw, problems, run } from './draw.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..', '..', '..')
const OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'TOKENS.md'), check = process.argv.includes('--check')
const read = (f) => readFileSync(join(HERE, f), 'utf8')
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), tokens = read('tokens.css')
const say = (t) => problems.push(t)

// ---- tokens: three levels, each points to the one before it
const levels = tokens.split(/\/\* [123]\. /).slice(1).map((part) => [...part.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2]]))
const levelOf = new Map(levels.flatMap((l, n) => l.map(([k]) => [k, n]))), value = new Map(levels.flat())
if (levels.length !== 3) say(`${levels.length} levels instead of 3`)
levels.forEach((l, n) => l.forEach(([k, v]) => {
  const to = v.match(/^var\((--[\w-]+)\)$/)?.[1]
  if (n === 0 ? to : !to) say(`${k}: a ${n ? 'pointer' : 'value'} is expected, «${v}» stands there`)
  if (n && to && levelOf.get(to) !== n - 1) say(`${k} points to ${to}, which is not one level up`)
}))
const root = (k) => { while (levelOf.get(k)) k = value.get(k).slice(4, -1); return k }
const own = css + src + js + read('draw.mjs')
for (const [k] of value) if (levelOf.get(k) === 2 && !own.includes(`var(${k})`) && !own.includes(`-${k.replace(/^--(color|radius)-/, '')}`)) say(`${k} is used nowhere`)
for (const [n] of levels.entries()) if (n < 2) for (const [k] of levels[n]) if (![...value.values()].includes(`var(${k})`) && !own.includes(`var(${k})`)) say(`${k} is used nowhere`)
for (const m of own.matchAll(/var\((--(?:color|radius|transition|ease)-[\w-]+)/g)) if (!value.has(m[1])) say(`${m[1]} is not in tokens.css`)
for (const m of own.matchAll(/var\((--[\w-]*brand-[\w-]+)/g)) say(`the page takes ${m[1]} past its meaning`)

// ---- nothing is said twice: no colour, radius or duration outside tokens.css
for (const [f, text] of [['page.css', css], ['page.html', src.replace(/&#\d+;/g, '')], ['yes.js', js]]) {
  for (const m of text.matchAll(/#[0-9a-f]{3,8}\b(?=[^\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color|color-mix)\(/gi)) if (!new RegExp(`href="${m[0]}`).test(text)) say(`${f}: the colour «${m[0]}» stands outside tokens.css`)
  for (const m of text.matchAll(/(?:color|background|fill|stroke|border(?:-\w+)?)\s*:\s*([^;}]*)/g)) if (/\b(black|white|red|pink|magenta|navy|blue|purple|gr[ae]y)\b/i.test(m[1])) say(`${f}: the colour «${m[1]}»`)
  for (const m of text.matchAll(/border-radius:([^;}]+)/g)) if (!/^var\(--radius-/.test(m[1])) say(`${f}: the radius «${m[1]}»`)
  for (const m of text.matchAll(/(?<![\w.#-])\d*\.?\d+m?s\b/g)) say(`${f}: the duration «${m[0]}»`)
  if (/cubic-bezier|gradient|shadow|filter:/.test(text)) say(`${f}: a curve, a gradient or a shadow`)
}

// ---- colours: oklch → sRGB, by the matrices of Björn Ottosson
const srgb = (L, C, h) => { const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180), l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)) }
const parse = (v) => { const m = v.match(/^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)$/); return m && [m[1] / 100, +m[2], +m[3]] }
const colour = {}
for (const [k, v] of levels[0]) if (k.startsWith('--color')) { const p = parse(v); if (!p) { say(`${k} is not oklch`); continue } const c = srgb(...p); if (c.some((q) => !(q > -0.002 && q < 1.002))) say(`${k} is outside sRGB: ${c.map((q) => q.toFixed(3))}`); colour[k] = c.map((q) => Math.round(Math.min(1, Math.max(0, q)) * 255)) }
const hex = (k) => '#' + colour[root(k)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()
const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(colour[root(a)]), lum(colour[root(b)])].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [
  ['--color-words', '--color-ground', 4.5, 'text on the page'], ['--color-words', '--color-field', 4.5, 'text on the quiet field'],
  ['--color-button-words', '--color-button', 4.5, 'a button'], ['--color-button-words', '--color-button-over', 4.5, 'a button under the mouse'],
  ['--color-valve-words', '--color-valve-shut', 4.5, 'the shut valve'], ['--color-valve-words', '--color-valve-open', 4.5, 'the open valve'],
  ['--color-pipe-full', '--color-ground', 3, 'the full pipe on the page'], ['--color-pipe-full', '--color-field', 3, 'the full pipe on the field'],
  ['--color-pipe-night', '--color-ground', 3, 'the night part on the page'], ['--color-pipe-night', '--color-pipe-full', 1, 'the night part beside the day part'],
  ['--color-pipe-outline', '--color-pipe-empty', 3, 'the outline of the empty pipe'], ['--color-focus', '--color-ground', 3, 'the ring of the keyboard'],
].map(([a, b, need, where]) => { const r = ratio(a, b); if (r < need) say(`${a} on ${b}: ${r.toFixed(2)}, ${need} is needed`); return { a, b, need, where, r } })
const low = Math.min(...PAIRS.filter((q) => q.need === 4.5).map((q) => q.r))

// ---- the drawing
for (const l of Object.keys(LIST)) chain(l)
const headOf = (at) => src.slice(src.lastIndexOf('<section', at)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)[1].replace(/<[^>]+>/g, '')
const used = { d: [], t: [], p: [] }
const lays = (which) => (which === 'd' ? ['d'] : which === 'm' ? ['t', 'p'] : ['d', 't', 'p'])
let html = src.replace(/\{\{(run )?(\w+)(?: (d|m))?\}\}/g, (m, r, id, which, at) => {
  if (r) return lays(which).filter((l) => LIST[l].runs[id]).map((l) => { used[l].push(`run ${id}`); return run(l, id) }).join('')
  if (Object.values(LIST).some((l) => l.bands[id])) return lays().filter((l) => LIST[l].bands[id]).map((l) => { if (!LIST[l].bands[id].on) used[l].push(id); return draw(l, id, headOf(at)) }).join('')
  return m
})
for (const l of lays()) { const seen = used[l].filter((s, n) => s !== used[l][n - 1]); if (seen.join() !== LIST[l].chain.join()) say(`${l}: the page has another order: ${seen.filter((s, n) => s !== LIST[l].chain[n]).slice(0, 3)}`); for (const id of Object.keys(LIST[l].bands)) if (LIST[l].bands[id].on && !src.includes(`{{${id}}}`)) say(`${l}: ${id} is not on the page`) }
const same3 = (o) => new Set(Object.values(o)).size === 1
if (!same3(count.valves) || !same3(count.shut)) say(`the three windows have different valves: ${JSON.stringify(count.valves)} ${JSON.stringify(count.shut)}`)
for (const id of [...TRUE.open, ...TRUE.shut]) for (const l of lays()) { const v = Object.values(LIST[l].bands).flatMap((b) => b.pipes).filter((p) => p.id === id).flatMap((p) => p.does).find((q) => q[0] === 'valve'); if (v && v[2] !== (TRUE.open.includes(id) ? 'open' : 'shut')) say(`${l}: the valve of «${id}» is ${v[2]}`) }

// places of the HTML that lies over the drawing: the valve, the question in the loop, the button at the end
const pc = (a, b) => `${+((a / b) * 100).toFixed(4)}%`
const over = (l) => {
  const b = LIST[l].bands, w = V[l], main = b.hero.pipes[0], [, r] = main.does.find((q) => q[0] === 'valve')
  let vx = l === 'd' ? 0 : w - main.does[0][1], vy = main.at[1]
  if (l === 'd') { const k = main.does.slice(0, main.does.findIndex((q) => q[0] === 'valve')); vx = main.at[0] + k[1][2] + k[2][1]; vy = k[0][1] + k[1][2] }
  const [, qx, qy, qw] = b.memory.zones[0], [ox, oy, ow, oh] = b.mouth.press
  return `--vx:${pc(vx, w)};--vy:${pc(vy, b.hero.H)};--vd:${pc(2 * r, w).replace('%', 'cqw')};--qx:${pc(qx, w)};--qy:${pc(qy, b.memory.H)};--qw:${pc(qw, w)};--ox:${pc(ox, w)};--oy:${pc(oy, b.mouth.H)};--ow:${pc(ow, w)};--oh:${pc(oh, b.mouth.H)}`
}
const places = `main>*{${over('d')}}\n@media (max-width:1088px){main>*{${over('t')}}}\n@media (max-width:699px){main>*{${over('p')}}}\n`

// the question in the loop: two lines of it are not taller than the room the list gives them
const q3 = [...css.matchAll(/\.quote\{[^}]*?font-size:calc\((\d+)\*var\(--u\)\)/g)].map((m) => +m[1])
lays().forEach((l, n) => { const room = LIST[l].bands.memory.zones[0]; if (!(q3[n] * 1.06 * 2 <= room[4])) say(`${l}: the question is ${(q3[n] * 2.12).toFixed(0)} high, its room is ${room[4]}`) })

// ---- numbers in the words
const WORD = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const nColours = Object.keys(colour).length
const fill = { day: TRUE.day.replace(' ', '&nbsp;'), from: TRUE.night[0], to: TRUE.night[1], colours: WORD[nColours], valves: WORD[count.valves.d] ?? count.valves.d, shut: WORD[count.shut.d] ?? count.shut.d }
html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
for (const l of lays()) { for (const t of TRUE.night) if (!LIST[l].bands.night.labels.some(([s]) => s === t)) say(`${l}: no ${t} on the drawing`); for (const t of TRUE.gone) if (!LIST[l].bands.fork.labels.some(([s]) => s === t)) say(`${l}: no «${t}» at the fork`) }
if (!html.includes('>14</text>') || !html.includes('>June</text>') || TRUE.day !== '14 June') say('the date in the leaf is not the date in the words')

// ---- the words of the landing, one for one
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if ((src.match(/<details/g) ?? []).length !== 7 || (src.match(/scope="row"/g) ?? []).length !== 6 || (src.match(/class="job /g) ?? []).length !== 6 || (src.match(/\{\{len\d\}\}/g) ?? []).length !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!src.includes('<title>Fractera: your personal AI assistant in Telegram</title>')) say('the title')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="TOKENS.md"')) say('the scene or the link to TOKENS.md')

// ---- tables keep their roles when a phone lays them out as rows
html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))

// ---- the spare faces, until our font arrives (fallback.py)
const thin = { Arial: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], Roboto: ['Roboto', 'Roboto Regular', 'Roboto-Regular'] }, bold = { Arial: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], Roboto: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] }
const CUT = { text: [thin, '100 650', '100%'], ask: [bold, '651 799', '100%'], narrow: [bold, '800 1000', '100%'], big: [bold, '800 1000', '125%'] }
const spare = existsSync(join(HERE, 'fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (spare.length !== 8) say(`${spare.length} spare faces instead of 8`)
const faces = spare.map((s) => `@font-face{font-family:"Hubot Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${CUT[s.cut][0][s.device].map((q) => `local("${q}")`).join(',')};font-weight:${CUT[s.cut][1]};font-stretch:${CUT[s.cut][2]};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')

// ---- the plain zero (zero.py): one character, inside the page, so that a number never shows the barred one
const zero = [['text', '100 799', '75% 125%'], ['big', '800 1000', '75% 125%']].map(([c, w, st]) => { const f = join(HERE, `zero-${c}.woff2`); if (!existsSync(f)) { say(`no zero-${c}.woff2`); return '' } return `@font-face{font-family:"Pipe Zero";src:url(data:font/woff2;base64,${readFileSync(f).toString('base64')}) format("woff2");font-weight:${w};font-stretch:${st};unicode-range:U+30}` }).join('\n')
for (const m of css.matchAll(/font-family:([^;}]+)/g)) if (/Hubot Sans/.test(m[1]) && css[m.index - 1] !== '{' && !m[1].startsWith('"Pipe Zero"')) say('words without the plain zero')

// ---- Tailwind compiles it: the skill's Quick Start, with our @theme
const { compile } = await import(pathToFileURL(createRequire(join(ROOT, 'package.json')).resolve('@tailwindcss/node')).href)
const classes = [...new Set([...src.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))]
const sheet = (await compile(`@import "tailwindcss";\n${tokens}\n${zero}\n${faces}\n${css}\n${places}`, { base: ROOT, onDependency() {} })).build(classes)
const theme = sheet.slice(sheet.indexOf('@layer theme {'), sheet.indexOf('@layer base'))
for (const [k, v] of value) if (!theme.includes(`${k}: ${v}`)) say(`${k} did not come out of Tailwind as it went in`)
const rest = sheet.replace(theme, '').replace(/\/\*[\s\S]*?\*\//g, '')
for (const m of rest.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\([^)]*\)/gi)) if (!/^rgb\(from red/i.test(m[0])) say(`the compiled sheet has «${m[0]}» outside the theme`)
const small = (s) => s.replace(/\/\*(?!!)[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/;?\n}/g, '}').replace(/ \{/g, '{').replace(/(--?[\w-]+|[a-z]): /g, '$1:').replace(/@media \(max-width:68rem\), ?\(hover:none\)/g, '@media (max-width:68rem),(hover:none)').trim()
html = html.replace('/*css*/', () => small(sheet)).replace('/*js*/', () => js.trim())

// ---- TOKENS.md
const cell = (n, kind) => levels[n].filter(([k]) => k.startsWith(`--${kind}`))
const from = (k) => levels[1].filter(([, v]) => v === `var(${k})`).map(([q]) => q), to = (q) => levels[2].filter(([, v]) => v === `var(${q})`).map(([z]) => `\`${z}\``).join(', ') || 'read by the page itself'
const table = (kind) => cell(0, kind).map(([k, v]) => { const m = from(k); return m.length ? m.map((q, n) => `| ${n ? '' : `\`${k}\``} | ${n ? '' : `\`${v}\``} |${kind === 'color' ? ` ${n ? '' : `\`${hex(k)}\``} |` : ''} \`${q}\` | ${to(q)} |`).join('\n') : `| \`${k}\` | \`${v}\` | — | — |` }).join('\n')
const md = { colours: nColours, tokens: value.size, l1: levels[0].length, l2: levels[1].length, l3: levels[2].length, version: sheet.match(/tailwindcss v([\d.]+)/)[1], colour: table('color'), radius: table('radius'), time: table('transition-duration'), ease: levels.flatMap((l) => l.filter(([k]) => k.startsWith('--ease'))).map(([k, v]) => `\`${k}\`: \`${v}\``).join('; '), pairs: PAIRS.map((q) => `| ${q.where} | \`${q.a}\` ${hex(q.a)} | \`${q.b}\` ${hex(q.b)} | ${q.r.toFixed(2)} | ${q.need === 1 ? 'told apart by the labels 23:40 and 7:00' : q.need} |`).join('\n'), low: low.toFixed(2), valves: count.valves.d, shut: count.shut.d, pieces: `${count.pieces.d}, ${count.pieces.t} and ${count.pieces.p}` }
const doc = read('tokens.md').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in md)) say(`TOKENS.md: no ${k}`); return md[k] })

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) { for (const [file, now] of [[OUT, html], [MD, doc]]) if (!existsSync(file) || same(readFileSync(file, 'utf8')) !== same(now)) say(`${file.split('/').pop()} is stale`) }
else if (!problems.length || process.argv.includes('--draft')) { writeFileSync(OUT, html); writeFileSync(MD, doc) }
console.log(`Tailwind ${md.version}, ${value.size} tokens (${levels.map((l) => l.length).join(' + ')}), ${md.pieces} pieces, ${md.valves} valves, ${md.shut} shut, smallest word ${count.smallest.toFixed(1)} px, ${words} words of text, lowest text contrast ${md.low}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PIPE_FAILED===' : '===PIPE_OK===')
process.exit(problems.length ? 1 : 0)
