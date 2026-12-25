// node public/shadcn-ui-shadcn/kit/build.mjs [--check] — the list of parts + page.html + page.css + kit.js → index.html and PARTS-LIST.md.
// It refuses: a bridge that does not touch its part, two parts that touch, a number that stands twice, a used part without its empty place,
// an empty place without its part, a colour pair under 4.5 : 1, and (--check) anything stale. Numbers on the page are counted here.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PARTS, part } from './parts.mjs'
import { DROP, KIT, audit, band, count, lies, plastic, problems, thing, tree, used } from './frame.mjs'
import { box, disc, r1, rp } from './geom.mjs'
import { report } from './report.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'PARTS-LIST.md')
const read = (f) => readFileSync(join(HERE, f), 'utf8'), check = process.argv.includes('--check')
const src = read('page.html')
// A number that stands twice stops everything: the drawings find their parts by it.
const twice = PARTS.map((p) => p.n).filter((n, i, all) => all.indexOf(n) !== i)
if (twice.length) { console.log(`  - the number ${twice.join(', ')} stands twice\n===KIT_FAILED===`); process.exit(1) }

// The first frame, and the same frame empty
const names = 'The frame, with its parts still hanging in it'
const full = { d: tree('kit', KIT.desk, { apart: [8], label: names }), p: tree('kit on a phone', KIT.phone, { apart: [8], label: names }) }
const bare = { d: tree('empty kit', KIT.desk, { empty: true }), p: tree('empty kit on a phone', KIT.phone, { empty: true }) }
const free = { d: lies(KIT.desk), p: lies(KIT.phone) }
const show = (svg, cls) => svg.replace('class="', `class="${cls} `)
const pc = (n) => `${r1(n * 1000) / 10}%`
const place = (q) => `left:${pc(q.x)};top:${pc(q.y)};width:${pc(q.w)};height:${pc(q.h)}`

// The button Yes with its two nibs, and the last button, which is the same part
const nibs = (q) => q.nibs.map(([, , at, len, w]) => box(at - w / 2, -len - 4, w, len + 7, 1)).join('')
const yes8 = plastic(part(8)), body = yes8.d + nibs(full.d.places[8])
const button = `<svg viewBox="0 0 340 130" aria-hidden="true" focusable="false"><path class="s" transform="translate(8 11)" d="${body}"/><path class="y" d="${body}"/><path class="ly" d="${yes8.light}"/></svg>`

// Bands: the same units everywhere, so a band is as wide as its share of the page
const BANDS = {
  jobs: { n: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], d: [1494, 0.7], t: [758, 0.62], p: [360, 0.42] },
  house: { n: [26, 27, 28, 29, 30, 31], d: [760, 0.55], t: [758, 0.55], p: [360, 0.36] },
  night: { n: [32, 33, 34, 35], d: [760, 0.62], t: [758, 0.62], p: [360, 0.42] },
  asks: { n: [36, 37, 38], d: [1494, 1.42], t: [758, 0.68], p: [360, 1] },
}
const bands = {}
for (const [id, b] of Object.entries(BANDS)) {
  bands[id] = ['d', 't', 'p'].map((v) => {
    const [W, s] = b[v], B = v === 'p' ? 10 : 18
    const t = tree(`${id} ${v}`, band(b.n, W, { s, B, ...(v === 'p' ? { top: 19, side: 12, foot: 13 } : {}) }), { label: id === 'asks' ? 'Three parts that still hang in the frame' : '' })
    return `<div class="tree-box v-${v}" style="--w:${W}">${t.svg}</div>`
  }).join('')
}
// Memory: one place, empty since May, with its date
const one = (W, s, B, gapTop) => { const p = part(25), w = p.size[0] * s, h = p.size[1] * s, H = B * 2 + gapTop + h + B * 1.8; return { W, H, B, bars: [[B / 2, B / 2, W + 2400, B / 2], [B / 2, H - B / 2, W + 2400, H - B / 2], [B / 2, B / 2, B / 2, H - B / 2], [W + B / 2, B / 2, W + B / 2, H - B / 2]], cells: [{ n: 25, s, x0: B, y0: B, x1: W, y1: H - B, px: B + (W - B - w) / 2, py: B + gapTop }] } }
const memory = [['d', 420, 1.45, 18, 36, 34], ['t', 360, 1.2, 18, 30, 26], ['p', 200, 0.74, 10, 22, 18]].map(([v, W, s, B, g, f]) => `<div class="tree-box v-${v}" style="--w:${W}">${tree(`memory ${v}`, one(W, s, B, g), { date: ['3 May', f] }).svg}</div>`).join('')

// What is made of the parts
const sized = (o) => thing(o).replace('<svg ', `<svg style="--w:${o.W}" `)
const things = {
  shop: sized({ W: 214, H: 158, name: 'A shop window made of parts 11, 12 and 13: a window, an awning and a door', use: [[11, 1, 1], [13, 83, 82], [12, 29, 46]] }),
  pin: sized({ W: 154, H: 176, name: 'A map pin on a round foot, made of parts 9 and 10', use: [[10, 2, 140], [9, 25, 12]] }),
  posts: sized({ W: 246, H: 178, name: 'A written sheet, a pencil and three bars, parts 14, 15 and 16', use: [[14, 2, 8], [16, 130, 82], [15, 86, 34, -38]] }),
  list: sized({ W: 194, H: 192, name: 'A list on a board with a tick, made of parts 17 and 18', use: [[17, 2, 2], [18, 82, 104]] }),
  book: sized({ W: 236, H: 192, name: 'An open book with stairs on it, made of parts 19, 20 and 21', use: [[21, 52, 2], [19, 3, 70], [20, 121, 70]] }),
  shopping: sized({ W: 316, H: 178, name: 'A basket with a handle, parts 22 and 23, and beside it the yellow button Pay, part 24', use: [[23, 26, 4], [22, 2, 74], [24, 206, 128]], side: [[23, 94, 58], [24, 258, 114]] }),
}
const again = used.length
things.loose = sized({ W: 420, H: 236, lie: true, name: 'Four loose parts, 32 to 35, lying where they fell', use: [[32, 6, 154, -7], [33, 188, 40, 11], [34, 26, 26, -13], [35, 352, 146, 24]], side: [[35, 320, 222]] })
used.splice(again)
things.cake = sized({ W: 274, H: 306, name: 'The same four parts put together: a birthday cake on a stand with one candle', use: [[35, 124, 2], [34, 66, 84], [33, 29, 153], [32, 2, 236]], side: [[35, 172, 62]] })
const bulb = sized({ W: 176, H: 250, lie: true, name: 'A light bulb, part 25, broken out in May', use: [[25, 12, 10, 9]] })
const plates = [[26, 4, 2], [27, 252, 2], [28, 30, 126], [29, 252, 126], [30, 30, 238], [31, 252, 238]]
const tag = (x, y, w, t) => `<path class="g" d="${box(x, y, w, 58, 12)}"/><path class="l" d="M${x + 3} ${y + 46}V${y + 14}M${x + 14} ${y + 3}H${x + w - 14}"/><text class="word" x="${x + w / 2}" y="${y + 38}" font-size="26">${t}</text>`
const homeName = 'A house made of six plates, parts 26 to 31: memory, files, notes, tasks, passwords, reminders. Two bridges lead out of it, to Telegram and to Claude'
const houseD = thing({ W: 720, H: 346, name: homeName, cls: 'v-d v-t', use: plates, extra: `<path class="g" d="${box(462, 172, 98, 12, 1)}${box(462, 284, 98, 12, 1)}"/>${tag(556, 149, 162, 'Telegram')}${tag(556, 261, 162, 'Claude')}` }).replace('<svg ', '<svg style="--w:720" ')
const keep = used.length
const houseP = thing({ W: 496, H: 462, name: homeName, cls: 'v-p', use: plates, extra: `<path class="g" d="${box(131, 338, 12, 66, 1)}${box(353, 338, 12, 66, 1)}"/>${tag(56, 402, 162, 'Telegram')}${tag(278, 402, 162, 'Claude')}` }).replace('<svg ', '<svg style="--w:350" ')
used.splice(keep)

// The sheet: the same parts as line drawings, with an arrow where a part goes in
const go = (x, y, turn = 0) => `<path class="g" transform="translate(${x} ${y}) rotate(${turn})" d="${rp([[-7, -34, 3], [7, -34, 3], [7, 0, 0], [21, 0, 4], [0, 26, 4], [-21, 0, 4], [-7, 0, 0]])}"/>`
const line = (n, x, y, s, tx, ty) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="line" stroke-width="${r1(5 / s)}" style="stroke-width:${r1(5 / s)}" d="${part(n).solid.length > 1 && n === 6 ? 'M100.4 43L238 43A6 6 0 0 1 244 49L244 63A6 6 0 0 1 238 69L238 84A6 6 0 0 1 232 90L222 90A6 6 0 0 1 216 84L216 69L200 69L200 94A6 6 0 0 1 194 100L184 100A6 6 0 0 1 178 94L178 69L100.4 69A46 46 0 1 1 100.4 43Z' : part(n).solid.join('')}${part(n).hole.join('')}"/></g><text x="${tx}" y="${ty}" font-size="29">${n}</text>`
const steps = [
  `<svg viewBox="0 0 360 250" role="img" aria-label="A link goes into a computer"><path class="line" d="${box(132, 6, 60, 32, 16)}${box(168, 6, 60, 32, 16)}"/>${go(180, 88)}<path class="line" d="${box(70, 134, 220, 90, 12)}M44 224L316 224L330 244L30 244Z"/><path class="line" d="${box(150, 160, 60, 32, 16)}" stroke-dasharray="7 9"/></svg>`,
  `<svg viewBox="0 0 360 250" role="img" aria-label="Your key, part 6, goes into its lock">${line(6, 4, 66, 0.8, 49, 192)}${go(248, 104, -90)}<path class="line" d="${box(290, 34, 64, 152, 14)}${disc(322, 98, 13)}M315 109L310 140L334 140L329 109"/></svg>`,
  `<svg viewBox="0 0 360 250" role="img" aria-label="Your first message, part 3, goes into the chat">${`<g transform="translate(86 4) scale(.44)"><path class="line" style="stroke-width:11.4" d="${part(3).solid[0]}"/></g><text x="180" y="62" font-size="30">Hello</text><text x="296" y="64" font-size="29">3</text>`}${go(180, 164)}<path class="line" d="M96 246L96 222A18 18 0 0 1 114 204L246 204A18 18 0 0 1 264 222L264 246M122 246L122 232L238 232L238 246"/></svg>`,
]

const yesCss = (v, t) => `#yes{${place(t.places[8])};--dx:${r1(DROP.dx * 100)}%;--dy:${r1(DROP.dy * 100)}%;--turn:${DROP.turn}deg}.face{${place(t.places[3].face)}}` + (v === 'd' ? `.go{left:-37%;top:43%;width:71%;aspect-ratio:340/130}` : `.go{left:6%;top:47.5%;width:86%;aspect-ratio:340/130}`)
let html = src
  .replace('{{kit}}', () => show(full.d.svg, 'v-d v-t') + show(full.p.svg, 'v-p'))
  .replace('{{empty}}', () => show(bare.d.svg, 'v-d v-t') + show(bare.p.svg, 'v-p'))
  .replace('{{yes}}', () => `<button id="yes" type="button" aria-describedby="q">${button}<span>Yes</span></button>`)
  .replace('{{go}}', () => `<a class="go" href="https://fractera.ai">${button}<span>Get Fractera free</span></a>`)
  .replace(/\{\{band (\w+)\}\}/g, (_, id) => bands[id])
  .replace(/\{\{thing (\w+)\}\}/g, (_, id) => things[id])
  .replace('{{bulb}}', () => bulb).replace('{{memory}}', () => memory).replace('{{house}}', () => houseD + houseP)
  .replace(/\{\{step (\d)\}\}/g, (_, n) => steps[n - 1])
  .replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
audit()
const out = PARTS.filter((p) => p.out).length
html = html.replace('%PARTS%', PARTS.length).replace('%OUT%', out)
const left = html.match(/\{\{[^}]*\}\}|%[A-Z]+%/)
if (left) problems.push(`not filled: ${left[0]}`)

// Contrast of every pair of words and ground on the page, from the style itself
const css = read('page.css'), color = (n) => css.match(new RegExp(`--${n}:(#[0-9A-F]{6})`))[1]
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [['ink', 'ground', 'text on the page'], ['ink', 'paper', 'text on white'], ['ink', 'waits', 'words on what waits'], ['paper', 'plastic', 'words and numbers on plastic'], ['paper', 'ink', 'a button under the pointer'], ['plastic', 'ground', 'the plastic itself'], ['plastic', 'paper', 'drawings on the sheet']].map(([a, b, what]) => ({ a, b, what, ha: color(a), hb: color(b), r: ratio(color(a), color(b)) }))
for (const p of PAIRS) if (p.r < 4.5) problems.push(`${p.a} on ${p.b}: ${p.r.toFixed(2)}`)

const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/([{;,}])\n/g, '$1').replace(/;\n?}/g, '}').trim()
// The places of the button and of the request come from the drawing: after the general style, before the tablets.
const full2 = css.replace('/* tablets:', `${yesCss('d', full.d)}\n/* tablets:`) + `@media (max-width:699.98px){${yesCss('p', full.p)}}`
html = html.replace('/*css*/', () => small(full2)).replace('/*js*/', () => read('kit.js').trim())

const words = src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}|<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\w/.test(w)).length
const md = report({ PARTS, count, out, PAIRS, free, KIT, printed: JSON.parse(read('printed.json')) })
// The scripts that come after this one (sizes and blurs of pictures, the shared band) write into index.html too: they are left out of the comparison.
const plain = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) {
  if (!existsSync(OUT) || plain(readFileSync(OUT, 'utf8')) !== plain(html)) problems.push('index.html is stale')
  if (!existsSync(MD) || readFileSync(MD, 'utf8') !== md) problems.push('PARTS-LIST.md is stale')
} else if (!problems.length || process.argv.includes('--draft')) { writeFileSync(OUT, html); writeFileSync(MD, md) }
console.log(`${PARTS.length} parts, ${out} out, ${count.bridges} bridges, ${count.gaps} gaps measured, narrowest ${r1(count.narrowest)}, ${words} words, lowest contrast ${Math.min(...PAIRS.map((p) => p.r)).toFixed(2)}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((n) => '  - ' + n).join('\n') + '\n===KIT_FAILED===' : '===KIT_OK===')
process.exit(problems.length ? 1 : 0)
