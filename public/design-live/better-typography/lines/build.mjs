// node public/better-typography/lines/build.mjs [--check] [--draft] : list.mjs + page.html + page.css + yes.js + type.md + measured.json
// → index.html and TYPE.md. It refuses: a waiting line that ends with a full stop, a finished one that has a caret, a list and a page that differ,
// a heading of the landing that is not there word for word, a pale pair of colours, a gradient, a shadow, a raw colour, a size outside the scale,
// a measured page that is not this page, a line of running text over 75 characters, a big sign that crosses a word or comes nearer than 28 px,
// a number that does not add up, and (--check) a stale file. --draft writes the page before the report exists.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { HOURS, LINES, NEAR, SIGNS, WINDOWS } from './list.mjs'
import * as list from './list.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8')
const check = process.argv.includes('--check'), draft = process.argv.includes('--draft'), problems = [], say = (t) => problems.push(t)
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), md = existsSync(at('type.md')) ? read('type.md') : ''
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const many = (s, re) => (s.match(re) ?? []).length

// ---- the lines
const CARET = '<i class="caret" aria-hidden="true"></i>', shown = new Set()
function line(id) {
  const l = LINES[id]
  if (!l) { say(`no line ${id}`); return '' }
  shown.add(id)
  if (/\.$/.test(l.text)) say(`${id}: the full stop belongs to its end, not to its words`)
  if (l.end === 'caret' && /\.[”"]?$/.test(l.text)) say(`${id} waits and ends with a full stop`)
  const stop = l.end === 'stop' && !/\.”$/.test(l.text) ? '.' : '', i = l.text.lastIndexOf(' ') + 1
  const words = l.end === 'caret' ? `${l.text.slice(0, i)}<span class="nb">${l.text.slice(i)}${id === 'ask' ? '<span class="typed" id="typed"></span>' : ''}${CARET}</span>` : l.text + stop
  return `<span class="ln ${l.step === 'request' || l.step === 'sign' ? '' : `s-${l.step} `}w${l.weight / 100}"${id === 'ask' ? ' id="ask"' : ''} data-line="${id}">${words}</span>`
}

// ---- the report: the numbers of the page are counted from it
const reports = md.split(/^## \d+\. The (?:first|second) report.*$/m).slice(1).map((p) => p.split(/^## /m)[0])
const rows = reports.map((p) => [...p.matchAll(/^\| (HIGH|MEDIUM|LOW) \| (.+?) \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map((m) => ({ severity: m[1], where: m[2], before: m[3], after: m[4], why: m[5] })))
const verdict = reports.map((p) => p.match(/^\*\*«(\w+)»\*\*$/m)?.[1])
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const by = (r, s) => r.filter((x) => x.severity === s).length
if (!draft) {
  if (rows.length !== 2 || !rows[0].length) say('two reports are needed')
  rows.forEach((r, i) => { const high = r.some((x) => x.severity === 'HIGH'); if (!verdict[i] || (verdict[i] === 'Approve') === high) say(`report ${i + 1} ends with ${verdict[i]}, its rows ${high ? 'hold' : 'hold no'} HIGH`) })
}
const RUN = list.RUN ?? []
const cell = (s) => plain(s.replace(/`/g, ''))
const run = RUN.map((x) => {
  const row = rows[0]?.find((r) => r.where.includes(x.row))
  if (!row) { say(`the first report has no row ${x.row}`); return '' }
  const side = (name, style, note, i) => `<div><p class="sample${x.wide ? ' long' : ''}" aria-hidden="true" style="${style}">${x.sample.replace('DATE', x.date?.[i] ?? '')}</p><p class="t-caption">${name}: ${note}</p></div>`
  return `<li><h3>${x.title}</h3><p class="t-body">${row.severity}. ${x.why}</p><div class="sides">${side('Before', x.before, x.beforeNote, 0)}${side('After', x.after, x.afterNote, 1)}</div></li>`
})
const told = draft || !rows[0] ? 'This page can be checked too: every size on it stands in one list.'
  : `This page can be checked too. The skill that set its type also reviewed it: the first report found ${WORDS[rows[0].length]} things, ${WORDS[by(rows[0], 'HIGH')]} of them high. The second found ${WORDS[rows[1].length]}. The same agent set the page and judged it.`

// ---- colours
const C = Object.fromEntries([...css.matchAll(/--(peach|wine|night|blue|white|light):(#\w{6})/g)].map((m) => [m[1], m[2]]))
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [['wine', 'peach', 'words on the page'], ['blue', 'peach', 'the word Yes and the caret on the page'], ['white', 'blue', 'words on a call'], ['peach', 'wine', 'words at home'], ['light', 'wine', 'the light blue at home'], ['peach', 'night', 'words in the night'], ['light', 'night', 'the caret in the night'], ['white', 'wine', 'words on a pressed call']].map(([a, b, where]) => { const r = ratio(C[a], C[b]); if (r < 4.5) say(`${where}: ${r.toFixed(2)}`); return { a: C[a], b: C[b], where, r } })
if (!css.includes(`--peach:${src.match(/theme-color" content="(#\w+)"/)?.[1]}`)) say('the colour of the browser is not the ground')
if (/#[0-9a-f]{3,8}\b|\brgba?\(/i.test(css.replace(/^:root\{[\s\S]*?\n\}/m, '').replace(/#[\w-]+(?=[^{}]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|radius|@keyframes/.test(css)) say('page.css: a gradient, a shadow, a blur, a round corner or an animation')
if (/letter-spacing:-?[\d.]+px|line-height:[\d.]+(?:px|rem)|font-variation-settings|font-size:[\d.]+px/.test(css)) say('page.css: a value the skill refuses')

// ---- the page
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = existsSync(at('fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (!draft && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Times: { text: ['Times New Roman', 'TimesNewRomanPSMT', 'Liberation Serif'], big: ['Times New Roman Bold', 'TimesNewRomanPS-BoldMT', 'Liberation Serif Bold'] }, Noto: { text: ['Noto Serif', 'NotoSerif', 'Noto Serif Regular', 'NotoSerif-Regular'], big: ['Noto Serif Bold', 'NotoSerif-Bold'] } }
const faces = spare.map((s) => `@font-face{font-family:"Piazzolla Spare${s.device === 'Times' ? '' : ' Noto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 900'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<(?:a|button)\b[^>]*class="(?:btn|yes)[^>]*>|<summary>)([^<]+)(?=<)/g, (m, open, text) => (NAMES.test(text) || open.startsWith('<a') || open.includes('"btn') ? `${open}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const fill = { ask: line('ask'), hours: HOURS.map((h, i) => `<span style="font-weight:${(i + 1) * 100}">${h}</span>`).join(' '), run: run.length ? `<ol class="run" role="list">${run.join('')}</ol>` : '', told }
if (HOURS.length !== 9) say('nine hours, nine weights')
let html = src.replace(/\{\{line (\w+)\}\}/g, (_, id) => line(id)).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
for (const id of Object.keys(LINES)) if (!shown.has(id)) say(`the line ${id} is not on the page`)
for (const id of Object.keys(SIGNS)) if (!html.includes(`data-sign="${id}">${SIGNS[id].text}<`)) say(`the sign ${id} is not on the page`)

// ---- the words of the landing, one for one
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(src, /\{\{line job\d\}\}/g) !== 6 || many(src, /\{\{line step\d\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (Object.entries(LINES).filter(([k, l]) => /^job/.test(k) && l.end === 'caret').map(([k]) => k).join() !== 'job3,job6') say('posting and paying wait, the other four are done')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="TYPE.md"')) say('the scene or the link to TYPE.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
if (/\.\.\.|--(?!>)|"[A-Z][^"<>]*"(?=<)/.test(plain(html.slice(html.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, '')))) say('a keyboard stand-in for a sign of punctuation')

html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row"/g, '<th scope="row" role="rowheader"').replace(/<th scope="col"/g, '<th scope="col" role="columnheader"').replace(/<td(?=[ >])/g, '<td role="cell"'))
html = named(html).replace('/*css*/', () => small(`${faces}\n${css}`)).replace('/*js*/', () => js.trim())
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(html).replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the finished page, measured in a browser by measure.mjs
const got = existsSync(at('measured.json')) ? JSON.parse(read('measured.json')) : null
let doc = md
if (!draft) {
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else {
    for (const p of got.problems) say(p)
    if (got.windows.length !== WINDOWS.length) say('not every window was measured')
    const px = (v) => String(+(+v).toFixed(1))
    const R = got.roles.map((r) => `| ${r.name} | ${r.what} | ${px(r.phone.min)}${r.phone.max !== r.phone.min ? `–${px(r.phone.max)}` : ''} | ${px(r.desk.min)}${r.desk.max !== r.desk.min ? `–${px(r.desk.max)}` : ''} | ${r.lh.join(', ')} | ${r.weights.join(', ')} | ${r.ls.join(', ')} | ${r.phone.chars || 'none'} / ${r.desk.chars || 'none'} |`).join('\n')
    const L = Object.entries(LINES).map(([id, l]) => `| ${l.text}${l.end === 'stop' && !/\.”$/.test(l.text) ? '.' : ''} | ${got.lines[id].size} | ${l.weight} | ${got.lines[id].width} | ${l.end === 'stop' ? 'a full stop' : 'the caret'} |`).join('\n')
    const S = got.signs.map((s) => `| ${s.text} | ${s.w} × ${s.h} | ${s.near} |`).join('\n')
    const put = { scale: R, lines: L, signs: S, near: NEAR, windows: WINDOWS.map((w) => w[0]).join(', '), longest: got.longest.chars, contrast: PAIRS.map((p) => `| ${p.where} | \`${p.a}\` on \`${p.b}\` | ${p.r.toFixed(2)} |`).join('\n'), first: rows[0].length, high: by(rows[0], 'HIGH'), medium: by(rows[0], 'MEDIUM'), low: by(rows[0], 'LOW'), second: rows[1].length, press: got.press }
    doc = doc.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in put)) say(`TYPE.md: not filled ${m}`); return put[k] })
  }
}
const words = plain(html.slice(html.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const files = [['../index.html', html], ...(draft ? [] : [['../TYPE.md', doc]])]
const only = process.argv.includes('--page')
if (check) { for (const [p, now] of files) if (!existsSync(at(p)) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (draft || only || !problems.length) { if (!(only && p.endsWith('.md'))) writeFileSync(at(p), now) }
console.log(`${Object.keys(LINES).length} lines, ${Object.keys(SIGNS).length} signs, ${words} words, lowest contrast ${Math.min(...PAIRS.map((p) => p.r)).toFixed(2)}, ${Math.round(html.length / 1024)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
