// node public/visual-design-foundations/arch/build.mjs [--check] [--draft] : rows.css + arches.json + page.html + page.css + yes.js → index.html,
// foundations.md → FOUNDATIONS.md. It reads the finished stylesheet and refuses: a size of type, a distance, a weight, a line height or an icon that is
// not in the rows; a measure of the rows that nobody uses; a row that is not a row (type: four thirds each time, distances: multiples of eight); a raw
// colour; words inside a drawing, where they would be scaled off the row; a pair under 4.5 : 1; a heading of the landing that is not there word for
// word; and (--check) a stale file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'FOUNDATIONS.md')
const check = process.argv.includes('--check'), read = (f) => readFileSync(join(HERE, f), 'utf8')
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), rows = read('rows.css'), arches = JSON.parse(read('arches.json'))
const problems = [], say = (t) => problems.push(t)

// ---- the rows
const names = new Map([...rows.replace(/\/\*[\s\S]*?\*\//g, '').split('.turned')[0].matchAll(/(--[\w-]+):([^;}]+)/g)].map((m) => [m[1], m[2].trim()]))
const turned = new Map([...rows.split('.turned{')[1].matchAll(/(--[\w-]+):([^;}]+)/g)].map((m) => [m[1], m[2].trim()]))
const row = (p) => [...names].filter(([k]) => new RegExp(`^--${p}\\d$`).test(k))
const ROOT = 18, type = row('t').map(([k, v]) => [k, parseFloat(v) * ROOT]), space = row('s').map(([k, v]) => [k, parseFloat(v)]), icon = row('i').map(([k, v]) => [k, parseFloat(v)])
if (!css.includes(`html{font-size:${(ROOT / 16) * 100}%`)) say(`the root is not ${ROOT} px`)
type.forEach(([k, v], i) => { if (Math.abs(v - ROOT * (4 / 3) ** (i - 1)) > 0.01) say(`${k} is ${v}: not four thirds of the one before`) })
for (const [k, v] of [...space, ...icon]) if (v % 8) say(`${k} is ${v}: not on the grid of eight`)
if (Math.min(...type.map((t) => t[1])) < 13) say('a size under 13 px')
if (icon.length !== 5) say('not five sizes of icons')

// ---- the finished stylesheet keeps to them
const rules = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@font-face\{[^}]*\}/g, '')
const decls = [...rules.matchAll(/([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g)].map((m) => [m[1], m[2].trim()])
const shares = []
for (const [p, v] of decls) {
  const rowOf = (re, what) => { if (!re.test(v)) say(`page.css: ${p}:${v} is not in the row of ${what}`) }
  if (p === 'font') say(`page.css: «font:${v}» hides a size`)
  else if (p === 'font-size') { if (v !== `${(ROOT / 16) * 100}%`) rowOf(/^var\(--t\d\)$/, 'type') }
  else if (p === 'font-weight') rowOf(/^var\(--(plain|heavy)\)$/, 'weights')
  else if (p === 'line-height') rowOf(/^var\(--l\d\)$/, 'line heights')
  else if (/^(padding|margin|gap|row-gap|column-gap|--gap|--side)/.test(p)) {
    if (/\d(px|rem|em|ch|vw|vh|%)/.test(v.replace(/calc\(var\(--[ab]\)\*1%\)/g, ''))) say(`page.css: ${p}:${v} is not in the row of distances`)
    if (/var\(--u\)/.test(v)) shares.push(v)
  } else if (/^(border|outline|text-decoration-thickness|text-underline-offset)/.test(p)) { for (const n of v.match(/[\d.]+px/g) ?? []) if (!['2px', '3px', '4px'].includes(n)) say(`page.css: a line of ${n}`) }
  else if (/^(min-|max-)?(width|height)$|^(top|left|right|bottom|inset)$/.test(p) && /\d(px|rem|ch)\b/.test(v)) say(`page.css: ${p}:${v} is a raw size`)
  if (/gradient|shadow|blur/.test(p + v)) say(`page.css: ${p}:${v}`)
  if (/#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch|color-mix)\(|\b(black|white|red|orange|purple|gr[ae]y)\b/i.test(v)) say(`page.css: a raw colour in ${p}:${v}`)
}
for (const m of (css + src).matchAll(/var\((--(?:orange|aubergine|cream|plum))\)/g)) say(`a part takes ${m[1]} past its job`)
const known = new Set(['--mkx', '--mky', '--mkw', '--mkh', '--mkl', ...names.keys(), ...turned.keys(), ...[...(css + read('build.mjs')).matchAll(/(--[\w-]+):/g)].map((m) => m[1])])
for (const m of css.matchAll(/var\((--[\w-]+)/g)) if (!known.has(m[1])) say(`page.css: ${m[1]} is nobody's name`)
for (const [k] of names) if (!(css + js + rows).includes(`var(${k})`) && !/^--i\d$/.test(k)) say(`${k} is used nowhere`)
for (const [k] of [...type, ...space]) if (!css.includes(`var(${k})`)) say(`${k} stands in the row and no part uses it`)
for (const m of css.matchAll(/transform:translateY\((-?\d+)px\)/g)) if (Math.abs(+m[1]) !== arches.sign.d.lift) say('the sign hangs at another height')

// ---- colours by their job
const paint = (k, map) => { let v = map?.get(k) ?? names.get(k); while (/^var\(/.test(v ?? '')) v = names.get(v.slice(4, -1)); if (!v) say(`${k} has no colour`); return v ?? '#000000' }
const lum = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [
  ['--text', '--ground', 4.5, 'words on the page'], ['--text', '--stone-set', 4.5, 'words on a set stone and on the house'], ['--on-waits', '--stone-waits', 4.5, 'words on the stone that waits'],
  ['--on-button', '--button', 4.5, 'a button at rest'], ['--on-button', '--button-over', 4.5, 'a button under the mouse and pressed'], ['--text', '--ground', 4.5, 'words in the section turned round', turned],
  ['--on-long', '--stone-long', 4.5, 'the number on the day drawn out', turned], ['--focus', '--ground', 3, 'the ring of the keyboard'], ['--focus', '--ground', 3, 'the same in the section turned round', turned],
  ['--stone-waits', '--ground', 3, 'the waiting stone on the page'], ['--support', '--ground', 3, 'the support and the night on the page'], ['--stone-set', '--ground', 0, 'a set stone on the page'],
  ['--stone-set', '--ground', 3, 'a day of the month in the section turned round', turned],
].map(([a, b, need, where, map]) => { const [x, y] = [paint(a, map), paint(b, map)], r = ratio(x, y); if (r < need) say(`${a} on ${b} is ${r.toFixed(2)}, ${need} is needed`); return { a, b, x, y, need, where, r } })
const low = Math.min(...PAIRS.filter((p) => p.need === 4.5).map((p) => p.r))

// ---- the drawings: paths only, no words
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const headOf = (at) => src.slice(src.lastIndexOf('<section', at)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)[1].replace(/<[^>]+>/g, '')
const shape = ([c, d, lift]) => `<path class="${c === 'stone' ? 'set' : c === 'set' && shape.turned ? 'long' : c}" d="${d}"${lift ? ` transform="translate(0 -${lift})"` : ''}/>`
const svg = (lay, view, inner, attrs) => `<svg class="pic ${lay}" viewBox="${view.join(' ')}" width="${view[2]}" height="${view[3]}" ${attrs}>${inner}</svg>`
const picture = (name, at) => { shape.turned = name === 'month'; return Object.entries(arches[name]).map(([lay, c], i, all) => svg(all.length === 1 ? 'one' : lay, c.view, c.parts.map(shape).join(''), `role="img" aria-label="Fractera | ${headOf(at)}"`)).join('') }
const H = arches.hero
const support = ['d', 'm'].map((l) => svg(l, H[l].view, `<path class="dim" d="${H[l].support}"/>`, 'aria-hidden="true"')).join('')
const stone = ['d', 'm'].map((l) => svg(l, [0, 0, ...H[l].key.box], `<path class="wait" d="${H[l].key.d}"/>`, 'aria-hidden="true"')).join('')
const spot = (l, p) => { const k = H[l].key; return `--${p}kx:${k.x};--${p}ky:${+(k.y - k.lift).toFixed(2)};--${p}kw:${k.box[0]};--${p}kh:${k.box[1]};--${p}kl:${k.lift}` }
const hang = `style="--drop:${H.d.drop};--tie:${H.d.tie};--dm:${H.m.drop};--tm:${H.m.tie};${spot('d', '')};${spot('m', 'm')}"`
const tag = (name, key) => { const d = arches[name].d.tags[key], m = arches[name].m?.tags[key] ?? d; if (!d) say(`no place for ${name} ${key}`); return ` style="--x:${d[0]};--y:${d[1]};--mx:${m[0]};--my:${m[1]}"` }
const signOf = (attrs) => `<svg ${attrs} viewBox="${arches.sign.d.view.join(' ')}" aria-hidden="true"><path class="set" d="${arches.sign.d.parts[0][1]}"/><path class="k" d="${arches.sign.d.parts[1][1]}"/></svg>`
const n1 = (v) => String(+v.toFixed(1))
const rowsHtml = `<div class="rows">
    <ol class="sizes" role="list" aria-label="The sizes of type in pixels">${type.map(([k, v]) => `<li><b aria-hidden="true" style="font-size:var(${k})">a</b><small>${n1(v)}</small></li>`).join('')}</ol>
    <div class="pair">
      <ol class="bars" role="list" aria-label="The distances in pixels">${space.map(([k, v]) => `<li><i style="width:var(${k})"></i><small>${v}</small></li>`).join('')}</ol>
      <ol class="icons" role="list" aria-label="The sizes of icons in pixels">${icon.map(([k, v]) => `<li>${signOf(`style="width:var(${k});height:var(${k})"`)}<small>${v}</small></li>`).join('')}</ol>
    </div>
  </div>`
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], T = arches.true
const night = arches.night, same2 = JSON.stringify
const fill = { support, stone, rows: rowsHtml, day: T.day, month: T.month, year: T.year, weekday: T.weekday, from: T.ends[0], to: T.ends[1], minutes: WORDS[4] && T.minutes === 40 ? 'forty' : say('the minutes of a stone'), sizes: WORDS[type.length], steps: WORDS[space.length], ends: ` style="--a:${night.d.ends[0]};--b:${+(100 - night.d.ends[1]).toFixed(2)}"` }
const shown = new Set()
let html = src.replace('data-scene ', `data-scene ${hang} `)
  .replace(/\{\{pic (\w+)\}\}/g, (m, k) => { shown.add(k); if (!arches[k]) { say(`no drawing ${k}`); return '' } return picture(k, src.indexOf(m)) })
  .replace(/\{\{tag (\w+) (\w+)\}\}/g, (_, a, b) => tag(a, b)).replace(/\{\{w (\d)\}\}/g, (_, i) => ` style="--w:${arches[`job${i}`].d.size[0]}"`)
  .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
  .replace(/<\/summary>/g, `${signOf('class="sign"')}</summary>`)
for (const k of Object.keys(arches)) if (k !== 'true' && k !== 'sign' && !shown.has(k)) say(`the drawing «${k}» is not on the page`)
if (/<text\b|font-size="/.test(html)) say('words stand inside a drawing, off the row')
for (const m of html.matchAll(/font-size:([^;"}]+)/g)) if (!/^var\(--t\d\)$|^112\.5%$/.test(m[1])) say(`index.html: a size «${m[1]}»`)

// ---- the words of the landing, one for one
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
const many = (re) => (src.match(re) ?? []).length
if (many(/<details/g) !== 7 || many(/scope="row"/g) !== 6 || many(/<li\{\{w \d\}\}>/g) !== 6 || many(/<li>/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="FOUNDATIONS.md"')) say('the scene or the link to FOUNDATIONS.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
if (same2(T.waiting) !== same2(['crown', 'hero', 'job 3', 'job 6'])) say(`other arches wait: ${T.waiting}`)

// ---- tables keep their roles when a phone lays them out as rows
html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))

// ---- the spare faces, until our font arrives (fallback.py)
const LOCAL = { text: { Arial: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], Roboto: ['Roboto', 'Roboto Regular', 'Roboto-Regular'] }, big: { Arial: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], Roboto: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const RANGE = { text: '100 500', big: '501 900' }
const spare = existsSync(join(HERE, 'fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const faces = spare.map((s) => `@font-face{font-family:"Lexend Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.cut][s.device].map((q) => `local("${q}")`).join(',')};font-weight:${RANGE[s.cut]};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/;?\n?}/g, '}').trim()
html = html.replace('/*css*/', () => small(`${rows}\n${faces}\n${css}`)).replace('/*js*/', () => js.trim())

// ---- FOUNDATIONS.md
const two = (a, b) => ratio(a, b).toFixed(2), W = '#ffffff'
const theirs = [12, 14, 16, 18, 20, 24, 30, 36, 48]
const usedBy = (k) => [...new Set([...rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[2].includes(`var(${k})`)).map((m) => m[1].trim()))].length
const md = {
  sizes: type.length, steps: space.length, low: low.toFixed(2), drawings: T.drawings, shares: new Set(shares).size,
  typerow: type.map(([k, v], i) => `| \`${k}\` | ${v.toFixed(2)} | ${i ? (v / type[i - 1][1]).toFixed(3) : ''} | ${usedBy(k)} |`).join('\n'),
  spacerow: space.map(([k, v]) => `| \`${k}\` | ${v} | ${v / 8} × 8 | ${usedBy(k)} |`).join('\n'),
  iconrow: icon.map(([, v]) => v).join(', '),
  contrast: PAIRS.map((p) => `| ${p.where} | \`${p.x}\` on \`${p.y}\` | ${p.r.toFixed(2)} | ${p.need || 'not text: the shape and the gaps tell it'} |`).join('\n'),
  ratios: theirs.slice(1).map((v, i) => (v / theirs[i]).toFixed(2)).join(', '),
  warning: two('#ca8a04', W), success: two('#16a34a', W), info: two('#0891b2', W), blue: two('#3b82f6', W), subtle: two('#9ca3af', '#f9fafb'), sgreen: two('#22c55e', W), sred: two('#ef4444', W),
}
const doc = read('foundations.md').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in md)) say(`FOUNDATIONS.md: no ${k}`); return md[k] })

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) { for (const [file, now] of [[OUT, html], [MD, doc]]) if (!existsSync(file) || same(readFileSync(file, 'utf8')) !== same(now)) say(`${file.split('/').pop()} is stale`) }
else if (!problems.length || process.argv.includes('--draft')) { writeFileSync(OUT, html); writeFileSync(MD, doc) }
console.log(`${type.length} sizes, ${space.length} distances, ${icon.length} icons, ${T.drawings} drawings, ${words} words, lowest text contrast ${low.toFixed(2)}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===ROWS_FAILED===' : '===ROWS_OK===')
process.exit(problems.length ? 1 : 0)
