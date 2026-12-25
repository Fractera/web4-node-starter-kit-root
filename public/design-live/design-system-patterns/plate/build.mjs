// node public/design-system-patterns/plate/build.mjs [--check] [--draft] — themes.css + cuts.json + page.html + page.css + yes.js → index.html,
// themes.md → THEMES.md. It refuses: a theme that gives no value to a name of the contract or adds one of its own, a part that takes a raw
// value or a paint past its name, a name that points nowhere or in a circle, a name nobody uses, a theme that touches a shape, a pair under
// 4.5 : 1 in any theme, a heading of the landing that is not there word for word, a number the scripts do not give, and (--check) a stale file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'THEMES.md')
const check = process.argv.includes('--check'), read = (f) => readFileSync(join(HERE, f), 'utf8')
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), sheet = read('themes.css'), cuts = JSON.parse(read('cuts.json'))
const problems = [], say = (t) => problems.push(t)

// ---- the three levels
const scopes = [...sheet.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^}]*)\}/g)].map(([, s, b]) => {
  const lines = b.split(';').map((q) => q.trim()).filter(Boolean)
  for (const l of lines) if (!l.startsWith('--')) say(`themes.css sets «${l}»: a theme may only give values to names`)
  const pairs = lines.map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()])
  if (new Set(pairs.map(([k]) => k)).size !== pairs.length) say(`${s.trim()}: a name stands twice`)
  return { on: s.trim(), names: new Map(pairs) }
})
const THEMES = ['Day', 'Night', 'Shop']
if (scopes.length !== 5) say(`${scopes.length} scopes instead of 5`)
const [paints, day, night, shop, parts] = scopes, themes = { Day: day, Night: night, Shop: shop }
const want = { Day: ':root,.as-day', Night: ':root:has(#theme-night:checked),.as-night', Shop: ':root:has(#theme-shop:checked),.as-shop' }
for (const t of THEMES) if (themes[t].on !== want[t]) say(`${t} stands on «${themes[t].on}»`)
if (parts.on !== ':root,.as-day,.as-night,.as-shop') say('the parts are not written again in every scope of a theme')
const contract = [...new Set(THEMES.flatMap((t) => [...themes[t].names.keys()]))]
for (const t of THEMES) for (const k of contract) if (!themes[t].names.has(k)) say(`${t} gives no value to ${k}`)
const pointer = (v) => v.match(/^var\((--[\w-]+)\)$/)?.[1]
for (const [k, v] of paints.names) if (!/^--(paint|round)-/.test(k) || pointer(v)) say(`${k}: a paint is a raw value`)
for (const t of THEMES) for (const [k, v] of themes[t].names) if (k !== '--scheme' && !paints.names.has(pointer(v))) say(`${t}: ${k} is «${v}», not a paint`)
for (const [k, v] of parts.names) if (!contract.includes(pointer(v))) say(`${k} is «${v}», not a name of the contract`)
const resolve = (t, k, path = []) => {
  if (path.includes(k)) { say(`${t}: ${[...path, k].join(' → ')} goes in a circle`); return null }
  const v = parts.names.get(k) ?? themes[t].names.get(k) ?? paints.names.get(k)
  if (v === undefined) { say(`${t}: ${k} points nowhere`); return null }
  return pointer(v) ? resolve(t, pointer(v), [...path, k]) : v
}
for (const t of THEMES) for (const k of [...contract, ...parts.names.keys()]) resolve(t, k)

// ---- nobody goes past a name, no name is idle
const own = css + src + js + read('build.mjs').split('// ---- the page')[1]
for (const [f, text] of [['page.css', css], ['page.html', src], ['yes.js', js]]) {
  for (const m of text.matchAll(/#[0-9a-f]{3,8}\b(?=[^\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color|color-mix)\(/gi)) if (!text.includes(`href="${m[0]}`)) say(`${f}: a raw colour «${m[0]}»`)
  for (const m of text.matchAll(/(?<![\w-])(?:color|background|fill|stroke|border(?:-color)?|outline)\s*:\s*([^;}]*)/g)) if (/\b(black|white|red|pink|navy|blue|teal|gr[ae]y|yellow|brown|orange|green)\b/i.test(m[1])) say(`${f}: a raw colour «${m[1]}»`)
  for (const m of text.matchAll(/border-radius:([^;}]+)/g)) if (!/^(var\(--[\w-]*corner\)|calc\(var\(--[\w-]*corner\)\*[\d.]+\))$/.test(m[1])) say(`${f}: a raw corner «${m[1]}»`)
  if (/gradient|box-shadow|text-shadow|filter:/.test(text)) say(`${f}: a gradient or a shadow`)
  for (const m of text.matchAll(/var\((--(?:paint|round)-[\w-]+)/g)) say(`${f}: takes ${m[1]} past its name`)
}
const local = new Set([...(css + src + 'style="--far:').matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
for (const m of css.matchAll(/var\((--[\w-]+)/g)) if (!contract.includes(m[1]) && !parts.names.has(m[1]) && !local.has(m[1])) say(`page.css: ${m[1]} is nobody's name`)
for (const k of paints.names.keys()) if (!THEMES.some((t) => [...themes[t].names.values()].includes(`var(${k})`))) say(`${k} is used nowhere`)
for (const k of contract) if (!css.includes(`var(${k})`) && ![...parts.names.values()].includes(`var(${k})`)) say(`${k} is used nowhere`)
for (const k of parts.names.keys()) if (!css.includes(`var(${k})`)) say(`${k} is used nowhere`)
if (/theme-|:has\(|\.as-/.test(css.replace(/\.as-(day|night|shop)\.panel svg\{width:\d+%\}/g, ''))) say('page.css asks which theme it is: a part may not know')

// ---- contrast in every theme
const lum = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [
  ['--text', '--ground', 4.5, 'words on the page; turned round, the chosen theme'], ['--text', '--surface', 4.5, 'words on the quiet field'], ['--text-quiet', '--surface', 4.5, 'the hosted column'],
  ['--on-plate', '--plate', 4.5, 'words on a plate'], ['--button-text', '--button-ground', 4.5, 'a button at rest'], ['--button-text', '--button-over', 4.5, 'a button under the mouse'], ['--button-text', '--button-down', 4.5, 'a button pressed'],
  ['--focus', '--ground', 3, 'the ring of the keyboard'], ['--focus', '--surface', 3, 'the same on the quiet field'],
  ['--plate', '--ground', 0, 'a plate on the page, a bare shape in it'], ['--sheet', '--plate', 0, 'the sheet in the plate'], ['--sheet-stripe', '--plate', 0, 'its stripe in the plate'],
].map(([a, b, need, where]) => ({ a, b, need, where, r: THEMES.map((t) => { const r = ratio(resolve(t, a) ?? '#000000', resolve(t, b) ?? '#000000'); if (r < need) say(`${t}: ${a} on ${b} is ${r.toFixed(2)}, ${need} is needed`); return r }) }))
const low = Math.min(...PAIRS.filter((p) => p.need === 4.5).flatMap((p) => p.r))

// ---- the page
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const headOf = (at) => src.slice(src.lastIndexOf('<section', at)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)[1].replace(/<[^>]+>/g, '')
const picture = (name, at) => Object.entries(cuts[name]).map(([lay, c]) => {
  const [w, h] = c.size, id = `cut-${name}-${lay}`
  let back = `<path class="sh" d="${c.sheet}"/><path class="st" d="${c.stripe}"/>`
  if (c.late) back += `<path class="lt" d="${c.late}"/><path class="ls" d="${c.late_stripe}"/>`
  if (c.slide) back = `<clipPath id="${id}"><path d="${c.outline}"/></clipPath><g clip-path="url(#${id})"><g class="slip" style="--far:${c.slide}">${back}</g></g>`
  const words = c.words.map(([t, x, y, s, anchor, on]) => `<text class="${on}" x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" font-size="${s}"${anchor === 'start' ? '' : ` text-anchor="${anchor}"`}>${esc(t)}</text>`).join('')
  return `<svg class="pic ${lay}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Fractera | ${headOf(at)}">${back}<path class="pl" fill-rule="evenodd" d="${c.plate}"/>${words}</svg>`
}).join('\n    ')
const mini = cuts.mini.d
const symbol = `<svg class="sym" aria-hidden="true"><symbol id="mini" viewBox="0 0 ${mini.size.join(' ')}"><path class="sh" d="${mini.sheet}"/><path class="st" d="${mini.stripe}"/><path class="pl" fill-rule="evenodd" d="${mini.plate}"/></symbol></svg>`
const SHOWN = ['--ground', '--text', '--plate', '--sheet', '--sheet-stripe', '--accent', '--corner']
const panel = (id) => { const t = THEMES.find((q) => q.toLowerCase() === id); return `<div class="panel as-${id}"><h3>${t}</h3><svg viewBox="0 0 ${mini.size.join(' ')}" width="${mini.size[0]}" height="${mini.size[1]}" role="img" aria-label="Fractera | Open code. The plate in the theme ${t}"><use href="#mini"/></svg><dl>${SHOWN.map((k) => `<dt>${k.slice(2)}</dt><dd>${resolve(t, k)}</dd>`).join('')}</dl></div>` }
const mark = '<svg viewBox="0 0 38 38" width="38" height="38" aria-hidden="true"><path class="sh" d="M4 4H34V34H4Z"/><path class="st" d="M4 34L15.4 4H26.4L15 34ZM26 34L34 13V34Z"/><path class="pl" fill-rule="evenodd" d="M0 0H38V38H0ZM15 7V15H7V23H15V31H23V23H31V15H23V7Z"/></svg>'
const fill = { names: contract.length, weekday: cuts.true.weekday, day: cuts.true.day, month: cuts.true.month, year: cuts.true.year }
let html = src.replace(/\{\{panel (\w+)\}\}/g, (_, id) => panel(id)).replace('{{symbol}}', symbol).replace(/\{\{(\w+)\}\}/g, (m, k, at) => {
  if (cuts[k] && k !== 'mini' && k !== 'true') return picture(k, src.indexOf(m))
  if (!(k in fill)) say(`not filled: ${m}`)
  return fill[k]
}).replace(/<\/summary>/g, `${mark}</summary>`)
for (const k of Object.keys(cuts)) if (!['mini', 'true'].includes(k) && !src.includes(`{{${k}}}`)) say(`the drawing «${k}» is not on the page`)
// the holes are the same to the pixel in every theme: each plate stands once in the page, and no theme sets anything but names (above)
const outlines = [...html.matchAll(/class="pl" fill-rule="evenodd" d="([^"]+)"/g)].map((m) => m[1]).filter((d) => !d.startsWith('M0 0H38'))
if (new Set(outlines).size !== outlines.length || outlines.length !== cuts.true.drawings) say(`${outlines.length} plates on the page, ${cuts.true.drawings} in the list`)

// ---- the words of the landing, one for one
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
const many = (re) => (src.match(re) ?? []).length
if (many(/<details/g) !== 7 || many(/scope="row"/g) !== 6 || many(/<li>/g) !== 9) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="THEMES.md"') || many(/type="radio"/g) !== 3 || !/id="theme-day"[^>]*checked/.test(src)) say('the scene, the three radios or the link to THEMES.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
if (!cuts.night.d.words.some(([t]) => t === '23:40') || !src.includes('four o’clock')) say('an hour in the words is not on the drawing')

// ---- tables keep their roles when a phone lays them out as rows
html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))

// ---- the spare faces, until our font arrives (fallback.py)
const LOCAL = { text: { Arial: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], Roboto: ['Roboto', 'Roboto Regular', 'Roboto-Regular'] }, big: { Arial: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], Roboto: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const RANGE = { text: '100 500', mid: '501 700', big: '701 1000' }
const spare = existsSync(join(HERE, 'fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (spare.length !== 6) say(`${spare.length} spare faces instead of 6`)
const faces = spare.map((s) => `@font-face{font-family:"Sofia Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.cut === 'text' ? 'text' : 'big'][s.device].map((q) => `local("${q}")`).join(',')};font-weight:${RANGE[s.cut]};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/;?\n?}/g, '}').trim()
html = html.replace('/*css*/', () => small(`${sheet}\n${faces}\n${css}`)).replace('/*js*/', () => js.trim())

// ---- THEMES.md
const cell = (t, k) => { const to = pointer(themes[t].names.get(k) ?? ''); return to ? `\`${resolve(t, k)}\` ${to.replace(/^--(paint|round)-/, '')}` : `\`${themes[t].names.get(k)}\`` }
const two = (a, b) => ratio(a, b).toFixed(2)
const md = {
  names: contract.length, paints: paints.names.size, parts: parts.names.size, pairs: PAIRS.filter((p) => p.need === 4.5).length, low: low.toFixed(2), drawings: cuts.true.drawings,
  contract: contract.map((k) => `| \`${k.slice(2)}\` | ${THEMES.map((t) => cell(t, k)).join(' | ')} |`).join('\n'),
  partlist: [...parts.names].map(([k, v]) => `| \`${k.slice(2)}\` | \`${pointer(v)?.slice(2)}\` |`).join('\n'),
  contrast: PAIRS.map((p) => `| ${p.where} | \`${p.a.slice(2)}\` / \`${p.b.slice(2)}\` | ${p.r.map((r) => r.toFixed(2)).join(' | ')} | ${p.need || 'not text: told by shape and hue'} |`).join('\n'),
  subtle: two('#94a3b8', '#ffffff'), whitelight: two('#ffffff', '#3b82f6'), whitedark: two('#ffffff', '#60a5fa'), whitehover: two('#ffffff', '#93c5fd'), gray: two('#a3a3a3', '#ffffff'),
}
const doc = read('themes.md').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in md)) say(`THEMES.md: no ${k}`); return md[k] })

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) { for (const [file, now] of [[OUT, html], [MD, doc]]) if (!existsSync(file) || same(readFileSync(file, 'utf8')) !== same(now)) say(`${file.split('/').pop()} is stale`) }
else if (!problems.length || process.argv.includes('--draft')) { writeFileSync(OUT, html); writeFileSync(MD, doc) }
console.log(`${contract.length} names × 3 themes, ${paints.names.size} paints, ${parts.names.size} names of parts, ${cuts.true.drawings} plates, ${words} words, lowest text contrast ${low.toFixed(2)}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===THEMES_FAILED===' : '===THEMES_OK===')
process.exit(problems.length ? 1 : 0)
