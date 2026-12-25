// node public/web-design-guidelines/ticks/build.mjs [--check] [--draft] : list.mjs + page.html + page.css + yes.js + ../REVIEW.md → index.html.
// It refuses: a wrong tick (ticks.mjs), a heading of the landing that is not there word for word, a pair of colours under 4.5 : 1, a gradient, a shadow,
// a raw colour outside the first rule, words inside a drawing, a size under 13 px, a number of the review that REVIEW.md does not hold, a line of the
// review on the page that is not in its first answer or was not mended, and (--check) a stale file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { DAY, LIST } from './list.mjs'
import { count, nights, pictures, problems, waiting } from './ticks.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8')
const check = process.argv.includes('--check'), draft = process.argv.includes('--draft')
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), say = (t) => problems.push(t)
const review = existsSync(at('../REVIEW.md')) ? read('../REVIEW.md') : ''

// ---- the drawings: paths only, no words
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const headOf = (i) => src.slice(src.lastIndexOf('<section', i)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)[1].replace(/<[^>]+>/g, '')
const n = (v) => +v.toFixed(2)
const shape = ([c, d]) => (c === 'go' ? `<g transform="translate(${n(d.x)} ${n(d.y)}) rotate(${d.turn})"><g class="go"><path d="M-1 0H${n(d.w)}V${d.h}H-1Z"/></g></g>` : `<path class="${c}" d="${d}"/>`)
const join1 = (parts) => parts.reduce((o, [c, d]) => { const l = o.at(-1); if (l && l[0] === c && typeof d === 'string') l[1] += d; else o.push([c, d]); return o }, []).map(shape).join('')
const svg = (cls, p, attrs) => `<svg class="${cls}" viewBox="0 0 ${p.W} ${p.H}" width="${p.W}" height="${p.H}" ${attrs}>${join1(p.parts)}</svg>`
const pic = (name, i) => { const looks = Object.entries(pictures[name] ?? {}); if (!looks.length) say(`no drawing ${name}`); return looks.map(([l, p]) => svg(looks.length === 1 ? 'pic' : `pic ${l}`, p, `role="img" aria-label="Fractera | ${headOf(i)}"`)).join('') }
const HOLD = { l: '0%', m: '-50%', r: '-100%' }
const tag = (name, key) => {
  const one = (l, x) => { const p = pictures[name][l], w = p?.words[key]; return w ? `--${x}x:${n((w[2] / p.W) * 100)};--${x}y:${n((w[3] / p.H) * 100)};--${x}z:${n((w[1] / (l === 'd' ? 1440 : 390)) * 100)};--${x}hold:${HOLD[w[4]]}` : `--${x}hide:1` }
  if (!pictures[name].d.words[key]) say(`no place for ${name} ${key}`)
  return `${pictures[name].m && !pictures[name].m.words[key] ? ' data-far' : ''} style="${one('d', '')};${one('m', 'm')}"`
}

// ---- the review, counted from REVIEW.md
const part = (h) => review.split(`<!-- ${h} -->`)[1]?.split('<!-- end -->')[0] ?? '', numbered = (h) => part(h).split('\n').filter((l) => /^- \d+: /.test(l))
const firstAnswer = part('first').split('\n').filter((l) => /^[\w/.-]+:\d+ - /.test(l)), mended = numbered('mended'), left = numbered('left')
const rules = part('rules').split('\n').filter((l) => /^\| \d+ \|/.test(l))
if (!draft || review) {
  if (!firstAnswer.length) say('REVIEW.md has no first answer')
  if (mended.length + left.length !== firstAnswer.length) say(`REVIEW.md: ${firstAnswer.length} findings, ${mended.length} mended, ${left.length} left`)
  const all = [...mended, ...left].map((l) => +l.match(/\d+/)[0]).sort((a, b) => a - b)
  if (all.some((v, i) => v !== i + 1)) say('REVIEW.md: a finding is neither mended nor left')
  if (part('second').split('\n').filter((l) => /^[\w/.-]+:\d+ - /.test(l)).length !== left.length) say('REVIEW.md: the second answer is not what was left')
  for (const l of part('second').split('\n').filter((q) => /^[\w/.-]+:\d+ - /.test(q))) { const [, file, no] = l.match(/^ticks\/([\w.]+):(\d+)/), quoted = l.match(/"([^"]+)"/)?.[1]; if (quoted && !read(file).split('\n')[no - 1]?.includes(quoted)) say(`REVIEW.md: «${quoted}» is not on ${file}:${no}`) }
  rules.forEach((l, i) => { if (+l.match(/\d+/)[0] !== i + 1) say(`REVIEW.md: rule ${i + 1} is out of its row`) })
}
const SHOWN = [...(review.match(/<!-- shown: (.*?) -->/)?.[1] ?? '').matchAll(/\d+/g)].map((m) => +m[0])
if (review && SHOWN.length !== 4) say('four lines of the review stand on the page')
const lines = SHOWN.map((no, i) => {
  const l = firstAnswer[no - 1], [, where, what] = l?.match(/^(\S+:\d+) - (.+)$/) ?? []
  if (!l || !mended.some((m) => m.startsWith(`- ${no}: `))) say(`line ${no} of the review was not mended`)
  return `<li>${svg('pic', pictures[`line${i + 1}`].d, 'aria-hidden="true"')}<b translate="no">${where?.split('/').pop()}</b><span>${(what ?? '').replace(/`/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></li>`
}).join('\n    ')

// ---- the page
const when = new Date(Date.UTC(DAY.year, DAY.month - 1, DAY.day)), name = (o) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' }).format(when)
// the hours are said as they are drawn
const hours = LIST.night.d.ticks[0].hours, clock = (t) => { const [h, m] = t.split(':').map(Number); return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(DAY.year, 0, 1, h, m)) }
if (LIST.night.m.ticks[0].hours.join() !== hours.join()) say('a phone has another night')
const fill = { day: DAY.day, month: name({ month: 'long' }), year: DAY.year, weekday: name({ weekday: 'long' }), rules: rules.length, findings: firstAnswer.length, mends: mended.length, lines, from: clock(hours[0]), to: clock(hours[2]) }
const shown = new Set(['sign', 'line1', 'line2', 'line3', 'line4'])
let html = src.replace(/\{\{pic (\w+)\}\}/g, (m, k) => { shown.add(k); return pic(k, src.indexOf(m)) })
  .replace(/\{\{tag (\w+) (\w+)\}\}/g, (_, a, b) => tag(a, b)).replace(/\{\{w (\d)\}\}/g, (_, i) => ` style="--w:${pictures[`job${i}`].d.W}"`)
  .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
  .replace(/<\/summary>/g, `${svg('sign', pictures.sign.d, 'aria-hidden="true"')}</summary>`)
for (const k of Object.keys(pictures)) if (!shown.has(k)) say(`the drawing «${k}» is not on the page`)
if (/<text\b/.test(html)) say('words stand inside a drawing')
const jobs = [1, 2, 3, 4, 5, 6].reduce((s, i) => s + pictures[`job${i}`].d.W, 0)
if (jobs !== 1440) say(`the six jobs are ${jobs} wide, not 1440`)

// ---- the words of the landing, one for one
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
const many = (re) => (src.match(re) ?? []).length
if (many(/<details/g) !== 7 || many(/scope="row"/g) !== 6 || many(/<li\{\{w \d\}\}>/g) !== 6 || many(/\{\{pic step\d\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="REVIEW.md"')) say('the scene or the link to REVIEW.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
if (waiting.join() !== 'hero,job3,job6,asks,step2') say(`other ticks wait: ${waiting}`)

// ---- colours
const C = Object.fromEntries([...css.matchAll(/--(bottle|cream|lime|dusk|moss):(#\w{6})/g)].map((m) => [m[1], m[2]]))
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
export const PAIRS = [['cream', 'bottle', 'words on the page'], ['bottle', 'cream', 'words on the section turned round, a button under the mouse'], ['bottle', 'lime', 'words on a full stroke and on a button'], ['lime', 'bottle', 'full strokes'], ['dusk', 'bottle', 'the night']].map(([a, b, where]) => ({ a: C[a], b: C[b], where, r: ratio(C[a], C[b]) }))
for (const p of PAIRS) if (p.r < 4.5) say(`${p.where}: ${p.r.toFixed(2)}`)
const rest = css.replace(/^:root\{[\s\S]*?\n\}/m, '')
if (/#[0-9a-f]{3,8}\b(?![^{}]*\{)|\brgba?\(/i.test(rest.replace(/#[\w-]+(?=[^{}]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(/.test(css)) say('page.css: a gradient, a shadow or a blur')
for (const m of css.matchAll(/font-size:(?:max\(|clamp\()?(\d+(?:\.\d+)?)px/g)) if (+m[1] < 13) say(`page.css: ${m[1]} px`)

// ---- tables keep their roles when a phone lays them out as rows
html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))

// ---- names stay names when a browser translates the page; in a button and in a question the whole label is one piece, so that its spaces stay
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/, body = html.indexOf('<body>')
html = html.slice(0, body) + html.slice(body)
  .replace(/(<(?:a|button)\b[^>]*class="btn[^>]*>|<summary>)([^<]+)(?=<)/g, (m, open, text) => (NAMES.test(text) ? `${open}<span>${text}</span>` : m))
  .replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`)
if (!css.includes(`--bottle:${src.match(/theme-color" content="(#\w+)"/)?.[1]}`)) say('the colour of the browser is not the ground of the page')

// ---- the spare faces, until our font arrives (fallback.py)
const spare = existsSync(at('fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (!draft && spare.length !== 6) say(`${spare.length} spare faces instead of 6`)
const LOCAL = { text: { Arial: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], Roboto: ['Roboto', 'Roboto Regular', 'Roboto-Regular'] }, big: { Arial: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], Roboto: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Bricolage Spare${s.cut === 'head' ? ' Head' : ''}${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.cut === 'text' ? 'text' : 'big'][s.device].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '200 600' : '601 800'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
html = html.replace('/*css*/', () => small(`${faces}\n${css}`)).replace('/*js*/', () => js.trim())

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) { if (same(readFileSync(at('../index.html'), 'utf8')) !== same(html)) say('index.html is stale') } else if (!problems.length || draft) writeFileSync(at('../index.html'), html)
console.log(`${count} ticks, ${Object.keys(pictures).length} pictures, ${nights['night d'].marks} hours, ${words} words, ${rules.length} rules, ${firstAnswer.length} findings, ${mended.length} mended; ${PAIRS.map((p) => `${p.where} ${p.r.toFixed(2)}`).join(', ')}; ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
