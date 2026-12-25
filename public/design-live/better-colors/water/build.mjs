// node public/better-colors/water/build.mjs [--check] [--draft] [--page]: ramps.mjs + list.mjs + page.html + page.css + yes.js + color.md + measured.json
// → index.html and COLOR.md. It refuses: a wrong vessel (vessels.mjs), a broken ramp, a step nobody uses, a value of the first layer inside the page,
// a token outside its job, a gradient, a shadow, a raw colour, a heading of the landing that is not there word for word, a measured page that is not
// this page, whatever measure.mjs found on it, a number of the report that does not add up, and (--check) a stale file.
// --draft writes the page before the report exists; --page writes the page alone, before it is measured.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { JOBS, NEAR, NOTES, OPENED, WINDOWS } from './list.mjs'
import * as list from './list.mjs'
import { RAMPS, WHITE, apca, broken, wcag } from './ramps.mjs'
import { count, dropPath, pictures, problems, tubes } from './vessels.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p))
const flag = (f) => process.argv.includes(f), check = flag('--check'), draft = flag('--draft'), say = (t) => problems.push(t)
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), md = has('color.md') ? read('color.md') : ''
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const n = (v) => +v.toFixed(2), many = (s, re) => (s.match(re) ?? []).length
broken().forEach(say)

// ---- the first layer: values, named by hue and step
const names = Object.entries(RAMPS).flatMap(([r, steps]) => Object.entries(steps).map(([k, v]) => ({ name: `--${r}-${k}`, ramp: r, k: +k, ...v })))
const first = names.map((v) => `${v.name}:${v.css};`).join('') + `--white:${WHITE.css};`
const roles = css.slice(css.indexOf('  /*ramps*/'), css.indexOf('*{box-sizing')), body = css.slice(css.indexOf('*{box-sizing'))
for (const v of names) if (!roles.includes(`var(${v.name})`)) say(`${v.name}: a step no job uses`)
if (/var\(--(?:ice|cherry|white)/.test(body)) say('page.css: a value of the first layer inside the page')
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(body.replace(/#[\w-]+(?=[^{}]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|radius|opacity|@keyframes/.test(css)) say('page.css: a gradient, a shadow, a blur, a round corner, a see-through colour or an animation')
const JOB = { color: /^text-/, background: /^(bg-(?!layer)|accent-solid)/, fill: /^(bg-layer-|accent-)/, stroke: /^border-/, border: /^(border-|separator)/, 'border-top': /^(border-|separator)/, 'border-bottom': /^(border-|separator)/, 'border-left': /^(border-|separator)/, outline: /^border-focus/ }
for (const [, prop, value] of body.matchAll(/([\w-]+):([^;{}]*var\(--color-[^;{}]*)/g)) for (const [, token] of value.matchAll(/var\(--color-([\w-]+)\)/g)) if (!JOB[prop]?.test(token)) say(`page.css: ${prop} takes --color-${token}, which has another job`)
for (const [, token] of roles.matchAll(/--color-([\w-]+):/g)) if (!body.includes(`var(--color-${token})`)) say(`--color-${token}: a job nobody has`)

// ---- the drawings
const shown = new Set(), VOID = 'aria-hidden="true"'
const svg = (p, cls) => p.svg.replace('<svg ', `<svg class="${cls}" `)
const head = (id) => { const p = pictures[id]; if (!p) { say(`no vessel ${id}`); return null } shown.add(id); return p }
function vessel(id) {
  const p = head(id); if (!p) return ''
  const words = (p.v.words ?? []).map((w, i) => `<span class="word${p.v.layers[i] >= 7 ? ' light' : ''}" style="--y:${n(((p.d.mids[i] + p.d.top) / p.d.H) * 100)};--z:${p.v.size};--my:${n(((p.m.mids[i] + p.m.top) / p.m.H) * 100)};--mz:${p.v.msize}">${w}</span>`).join('')
  return `<div class="v" data-vessel="${id}" data-state="${p.v.state}" style="--w:${n(p.d.W)}${p.m ? `;--mw:${n(p.m.W)}` : ''}">${svg(p.d, 'd')}${p.m ? svg(p.m, 'm') : ''}${words}</div>`
}
function fit(id) {
  const p = head(id); if (!p) return ''
  const d = p.d, w = p.v.weights ?? p.v.layers.map(() => 1), sum = w.reduce((a, b) => a + b, 0)
  return `<div class="v fit" data-vessel="${id}" data-state="${p.v.state}" style="--n:${n(sum)};--fill:${n((d.floor - d.y0) / d.h)};--from:${n(d.y0 / d.h)};--rows:${w.map((x) => `${x}fr`).join(' ')};--px:${n((d.pad / d.w) * 100)};--pt:${n((d.top / d.h) * 100)};--ph:${n((d.H / d.h) * 100)}">${svg(d, 'd')}`
}
const drop = `<svg viewBox="0 0 100 136" ${VOID}><path class="drop" d="${dropPath(50, 86, 50)}"/></svg>`
const notes = NOTES.map(([day, text, from], i) => { const light = pictures.memory.v.layers[i] >= 7 ? 'light' : '', time = `<time>${day.replace(' ', '&nbsp;')}</time>`; return i === OPENED ? `<li class="opened${light && ' light'}">${time}<b>${text}</b><small>${from}</small></li>` : `<li${light && ' class="light"'}>${time}<span>${text}</span><small>${from}</small></li>` }).join('')
const hours = `<ol class="tubes" role="list">${tubes.map((o) => `<li><div class="v" data-vessel="hour${o.i}" data-state="clear" style="--w:${n(o.d.W)};--mw:${n(o.m.W)}">${svg(o.d, 'd')}${svg(o.m, 'm')}</div>${o.t}</li>`).join('')}</ol>`
// the ramps shown as water; the number is the contrast of the words that stand on the step
const LIGHT_FROM = 7
const rowsOf = (ramp) => Object.entries(RAMPS[ramp]).map(([k, v]) => { const light = +k >= LIGHT_FROM, words = light ? WHITE.hex : RAMPS.ice[11].hex; return { k: +k, v, light, words, ratio: wcag(words, v.hex), lc: apca(words, v.hex) } })
const ramp = (id) => { const p = pictures[id], name = p?.v.ramp, r = rowsOf(name); if (r.map((q) => q.k).join() !== p.v.layers.join()) say(`${id}: the vessel does not hold the whole ramp`); return `${fit(id)}<ol class="rows" role="list">${r.map((q) => `<li${q.light ? ' class="light"' : ''}><b>${q.k}</b><span>${JOBS[name][q.k] ?? say(`${name} ${q.k} has no job`)}</span><small>${q.ratio.toFixed(1)}</small></li>`).join('')}</ol></div>` }
const own = Object.entries(RAMPS).filter(([r]) => r !== 'cherry-night').map(([r, s]) => Object.keys(s).map((k) => `[data-vessel="${r === 'ice' ? 'neutral' : 'accent'}"] .p${k}{fill:var(--${r}-${k})}`).join('')).join('')

// ---- the report: the numbers of the page are counted from it
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const reports = md.split(/^## \d+\. The (?:first|second) report.*$/m).slice(1).map((p) => p.split(/^## /m)[0])
const rows = reports.map((p) => [...p.matchAll(/^\| (HIGH|MEDIUM|LOW) \| (.+?) \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map((m) => ({ severity: m[1], where: m[2], before: m[3] })))
const by = (r, s) => r.filter((x) => x.severity === s).length
if (!draft) {
  if (rows.length !== 2 || !rows[0].length) say('two reports are needed')
  reports.forEach((p, i) => { const v = p.match(/^\*\*«(\w+)»\*\*$/m)?.[1], high = by(rows[i], 'HIGH') > 0; if (!v || (v === 'Approve') === high) say(`report ${i + 1} ends with ${v}, its rows ${high ? 'hold' : 'hold no'} HIGH`) })
}
const told = draft || !rows[0]?.length ? 'The colours of this page can be checked too: every one has a step and a job.' : `The colours of this page can be checked too. The skill that built them also reviewed them: the first report found ${WORDS[rows[0].length]} things, ${WORDS[by(rows[0], 'HIGH')]} of them high; the second found ${WORDS[rows[1].length]}. The same agent did both.`
const run = (draft ? [] : list.RUN).map((x) => { const row = rows[0]?.find((r) => r.where.includes(x.row)); if (!row) { say(`the first report has no row ${x.row}`); return '' } const was = row.before.match(/: (\d\.\d+)/)?.[1], now = rowsOf('cherry').find((q) => q.k === 6).ratio.toFixed(2)
  return `<li><h3>${x.title}</h3><p>${row.severity}. ${x.was}</p><p>${x.now}</p></li>`.replace('{{was}}', was).replace('{{now}}', now) })

// ---- the page
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = has('fallback.json') ? JSON.parse(read('fallback.json')) : []
if (!draft && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Arial: { text: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], big: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] }, Roboto: { text: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], big: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Anek Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 800'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<(?:a|button)\b[^>]*class="btn[^>]*>|<summary>)([^<]+)(?=<)/g, (m, open, text) => (NAMES.test(text) ? `${open}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const fill = { theme: RAMPS.ice[1].hex, drop, notes, hours, told, run: run.length ? `<ol class="verdicts" role="list">${run.join('')}</ol>` : '' }
let html = src.replace(/\{\{v (\w+)\}\}/g, (_, id) => vessel(id)).replace(/\{\{fit (\w+)\}\}/g, (_, id) => fit(id)).replace(/\{\{ramp (\w+)\}\}/g, (_, id) => ramp(id)).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
for (const id of Object.keys(pictures)) if (!shown.has(id)) say(`the vessel ${id} is not on the page`)
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(src.slice(src.indexOf('class="shelf"'), src.indexOf('id="asks"')), /<li>/g) !== 6 || many(src, /\{\{v (?:empty|clear|coloured)\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="COLOR.md"')) say('the scene or the link to COLOR.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
html = named(html).replace('/*css*/', () => small(`${faces}\n${css.replace('/*ramps*/', '§')}`).replace('§', () => first) + own).replace('/*js*/', () => js.trim())
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(same(html).replace(/\s/g, '')).digest('hex').slice(0, 16)

// ---- the finished page, measured in a browser by measure.mjs
let doc = md
if (!draft) {
  const got = has('measured.json') ? JSON.parse(read('measured.json')) : null
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else {
    got.problems.forEach(say)
    const table = (r) => rowsOf(r).map((q) => `| ${q.k} | \`${q.v.css}\` | \`${q.v.hex}\` | ${JOBS[r][q.k]} | ${q.light ? 'white' : 'step 11'} | ${q.ratio.toFixed(2)} | ${Math.round(q.lc)} |`).join('\n')
    const night = RAMPS['cherry-night'][7], tokens = (part) => [...part.matchAll(/--color-([\w-]+):var\(--([\w-]+)\)/g)].map((m) => `| \`--color-${m[1]}\` | \`--${m[2]}\` |`).join('\n'), cut = roles.indexOf('.night{')
    const six = [rowsOf('ice'), rowsOf('cherry')].flatMap((r) => r.filter((q) => q.k === 5 || q.k === 6)), lo = (k) => six.map((q) => q[k]).sort((a, c) => a - c)
    const said = `Lc ${Math.round(lo('lc')[0])} to ${Math.round(lo('lc')[3])}, while WCAG 2 gives ${lo('ratio')[0].toFixed(2)} to ${lo('ratio')[3].toFixed(2)}`
    if (!md.includes(said)) say(`COLOR.md: steps 5 and 6 measure ${said}`)
    if (!md.includes(`White words on it would have ${wcag(WHITE.hex, night.hex).toFixed(2)}`)) say('COLOR.md: the night cherry measures something else')
    const pairs = (where) => got.pairs.filter((p) => p.night === where).map((p) => `| ${p.what} | \`${p.text}\` on \`${p.ground}\` | ${p.ratio.toFixed(2)} | ${Math.round(p.lc)} | ${p.size} |`).join('\n')
    const put = { ice: table('ice'), cherry: table('cherry'), calm: `\`${night.css}\`, \`${night.hex}\``, tokens: tokens(roles.slice(0, cut)), dark: tokens(roles.slice(cut)), daypairs: pairs(false), nightpairs: pairs(true), lines: got.lines.map((q) => `| ${q.what} | \`${q.line}\` on \`${q.ground}\` | ${q.ratio.toFixed(2)} | ${Math.round(q.lc)} |`).join('\n'), lowest: Math.min(...got.pairs.map((p) => p.ratio)).toFixed(2), filled: got.filled.map((f) => `| ${f.w} × ${f.h} | ${f.stops} | ${f.most} | ${f.none} |`).join('\n'), windows: WINDOWS.map((w) => w[0]).join(', '), vessels: count, near: NEAR, first: rows[0]?.length, high: by(rows[0] ?? [], 'HIGH'), medium: by(rows[0] ?? [], 'MEDIUM'), low: by(rows[0] ?? [], 'LOW'), second: rows[1]?.length }
    doc = md.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in put)) say(`COLOR.md: not filled ${m}`); return put[k] })
  }
}
const words = plain(html.slice(html.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const files = [['../index.html', html], ...(draft || flag('--page') ? [] : [['../COLOR.md', doc]])]
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (draft || flag('--page') || !problems.length) writeFileSync(at(p), now)
console.log(`${count} vessels, ${names.length} steps, ${words} words, ${Math.round(html.length / 1024)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
