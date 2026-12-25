// node public/principle-exhaust-the-design-space/seats/build.mjs [--check] [--draft] : list.mjs + page.html + page.css + yes.js + compare.md
// → index.html (with the kept first screen), drafts/a.html, b.html, c.html (each a first screen alone, the same words) and COMPARE.md.
// It refuses: a wrong seat (seats.mjs), a heading of the landing that is not there word for word, a pair of colours that is too pale, a gradient, a
// shadow, a raw colour, a size under 13 px, a draft with other words, a line about a draft that COMPARE.md does not hold, and (--check) a stale file.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { DAY, HEROES, KEPT, LIST } from './list.mjs'
import { count, heroes, nights, pictures, problems, wide } from './seats.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8')
const check = process.argv.includes('--check'), draft = process.argv.includes('--draft')
const src = read('page.html'), css = read('page.css'), js = read('yes.js'), say = (t) => problems.push(t)
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const n = (v) => +(+v).toFixed(2)
const TEXTS = ['Fresh rye at seven tomorrow.', 'Rye is back. First loaves at seven.', 'Come for warm rye, tomorrow at seven.']

// ---- the drawings: paths only, no words
const headOf = (i) => plain(src.slice(src.lastIndexOf('<section', i)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)[1])
const svg = (cls, p, label, box = `0 0 ${p.W} ${p.H}`) => `<svg class="${cls}" viewBox="${box}" width="${box.split(' ')[2]}" height="${box.split(' ')[3]}" ${label ? `role="img" aria-label="Fractera | ${label}"` : 'aria-hidden="true"'}>${p.inner}</svg>`
const pic = (name, i) => { const looks = Object.entries(pictures[name] ?? {}); if (!looks.length) say(`no drawing ${name}`); return looks.map(([l, p]) => svg(looks.length === 1 ? 'pic' : `pic ${l}`, p, headOf(i))).join('') }
// one seat of the six by itself, with its piece of the floor, for a window too narrow for the row
const job = (no) => { const c = LIST.jobs.d, s = c.seats[no - 1], x = s[1], g = pictures.jobs.d.inner.split(/(?=<g )/).filter((q) => q.startsWith('<g ')); const top = c.floor - 6 - s[3] - (s[5].job === 1 ? 92 : s[5].job === 2 ? 106 : s[5].job === 5 ? 72 : s[5].job === 6 ? 40 : 0); const mine = g.filter((q) => Math.abs(+q.match(/translate\((-?[\d.]+)/)[1] - x) < 30).map((q) => q.replace(/<path class="f"[^>]*>/, '')); return svg('pic', { inner: `${mine.join('')}<path class="f" d="M${x - 195} ${c.floor}h390v6h-390Z"/>` }, '', `${x - 195} 0 390 ${c.size[1] - 16}`).replace('<svg ', `<svg style="--cut:${n((Math.max(0, top) / 390) * 100)}" `) }
const HOLD = { l: '0%', m: '-50%', r: '-100%' }
const tag = (name, key) => {
  const one = (l, x) => { const p = pictures[name][l], w = p?.words[key]; return w ? `--${x}x:${n((w[2] / p.W) * 100)};--${x}y:${n((w[3] / p.H) * 100)};--${x}z:${n((w[1] / (l === 'd' ? 1440 : 390)) * 100)};--${x}hold:${HOLD[w[4]]}` : '' }
  if (key === 'button') { const [d, m] = ['d', 'm'].map((l) => { const p = pictures[name][l]; return [n((p.button[0] / p.W) * 100), n((p.button[1] / p.H) * 100)] }); return ` style="--x:${d[0]};--y:${d[1]};--mx:${m[0]};--my:${m[1]}"` }
  if (!pictures[name].d.words[key]) say(`no place for ${name} ${key}`)
  return `${pictures[name].m && !pictures[name].m.words[key] ? ' data-far' : ''} style="${[one('d', ''), one('m', 'm')].filter(Boolean).join(';')}"`
}

// ---- a first screen from its line in the list
const seatHtml = (h) => `<div class="floor"${h.d.line ? '' : ' hidden'}></div>\n    ` + [0, 1, 2].map((i) => {
  const one = (l) => { const s = h[l].base[i]; return `<svg class="k${l}" viewBox="${-s.w / 2} ${-s.h} ${s.w} ${s.h}" width="${s.w}" height="${s.h}" aria-hidden="true">${s.b.parts.map(([c, d]) => `<path class="${c}" d="${d}"/>`).join('')}</svg>` }
  return `<button type="button" class="seat s${i + 1}" aria-pressed="false" aria-label="Draft ${i + 1}: ${TEXTS[i]}">${one('d')}${one('m')}<span class="card"><span>${TEXTS[i]}</span></span></button>`
}).join('\n    ')
const heroCss = (h) => {
  const look = (l) => {
    const c = h[l], out = [`h1{font-size:calc(${c.h1}*var(--u))}`, `.request{left:calc(${c.ask[0]}*var(--u));top:calc(${c.ask[1]}*var(--u));width:calc(${c.ask[2]}*var(--u))}`, `.floor{top:calc(${c.floor}*var(--u))}`]
    if (l === 'd') out.push(c.lines === 2 ? 'h1>span:nth-child(-n+2){display:inline}.column{margin-top:auto}' : '.column{margin-top:calc(24*var(--u))}')
    else out.push(`.scene{height:calc(${c.height}*var(--u))}h1>span:nth-child(n){display:block}.column{margin-top:0}`)
    c.base.forEach((s, i) => { const [cw, ch, dx, cz] = c.cards[i], p = c.states[0][i]; out.push(`.s${i + 1}{--w:${s.w};--h:${s.h};--s:${n(s.b.seat - (s.b.plan ? ch / 2 : 0))};--cw:${cw};--ch:${ch};--dx:${dx};--cz:${cz};--x:${p.x};--y:${p.y};--k:${p.k}}`) })
    for (const k of [1, 2, 3]) c.states[k].forEach((p, i) => out.push(`[data-pick="${k}"] .s${i + 1}{--x:${p.x};--y:${p.y};--k:${p.k}}`))
    // on a phone only the chair in front has room for its words
    if (l === 'm') out.push(`.kd{display:none}.s${c.front}{z-index:2}.scene[data-pick="0"] .seat:not(.s${c.front}) .card span{visibility:hidden}`)
    else out.push('.km{display:none}')
    return out.join('\n')
  }
  const tablet = h.d.lines === 2 ? '@media (min-width:700px) and (max-width:899px){.scene .request{left:calc(770*var(--u));top:calc(214*var(--u) - 112px);width:calc(630*var(--u))}}\n' : h.d.line ? '' : `@media (min-width:700px) and (max-width:899px){.scene .request{top:calc(${h.d.ask[1]}*var(--u) - 36px)}}\n`
  return `${look('d')}\n${tablet}@media (max-width:699px){.km{display:block}\n${look('m')}\n}`
}

// ---- the three as flat plans of a window, drawn from the same lists
const bar = (x, y, w, h) => `<path class="n" d="M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z"/>`
const chairs = (h, l, cls) => h[l].states[0].map((p, i) => ({ p, s: h[l].base[i], card: h[l].cards[i] })).sort((a, b) => a.p.k - b.p.k).map(({ p, s, card: [cw, ch, dx] }) => `<g class="${cls}" transform="translate(${n(p.x)} ${n(p.y)}) scale(${p.k})">${s.b.parts.map(([c, d]) => `<path class="${c}" d="${d}"/>`).join('')}<path class="g" d="M${n(dx - cw / 2)} ${n(-s.b.seat + (s.b.plan ? ch / 2 : 0) - ch)}h${cw}v${ch}h${-cw}Z"/></g>`).join('')
const plan = (id) => {
  const h = heroes[id], b = h.d.boxes, [ax, ay, aw] = h.d.ask, [cx, cy] = b.column
  const words = Object.entries(b).filter(([k]) => k !== 'column').map(([, q]) => bar(...q)).join('') + [0, 1].map((i) => bar(cx, cy + 8 + i * 36, i ? 300 : 500, 14)).join('') + bar(cx, cy + 104, 210, 56) + bar(cx + 224, cy + 104, 210, 56) + [0, 1, 2].slice(0, aw > 400 ? 2 : 3).map((i) => bar(ax, ay + 6 + i * 31, i === 2 || (aw > 400 && i) ? aw * 0.6 : aw * 0.92, 16)).join('')
  const inner = `<path class="gr" d="M0 0H1440V900H0Z"/>${words}${h.d.line ? '' : ''}${chairs(h, 'd', id === KEPT ? 'red' : 'milk')}${h.d.line ? `<path class="n" d="M0 ${h.d.floor}h1440v6H0Z"/>` : ''}`
  return svg('pic', { inner }, `${headOf(src.indexOf('id="t-open"'))} First screen ${id.toUpperCase()}`, '0 0 1440 900')
}

// ---- what is measured about each: everything from the lists and the files, nothing by eye
const share = async (h, l) => {
  const W = l === 'd' ? 1440 : 390, H = l === 'd' ? 900 : 844, top = l === 'd' ? 0 : 377
  const inner = chairs(h, l, 'x').replace(/class="\w+"/g, 'fill="#000" stroke="#000" stroke-width="0"')
  const { data } = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fff"/><g transform="translate(0 ${top})">${inner}</g></svg>`)).greyscale().raw().toBuffer({ resolveWithObject: true })
  let on = 0; for (const v of data) if (v < 128) on++
  return Math.round((on / data.length) * 100)
}
const facts = {}
for (const [id, h] of Object.entries(heroes)) {
  const m = h.m, f = m.front - 1, s = m.states[m.front][f], card = m.cards[f], cardTop = s.y - s.k * (m.base[f].b.seat + (m.base[f].b.plan ? card[1] / 2 : card[1]))
  const lines = 2, askEnd = m.ask[1] + lines * 20 * 1.1, yesTop = askEnd + 8, shown = (l) => h[l].states[0].filter((p, i) => { const c = h[l].cards[i], x = p.x + (c[2] - c[0] / 2) * p.k; return c[3] * p.k >= 13 && x >= 0 && x + c[0] * p.k <= h[l].W }).length
  facts[id] = { h1d: h.d.h1, h1m: h.m.h1, yes: Math.round(yesTop - askEnd), draft: Math.round(cardTop - yesTop - 46), shareD: await share(h, 'd'), shareM: await share(h, 'm'), readD: shown('d'), readM: shown('m'), words: Math.round(Math.max(...h.d.states[0].map((p, i) => h.d.cards[i][3] * p.k))), small: Math.round(Math.min(...h.d.states[0].map((p, i) => h.d.cards[i][3] * p.k))) }
}

// ---- colours by their job
const C = Object.fromEntries([...css.matchAll(/--(lilac|night|milk|red|green|light|lamp):(#\w{6})/g)].map((m) => [m[1], m[2]]))
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const PAIRS = [['night', 'lilac', 'words on the page', 4.5], ['milk', 'night', 'words in the dark section and on a dark button', 4.5], ['milk', 'red', 'words on «Yes»', 4.5], ['milk', 'green', 'words on a draft that waits', 4.5], ['night', 'milk', 'words on the draft you took and on a milk seat', 4.5], ['red', 'lilac', 'the red chair on the page', 3], ['green', 'lilac', 'a green thing on the page', 3]].map(([a, b, where, need]) => { const r = ratio(C[a], C[b]); if (r < need) say(`${where}: ${r.toFixed(2)}`); return { a: C[a], b: C[b], where, need, r } })
if (!css.includes(`--lilac:${src.match(/theme-color" content="(#\w+)"/)?.[1]}`)) say('the colour of the browser is not the ground of the page')
if (/#[0-9a-f]{3,8}\b|\brgba?\(/i.test(css.replace(/^:root\{[\s\S]*?\n\}/m, '').replace(/#[\w-]+(?=[^{}]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(/.test(css)) say('page.css: a gradient, a shadow or a blur')
for (const m of css.matchAll(/font-size:(?:max\(|clamp\()?(\d+(?:\.\d+)?)px/g)) if (+m[1] < 13) say(`page.css: ${m[1]} px`)
// red belongs to the chair that was taken and to «Yes»
if ((css.match(/--c:var\(--red\)/g) ?? []).length !== 3 || !/\[data-pick="3"\] \.s3\{z-index:3;--c:var\(--red\)/.test(css)) say('page.css: a chair is red without being taken')

// ---- the comparison
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = existsSync(at('fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (!draft && spare.length !== 6) say(`${spare.length} spare faces instead of 6`)
const LOCAL = { text: { Arial: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], Roboto: ['Roboto', 'Roboto Regular', 'Roboto-Regular'] }, big: { Arial: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'], Roboto: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Baloo Spare${s.cut === 'head' ? ' Head' : ''}${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.cut === 'text' ? 'text' : 'big'][s.device].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '400 600' : '601 800'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const body = html.indexOf('<body>'); return html.slice(0, body) + html.slice(body).replace(/(<(?:a|button)\b[^>]*class="btn[^>]*>|<summary>)([^<]+)(?=<)/g, (m, open, text) => (NAMES.test(text) ? `${open}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const styled = (html, h) => named(html).replace('/*css*/', () => small(`${faces}\n${css.replace('/*hero*/', '')}`.replace('/* six jobs on one floor line */', '')).replace(/$/, `\n${small(heroCss(h))}`)).replace('/*js*/', () => js.trim())

// ---- a draft is a page of its own: the first screen, nothing after it
const drafts = Object.fromEntries(Object.entries(heroes).map(([id, h]) => {
  const head = src.slice(0, src.indexOf('<body>')).replace(/<title>[^<]*/, `<title>Fractera: first screen ${id.toUpperCase()}, ${HEROES[id].name}`), hero = src.slice(src.indexOf('<!-- hero -->'), src.indexOf('<!-- /hero -->'))
  const html = styled(`${head}<body>\n<main>\n${hero.replace('{{seats}}', () => seatHtml(h))}</main>\n</body>\n</html>\n`, h).replaceAll('../assets/', '../../assets/').replace(/href="#(jobs|home|faq)"/g, 'href="../index.html#$1"')
  facts[id].kb = Math.round(html.length / 1024)
  return [id, html]
}))
const wordsOf = (h) => plain(h.slice(h.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' '))
if (new Set(Object.values(drafts).map(wordsOf)).size !== 1) say('the three drafts have different words')

const cell = (k, unit = '') => Object.values(facts).map((q) => `${q[k]}${unit}`).join(' | ')
const table = `| Measured | A | B | C |\n|---|---|---|---|\n| Headline on a computer, 1440 × 900 | ${cell('h1d', ' px')} |\n| Headline on a phone, 390 × 844 | ${cell('h1m', ' px')} |\n| From the request to «Yes» on a phone | ${cell('yes', ' px')} |\n| From «Yes» to the draft it sends, on a phone | ${cell('draft', ' px')} |\n| Share of the screen the chairs take, computer | ${cell('shareD', ' %')} |\n| The same on a phone | ${cell('shareM', ' %')} |\n| Drafts that can be read before a choice, computer | ${cell('readD')} |\n| The same on a phone | ${cell('readM')} |\n| Largest and smallest words of a draft, computer | ${Object.values(facts).map((q) => `${q.words} and ${q.small} px`).join(' | ')} |\n| Weight of the file | ${cell('kb', ' KB')} |`
const doc = existsSync(at('compare.md')) ? read('compare.md') : ''
const md = doc.replace('{{table}}', table).replace('{{contrast}}', PAIRS.map((p) => `| ${p.where} | \`${p.a}\` on \`${p.b}\` | ${p.r.toFixed(2)} | ${p.need} |`).join('\n')).replace(/\{\{(\w) (\w+)\}\}/g, (m, id, k) => { if (facts[id.toLowerCase()]?.[k] === undefined) say(`COMPARE.md: no ${m}`); return facts[id.toLowerCase()]?.[k] })
const LINES = Object.fromEntries([...doc.matchAll(/^- ([ABC]), on the page: (.+)$/gm)].map((m) => [m[1].toLowerCase(), m[2]]))
if (!draft && Object.keys(LINES).length !== 3) say('COMPARE.md has no line for each draft')

// ---- the page
const when = new Date(Date.UTC(DAY.year, DAY.month - 1, DAY.day)), name = (o) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' }).format(when)
const clock = (t) => { const [h, m] = t.split(':').map(Number); return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(DAY.year, 0, 1, h, m)) }
const fill = { day: DAY.day, month: name({ month: 'long' }), year: DAY.year, weekday: name({ weekday: 'long' }), from: clock(nights.d.start), to: clock(nights.d.end), seats: seatHtml(heroes[KEPT]),
  drafts: Object.keys(HEROES).sort((a, b) => (b === KEPT) - (a === KEPT)).map((id) => `<li><a href="drafts/${id}.html" aria-label="Open first screen ${id.toUpperCase()}">${plan(id)}</a><h3>${HEROES[id].name[0].toUpperCase()}${HEROES[id].name.slice(1)}</h3><p>${LINES[id] ?? ''}</p></li>`).join('\n    ') }
if (JSON.stringify({ ...nights.m }) !== JSON.stringify({ ...nights.d })) say('a phone has another night')
const shown = new Set(['sign'])
let html = src.replace(/\{\{pic (\w+)\}\}/g, (m, k) => { shown.add(k); return pic(k, src.indexOf(m)) }).replace(/\{\{job (\d)\}\}/g, (_, i) => job(+i))
  .replace(/\{\{tag (\w+) (\w+)\}\}/g, (_, a, b) => tag(a, b)).replace(/\{\{w (\d)\}\}/g, (_, i) => ` style="--w:${LIST.jobs.d.w[i - 1]}"`)
  .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
  .replace(/<\/summary>/g, `${svg('icon', pictures.sign.d, '')}</summary>`).replace(/<!-- \/?hero -->\n/g, '')
for (const k of Object.keys(pictures)) if (!shown.has(k)) say(`the drawing «${k}» is not on the page`)
if (/<text\b/.test(html)) say('words stand inside a drawing')
if (LIST.jobs.d.w.reduce((a, b) => a + b, 0) !== 1440) say('the six jobs are not as wide as the window')

// ---- the words of the landing, one for one
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
const many = (re) => (src.match(re) ?? []).length
if (many(/<details/g) !== 7 || many(/scope="row"/g) !== 6 || many(/<li\{\{w \d\}\}>/g) !== 6 || many(/\{\{pic step\d\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="COMPARE.md"')) say('the scene or the link to COMPARE.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')

html = html.replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
html = styled(html, heroes[KEPT]).replace('</style>', '.gr{fill:var(--lilac)}</style>')

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}|<!--.*?-->/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const files = [['../index.html', html], ['../COMPARE.md', md], ...Object.entries(drafts).map(([id, h]) => [`../drafts/${id}.html`, h])]
if (check) { for (const [p, now] of files) if (!existsSync(at(p)) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) } else if (!problems.length || draft) { mkdirSync(at('../drafts/'), { recursive: true }); for (const [p, now] of files) if (now) writeFileSync(at(p), now) }
console.log(`${count} seats, ${Object.keys(pictures).length} pictures, ${nights.d.marks} hours, ${words} words, lowest text contrast ${Math.min(...PAIRS.filter((p) => p.need === 4.5).map((p) => p.r)).toFixed(2)}, ${Math.round(html.length / 1024)} KB`)
if (process.argv.includes('--facts')) console.log(table)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
