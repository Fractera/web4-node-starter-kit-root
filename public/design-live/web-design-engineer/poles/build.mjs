// node public/web-design-engineer/poles/build.mjs [--check] [--draft] : list.mjs + page.html + page.css + yes.js + critique.md
// → index.html and CRITIQUE.md. It refuses: a wrong barrier (poles.mjs), a heading of the landing that is not there word for word, a pair of
// colours that is too pale, a gradient, a shadow, a round corner, a raw colour, a size under 13 px, a number of the critique that does not add
// up, a line on the page that the critique does not hold, and (--check) a stale file. --draft writes the page before the critique exists.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { DAY, LIST } from './list.mjs'
import { count, dials, jobs, nights, pictures, problems } from './poles.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8')
const check = process.argv.includes('--check'), draft = process.argv.includes('--draft')
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), md = read('critique.md'), say = (t) => problems.push(t)
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const n = (v) => +(+v).toFixed(2)

// ---- the drawings: paths only, no words
const headOf = (i) => plain(src.slice(src.lastIndexOf('<section', i)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)[1])
const svg = (cls, inner, box, label, style = '') => `<svg class="${cls}"${style ? ` style="${style}"` : ''} viewBox="${box.map((v) => n(v)).join(' ')}" width="${n(box[2])}" height="${n(box[3])}" ${label ? `role="img" aria-label="Fractera | ${label}"` : 'aria-hidden="true"'}>${inner}</svg>`
const pic = (name, i) => { const looks = Object.entries(pictures[name] ?? {}); if (!looks.length) say(`no drawing ${name}`); return looks.map(([l, p]) => svg(looks.length === 1 ? 'pic' : `pic ${l}`, p.inner, [0, 0, p.W, p.H], headOf(i))).join('') }
const job = (no) => { const j = jobs[no - 1], H = LIST.jobs.height, label = headOf(src.indexOf('id="t-jobs"')); return svg('pic d', j.road(0, j.w) + j.things, [0, 0, j.w, H], label) + svg('pic m', j.road(j.x - 144, j.x + 144) + j.things, [j.x - 144, 0, 288, H], label, `--cut:${n(((j.top - 8) / 288) * 100)}`) }
const HOLD = { l: '0%', m: '-50%', r: '-100%' }
const tag = (name, key) => {
  const one = (l, x) => { const p = pictures[name][l], w = p.words[key]; return `--${x}x:${n((w[2] / p.W) * 100)};--${x}y:${n((w[3] / p.H) * 100)};--${x}z:${n((w[1] / (l === 'd' ? 1440 : 390)) * 100)};--${x}hold:${HOLD[w[4]]}` }
  if (!pictures[name]?.d.words[key]) { say(`no place for ${name} ${key}`); return '' }
  return ` style="${one('d', '')};${one('m', 'm')}"`
}
const out = () => { const [d, m] = ['d', 'm'].map((l) => { const c = LIST.last[l], b = c.barriers[0], a = (b.a * Math.PI) / 180; return [((b.at[0] - b.weight[2] * Math.cos(a)) / c.size[0]) * 100, ((b.at[1] + b.weight[2] * Math.sin(a)) / c.size[1]) * 100] }); return ` style="--x:${n(d[0])};--y:${n(d[1])};--mx:${n(m[0])};--my:${n(m[1])}"` }

// ---- the critique: every number of the page is read out of it
const DIALS = [['visual-variance', 'Visual variance'], ['motion-intensity', 'Motion'], ['information-density', 'Information density'], ['asset-dependence', 'Dependence on pictures'], ['brand-fidelity', 'Fidelity to the brand']]
const values = DIALS.map(([k, name]) => { const v = +(md.match(new RegExp(`^  ${k}: (\\d+)$`, 'm'))?.[1] ?? 0); if (v < 1 || v > 10) say(`no dial ${k}`); if (!md.includes(`| ${name} | ${v} |`)) say(`the table of the dials says something else about ${name}`); return v })
if (new Set(values).size !== 5) say('two dials have one angle')
const SIDES = ['Philosophy alignment', 'Visual hierarchy', 'Craft quality', 'Functionality', 'Originality']
const critiques = md.split(/^## Design Critique.*$/m).slice(1).map((part, i) => {
  const own = SIDES.map((s) => +(part.match(new RegExp(`^- ${s}: (\\d+(?:\\.\\d)?) / 10`, 'm'))?.[1] ?? NaN)), overall = +(part.match(/\*\*Overall: (\d+\.\d) \/ 10\*\*/)?.[1] ?? NaN), mean = own.reduce((a, b) => a + b, 0) / 5
  if (own.some(Number.isNaN)) say(`critique ${i + 1}: a dimension has no score`)
  if (Math.abs(mean - overall) > 0.051) say(`critique ${i + 1}: the overall score ${overall} is not the mean ${mean.toFixed(1)}`)
  return { overall, found: (part.split(/^## /m)[0].match(/^\*\*\d+\. .+\*\* — /gm) ?? []).length }
})
if (!draft && critiques.length !== 2) say(`${critiques.length} critiques instead of two`)
const line = md.match(/^> On the page: (.+)$/m)?.[1] ?? ''
if (!draft && (!line || md.split(line).length < 3)) say('the line on the page is not a line of the critique')
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven']

// ---- colours by their job
const C = Object.fromEntries([...css.matchAll(/--(yellow|navy|white|red|slate|night):(#\w{6})/g)].map((m) => [m[1], m[2]]))
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [['navy', 'yellow', 'words on the page', 4.5], ['yellow', 'navy', 'words on a button and in the dark section', 4.5], ['white', 'slate', 'words on the road', 4.5], ['white', 'night', 'words in the night', 4.5], ['navy', 'white', 'words on a thing behind a pole', 4.5], ['red', 'yellow', 'a red stripe on the page', 3], ['red', 'white', 'a red stripe beside a white one', 3], ['slate', 'yellow', 'the road on the page', 3]].map(([a, b, where, need]) => { const r = ratio(C[a], C[b]); if (r < need) say(`${where}: ${r.toFixed(2)}`); return { a: C[a], b: C[b], where, need, r } })
if (!css.includes(`--yellow:${src.match(/theme-color" content="(#\w+)"/)?.[1]}`)) say('the colour of the browser is not the ground of the page')
if (/#[0-9a-f]{3,8}\b|\brgba?\(/i.test(css.replace(/^:root\{[\s\S]*?\n\}/m, '').replace(/#[\w-]+(?=[^{}]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|radius/.test(css)) say('page.css: a gradient, a shadow, a blur or a round corner')
for (const m of css.matchAll(/font-size:(?:max\(|clamp\()?(\d+(?:\.\d+)?)px/g)) if (+m[1] < 13) say(`page.css: ${m[1]} px`)
for (const [, d] of css.slice(0, css.indexOf('@media (max-width:1240px)')).matchAll(/(?:^|[;{])((?:margin|padding|gap|column-gap|row-gap)[\w-]*:[^;}]+)/gm)) for (const [, v] of d.matchAll(/(?<![\w.*])(\d+(?:\.\d+)?)px/g)) if (+v % 8) say(`page.css: ${v} px is not a step of 8 (${d})`)
if ((css.match(/var\(--red\)/g) ?? []).length !== 1) say('page.css: red stands somewhere else than on the stripes')

// ---- the page
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = existsSync(at('fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (!draft && spare.length !== 6) say(`${spare.length} spare faces instead of 6`)
const LOCAL = { text: { Arial: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], Roboto: ['Roboto', 'Roboto Regular', 'Roboto-Regular'] }, big: { Arial: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], Roboto: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Geologica Spare${s.cut === 'head' ? ' Head' : ''}${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.cut === 'text' ? 'text' : 'big'][s.device].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 900'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const body = html.indexOf('<body>'); return html.slice(0, body) + html.slice(body).replace(/(<(?:a|button)\b[^>]*class="(?:btn|yes)[^>]*>|<summary>)([^<]+)(?=<)/g, (m, open, text) => (NAMES.test(text) ? `${open}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }

const when = new Date(Date.UTC(DAY.year, DAY.month - 1, DAY.day)), name = (o) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' }).format(when)
const clock = (t) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(2026, 0, 2) + Math.round(t * 60) * 60000)
const fill = { day: DAY.day, month: name({ month: 'long' }), year: DAY.year, weekday: name({ weekday: 'long' }), from: clock(nights.d.from), to: clock(nights.d.to), line, found: WORDS[critiques[0]?.found] ?? '', before: critiques[0]?.overall ?? '', after: critiques[1]?.overall ?? '',
  hero: pic('hero', src.indexOf('{{hero}}')), dials: dials(values).map((d, i) => `<li>${svg('pic', d.inner, [0, 0, d.W, d.H], '')}<b>${values[i]}</b><h3>${DIALS[i][1]}</h3></li>`).join('\n    ') }
if (nights.m.marks !== nights.d.marks) say('a phone has another night')
if (!draft && !(critiques[0].found > 0 && critiques[0].found <= 7)) say(`${critiques[0].found} things to mend: the skill allows one to seven`)
const shown = new Set(['sign', 'hero'])
let html = src.replace(/\{\{pic (\w+)\}\}/g, (m, k) => { shown.add(k); return pic(k, src.indexOf(m)) }).replace(/\{\{job (\d)\}\}/g, (_, i) => job(+i))
  .replace(/\{\{tag (\w+) (\w+)\}\}/g, (_, a, b) => tag(a, b)).replace(/\{\{w (\d)\}\}/g, (_, i) => ` style="--w:${LIST.jobs.widths[i - 1]}"`)
  .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
  .replace('<a class="yes out"', () => `<a class="yes out"${out()}`)
  .replace(/<\/summary>/g, () => `${svg('icon', pictures.sign.d.inner, [0, 0, 44, 44])}</summary>`)
for (const k of Object.keys(pictures)) if (!shown.has(k)) say(`the drawing «${k}» is not on the page`)
if (/<text\b/.test(html)) say('words stand inside a drawing')
if (LIST.jobs.widths.reduce((a, b) => a + b, 0) !== 1440) say('the six jobs are not as wide as the window')

// ---- the words of the landing, one for one
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
const many = (re) => (src.match(re) ?? []).length
if (many(/<details/g) !== 7 || many(/scope="row"/g) !== 6 || many(/<li\{\{w \d\}\}>/g) !== 6 || many(/\{\{pic step\d\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="CRITIQUE.md"')) say('the scene or the link to CRITIQUE.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
if (!js.includes('It goes out to your channel now.')) say('the answer after «Yes» is missing')

html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
html = named(html).replace('/*css*/', () => small(`${faces}\n${css}`)).replace('/*js*/', () => js.trim())

const doc = md.replace('{{contrast}}', PAIRS.map((p) => `| ${p.where} | \`${p.a}\` on \`${p.b}\` | ${p.r.toFixed(2)} | ${p.need} |`).join('\n')).replace('{{barriers}}', count)
const words = plain(html.slice(html.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const files = [['../index.html', html], ['../CRITIQUE.md', doc]]
if (check) { for (const [p, now] of files) if (!existsSync(at(p)) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) } else if (!problems.length || draft) for (const [p, now] of files) writeFileSync(at(p), now)
console.log(`${count} barriers, ${Object.keys(pictures).length + 2} pictures, ${nights.d.marks} hours, ${words} words, lowest text contrast ${Math.min(...PAIRS.filter((p) => p.need === 4.5).map((p) => p.r)).toFixed(2)}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
