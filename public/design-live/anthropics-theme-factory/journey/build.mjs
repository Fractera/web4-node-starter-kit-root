#!/usr/bin/env node
// node journey/build.mjs [--check] — writes into index.html and THEMES.md everything a script can know: the ten lands, the stops, the
// words of each stretch, the big house, the contrast pairs, the counts. It reads themes.json (the values of the skill's own files) and
// lands.mjs. --check changes nothing and fails when a page is stale, a land uses a fifth colour, or a text pair is under 4.5 : 1.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LANDS, hill } from './lands.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const PAGE = dirname(HERE)
const themes = JSON.parse(readFileSync(join(HERE, 'themes.json'), 'utf8'))
const stretches = JSON.parse(readFileSync(join(HERE, 'stretches.json'), 'utf8'))
const check = process.argv.includes('--check')
const fail = []

// --- the lands ---
const lands = themes.map((t) => ({ name: t.name, hex: t.colours.map((c) => c.hex), ...LANDS[t.name](t.colours.map((c) => c.hex)) }))
const LAYERS = ['sky', 'far', 'mid', 'near']
let shapes = 0
for (const l of lands) {
  const all = LAYERS.map((k) => l[k]).join('')
  shapes += (all.match(/<(path|rect|circle)\b/g) ?? []).length
  const used = new Set(all.match(/#[0-9a-f]{3,8}/gi))
  if (used.size !== 4 || [...used].some((c) => !l.hex.includes(c))) fail.push(`${l.name}: colours ${[...used]} are not its four`)
}
const defs = lands.map((l, i) => LAYERS.map((k) => `<g id="l${i + 1}${k}">${l[k]}</g>`).join('')).join('\n')
const uses = (i) => LAYERS.map((k) => `<use class="${k}" href="#l${i}${k}"/>`).join('')
const view = (i, box, label) => `<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Fractera | ${label}">${uses(i)}</svg>`
const no = (name) => { const i = themes.findIndex((t) => t.name === name); if (i < 0) throw new Error(name); return i + 1 }

// --- the first screen ---
const n = themes.map((_, i) => i + 1)
const radios = n.map((i) => `<input class="vh" type="radio" name="stop" id="s${i}"${i === 1 ? ' checked' : ''}>`).join('')
const glass = n.map((i) => `<svg class="land k${i}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${uses(i)}</svg>`).join('\n')
const stops = n.map((i) => `<label for="s${i}"><span>${themes[i - 1].name}</span></label>`).join('')
const said = stretches.map((s, i) => `<div class="p k${i + 1}"><input class="vh" type="checkbox" id="y${i + 1}" aria-label="Yes: ${s.ask}"><p><span class="t0">${s.did} <b>${s.ask}</b></span><span class="t1" aria-live="polite">${s.then}</span></p><label class="yes" for="y${i + 1}"><span class="t0">Yes</span><span class="t1">Undo</span></label></div>`).join('\n')
const css = [
  n.map((i) => `#s${i}:checked~.win .k${i}`).join(',') + '{visibility:visible;z-index:2}',
  n.map((i) => `#s${i}:checked~.said .k${i}`).join(',') + '{display:flex}',
  n.map((i) => `#s${i}:checked~.rail [for=s${i}]::before`).join(',') + '{background:var(--sand);border-width:9px;width:44px;height:44px;margin-block:-5px 5px}',
  n.map((i) => `#s${i}:checked~.rail [for=s${i}]`).join(',') + '{font-weight:700;--pill:var(--burgundy);--name:var(--sand)}',
  n.map((i) => `#s${i}:focus-visible~.rail [for=s${i}]`).join(',') + '{outline:3px solid var(--burgundy);outline-offset:2px}',
  ...n.map((i) => `.said .k${i}{grid-column:${i <= 6 ? i : 6}/span 5}`),
].join('\n')

// --- the six windows of one carriage ---
const carriage = [['Arctic Frost', 640, 560], ['Sunset Boulevard', 700, 400], ['Tech Innovation', 740, 520], ['Forest Canopy', 660, 380], ['Midnight Galaxy', 780, 600], ['Botanical Garden', 620, 440]]
const jobs = Object.fromEntries(carriage.map(([name, x, w], i) => [`job${i + 1}`, view(no(name), `${x} 0 ${w} 900`, 'Six things to hand over on the way.')]))

// --- the big house, in the four colours of the page ---
const [rose, clay, sand, burgundy] = themes[no('Desert Rose') - 1].colours.map((c) => c.hex)
const R = (x, y, w, h, f, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${f}"/>`
const P = (d, f) => `<path fill="${f}" d="${d}"/>`
// Behind the lit window: shelves with folders, books, a jar, a picture. Things, no people.
const shelves = (x, y, w, a, b, c) => {
  let s = ''
  for (const [row, set] of [[0, [[14, 74, a], [18, 84, b], [12, 66, a], [30, 58, c], [14, 80, a], [14, 80, b], [22, 70, a]]], [1, [[40, 52, b], [12, 78, a], [12, 78, a], [16, 86, c], [24, 60, a], [12, 74, b], [30, 44, a]]]]) {
    let px = x + 14
    const base = y + 118 + row * 122
    for (const [bw, bh, f] of set) { if (px + bw > x + w - 10) break; s += R(px, base - bh, bw, bh, f); px += bw + 6 }
    s += R(x, base, w, 9, a)
  }
  return s
}
const night = `<svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Fractera | Your data stays at home.">` +
  R(0, 0, 1600, 800, burgundy) + hill([[0, 520], [260, 470], [560, 500], [900, 470], [1240, 505], [1600, 450]], clay, 800) +
  R(870, 74, 62, 170, rose) + R(420, 290, 560, 312, rose) + P('M380 296L700 52 1020 296z', clay) +
  P('M640 236V150Q700 116 760 150V236z', sand) + R(696, 132, 8, 104, clay) +
  R(470, 336, 230, 210, sand, 6) + shelves(470, 306, 230, burgundy, clay, rose) + R(458, 546, 254, 14, burgundy) +
  R(790, 336, 128, 266, burgundy) + R(804, 350, 100, 116, clay) + R(804, 480, 100, 108, clay) + `<circle cx="892" cy="474" r="8" fill="${sand}"/>` + R(784, 596, 140, 10, sand) +
  P('M784 606H924C940 660 1130 668 1270 700L1600 706V760H1190C1010 752 800 720 784 606z', sand) + P('M0 706H1600V760H0z', sand) +
  '</svg>'
const day = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Fractera | You have arrived.">` +
  R(0, 0, 1600, 900, rose) + P('M0 620V400L60 330H270L310 420 360 440 400 620z', clay) + P('M1240 620L1290 390 1340 360H1520L1600 420V620z', clay) + R(0, 600, 1600, 300, sand) +
  R(956, 60, 74, 200, burgundy) + R(400, 300, 640, 340, clay) + P('M340 310L720 34 1100 310z', burgundy) + P('M646 238V142Q720 100 794 142V238z', sand) + R(715, 122, 10, 116, burgundy) +
  R(446, 360, 220, 190, sand, 6) + shelves(446, 332, 220, burgundy, clay, rose) + R(434, 550, 244, 14, burgundy) +
  R(716, 340, 168, 300, sand) + R(716, 560, 168, 80, rose) + `<path fill="none" stroke="${burgundy}" stroke-width="6" d="M800 340V392"/>` + P('M764 432L784 388H816L836 432z', burgundy) + R(742, 500, 74, 60, burgundy) + R(752, 510, 54, 10, clay) + R(752, 530, 54, 10, clay) +
  P('M884 340L978 372V676L884 640z', burgundy) + `<circle cx="962" cy="528" r="9" fill="${sand}"/>` + R(700, 326, 200, 16, burgundy) + R(700, 636, 200, 12, burgundy) +
  '</svg>'

// --- contrast, by WCAG 2.2 ---
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const col = { 'Dusty Rose': rose, Clay: clay, Sand: sand, 'Deep Burgundy': burgundy }
const TEXT = [['Deep Burgundy', 'Dusty Rose'], ['Deep Burgundy', 'Sand'], ['Sand', 'Deep Burgundy']]
const names = Object.keys(col)
const pairs = names.flatMap((a, i) => names.slice(i + 1).map((b) => [a, b, ratio(col[a], col[b])]))
for (const [a, b] of TEXT) if (ratio(col[a], col[b]) < 4.5) fail.push(`${a} on ${b} is ${ratio(col[a], col[b]).toFixed(2)}`)
const isText = (a, b) => TEXT.some(([x, y]) => (x === a && y === b) || (x === b && y === a))
const contrast = ['| Pair | Ratio | On this page |', '|---|---|---|', ...pairs.map(([a, b, v]) => `| ${a} and ${b} | ${v.toFixed(2)} : 1 | ${isText(a, b) ? 'text' : 'never text'} |`)].join('\n')
const table = ['| Theme | Four colours, as its file gives them | Headers | Body |', '|---|---|---|---|', ...themes.map((t) => `| ${t.name} | ${t.colours.map((c) => `${c.name} \`${c.hex}\``).join(', ')} | ${t.headers} | ${t.body} |`)].join('\n')

const parts = {
  defs, radios, glass, stops, said, css, ...jobs, night, day,
  mem1: view(no('Golden Hour'), '290 0 1200 900', 'The second time, it knows the house.'),
  mem2: view(no('Golden Hour'), '290 0 1200 900', 'The second time, it knows the house.'),
  shapes: String(shapes), contrast, table,
}
for (const f of ['index.html', 'THEMES.md']) {
  const old = readFileSync(join(PAGE, f), 'utf8')
  const now = old.replace(/(<!--j:(\w+)-->|\/\*j:(\w+)\*\/)[\s\S]*?(<!--\/j-->|\/\*\/j\*\/)/g, (m, open, a, b, close) => {
    const v = parts[a ?? b]
    if (v === undefined) throw new Error(`no part ${a ?? b}`)
    return open + (/\n/.test(v) ? `\n${v}\n` : v) + close
  })
  if (now !== old) { if (check) fail.push(`${f} is stale: run node journey/build.mjs`); else writeFileSync(join(PAGE, f), now) }
}
if (fail.length) { console.log(fail.map((x) => `  - ${x}`).join('\n') + '\n===JOURNEY_FAILED==='); process.exit(1) }
console.log(`===JOURNEY_OK=== ${lands.length} lands, ${shapes} shapes, each in its own four colours; ${pairs.map(([a, b, v]) => `${a}/${b} ${v.toFixed(2)}`).join(', ')}`)
