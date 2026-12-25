// node public/variant/lamps/build.mjs [--check] [--page]: list.mjs + lamps.mjs + page.html + page.css + yes.js + variants.md + measured.json
// → index.html, variants/<name>.html and VARIANTS.md. It refuses: a wrong lamp (lamps.mjs), yellow that is not light, a pair of colours that is too
// weak, a gradient, a shadow, a raw colour, a heading of the landing that is not there word for word, a favourite among the three variants, a page
// that measure.mjs did not measure, whatever it found, and (--check) a stale file. --page writes the pages alone, before they are measured.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { CHOSEN, GROUND, HOURS, INK, LIGHT, MILK, NEAR, NOTES, OPENED, VARIANTS, WINDOWS } from './list.mjs'
import { wcag } from './colour.mjs'
import { count, pictures, problems, sceneSvg, windows } from './lamps.mjs'

const at = (p) => new URL(p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8'), has = (p) => existsSync(at(p))
const flag = (f) => process.argv.includes(f), check = flag('--check'), only = flag('--page'), say = (t) => problems.push(t), n = (v) => +v.toFixed(2), many = (s, re) => (s.match(re) ?? []).length
const src = read('page.html'), css = read('page.css'), js = read('yes.js').trim(), md = has('variants.md') ? read('variants.md') : ''
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/’/g, "'").trim()

// ---- colours: four and no fifth; the light is the light and nothing else
const COLOURS = { cloth: GROUND, deep: INK, milk: MILK, light: LIGHT }
if (/#[0-9a-f]{3,8}\b(?=[;}\s])|\b(?:rgba?|oklch|hsl)\(/i.test(css.replace(/#[\w-]+(?=[^{};]*\{)/g, ''))) say('page.css: a raw colour')
if (/gradient|shadow|blur\(|filter|@keyframes/.test(css)) say('page.css: a gradient, a shadow, a blur or an animation')
for (const [, sel, rule] of css.matchAll(/([^{}]+)\{([^{}]*var\(--light\)[^{}]*)\}/g)) if (sel.trim() !== '.light' || !/^fill:var\(--light\);stroke:none$/.test(rule.trim())) say(`page.css: yellow outside the light: ${sel.trim()}`)
export const PAIRS = [['words on the ground', INK, GROUND, 4.5], ['words in the light', INK, LIGHT, 4.5], ['words on a call', MILK, INK, 4.5], ['words on a call under the mouse', INK, MILK, 4.5], ['words at night', MILK, INK, 4.5], ['a line of a lamp on the ground', INK, GROUND, 3], ['a line of a lamp in the light', INK, LIGHT, 3], ['the edge of a milk shade', INK, MILK, 3], ['a line of a lamp at night', MILK, INK, 3], ['the light of a window at night', LIGHT, INK, 3]]
for (const [what, a, b, need] of PAIRS) if (wcag(a, b) < need) say(`${what}: ${wcag(a, b).toFixed(2)}, needs ${need}`)

// ---- the drawings
const shown = new Set(), VOID = 'aria-hidden="true" focusable="false"'
const lamp = (id) => { const p = pictures[id]; if (!p) { say(`no lamp ${id}`); return '' } shown.add(id); return `<div class="lamp" data-lamp="${id}" data-state="${p.v.state}" style="--w:${p.d.o.W};--mw:${p.m ? p.m.o.W : n(p.d.o.W * p.k)}">${p.d.svg}${p.m?.svg ?? ''}</div>` }
const fallSvg = (f, cls) => `<svg class="${cls}" viewBox="0 0 100 100" preserveAspectRatio="none" ${VOID}><path class="light" d="M${f.l} 0L${f.r} 0L${f.R} 100L${f.L} 100Z"/></svg>`
// a light behind words stands right under its lamp and has its width, so its two upper corners are the edges of the shade
const fall = (id, tag = 'div') => { const p = pictures[id]; if (!p?.d.fit) { say(`${id}: no light to stand in`); return '' } if (p.v.state !== 'lit') say(`${id}: light from a dark lamp`); return `<${tag} class="fall" data-of="${id}">${fallSvg(p.d.fit, 'd')}${p.m ? fallSvg(p.m.fit, 'm') : ''}` }
// memory: the light belongs to a lamp as wide as the window, the words to one column of it
const mem = pictures.memory, col = { d: [430, 580], m: [0, 390] }
const memFall = (k) => { const o = mem[k].o, [x, w] = col[k], pc = (v) => n(((v - x) / w) * 100); return fallSvg({ l: pc(o.cx - o.shade.r), r: pc(o.cx + o.shade.r), L: pc(o.cx - o.field), R: pc(o.cx + o.field) }, k) }
if (48 + 2 * 151 + 2 * 40 !== 430) say('memory: the opened note left its column')
const notes = NOTES.map(([day, text, from], i) => { const time = `<time>${day.replace(' ', '&nbsp;')}</time>`; return i === OPENED ? `<li class="opened fall">${memFall('d')}${memFall('m')}${time}<b>${text}</b><small>from ${from}</small></li>` : `<li>${time}<span>${text}</span><small>from ${from}</small></li>` }).join('')

// ---- the first screen, and the three of them in small
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)), sceneHtml = part('<!--scene-->', '<!--/scene-->').replace('<!--scene-->', '')
const asked = (id) => sceneHtml.match(new RegExp(`<p class="req" data-for="${id}"[^>]*>[\\s\\S]*?</p>`))[0].replace(' hidden', '')
const dir = (id) => `variants/${id}.html`
const mini = ({ id, name, position }) => `<figure class="mini"><div class="scene" data-shade="${id}" data-open="no" aria-hidden="true">${sceneSvg('d', [id])}${asked(id)}<span class="yes">Yes</span></div><figcaption><a href="${dir(id)}">${name}</a><p>${position}.</p></figcaption></figure>`
const COLS = ['Axis position', 'Right when', 'Costs']
const trade = VARIANTS.map((v) => `<tr><th scope="row">${v.name}</th>${[v.position, v.right, v.costs].map((t, i) => `<td data-is="${COLS[i]}">${t}</td>`).join('')}</tr>`).join('')
if (/\b(?:best|better|favourite|recommend|prefer|winner|we like)\b/i.test(trade)) say('the table of the variants names a favourite')

// ---- the pages
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/([{;,])\n/g, '$1').replace(/\n+/g, '\n').replace(/;?\n?}/g, '}').trim()
const spare = has('fallback.json') ? JSON.parse(read('fallback.json')) : []
if (!only && spare.length !== 4) say(`${spare.length} spare faces instead of 4`)
const LOCAL = { Arial: { text: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], big: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] }, Roboto: { text: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], big: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] } }
const faces = spare.map((s) => `@font-face{font-family:"Madefor Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.cut].map((q) => `local("${q}")`).join(',')};font-weight:${s.cut === 'text' ? '100 600' : '601 800'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('\n')
const style = small(`${faces}\n${css.replace('/*colours*/', '§')}`).replace('§', Object.entries(COLOURS).map(([k, v]) => `--${k}:${v};`).join(''))
const NAMES = /\b(?:Fractera|Telegram|Claude|Haiku|Sonnet|Opus)\b/
const named = (html) => { const b = html.indexOf('<body>'); return html.slice(0, b) + html.slice(b).replace(/(<(?:a|button)\b[^>]*class="(?:btn|yes)[^>]*>|<summary>)([^<]+)(?=<)/g, (m, open, text) => (NAMES.test(text) ? `${open}<span>${text}</span>` : m)).replace(/>([^<>]+)(?=<)/g, (m, text) => `>${text.replace(new RegExp(NAMES, 'g'), '<span translate="no">$&</span>')}`) }
const fill = { theme: GROUND, scene: sceneSvg('d') + sceneSvg('m'), notes, windows: windows.map((w) => `<li>${w.svg}<span>${w.t}</span></li>`).join(''), minis: VARIANTS.map(mini).join(''), trade }
const put = (s) => s.replace(/\{\{v (\w+)\}\}/g, (_, id) => lamp(id)).replace(/\{\{fall (\w+)\}\}/g, (_, id) => fall(id)).replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) say(`not filled: ${m}`); return fill[k] })
const dress = (html) => named(html.replace(/<table[\s\S]*?<\/table>/g, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td\b/g, '<td role="cell"')).replace(/<!--\/?scene-->\n?/g, '')).replace('/*css*/', () => style).replace('/*js*/', () => js)
const index = dress(put(src))
for (const id of Object.keys(pictures)) if (!shown.has(id)) say(`the lamp ${id} is not on the page`)
// a variant alone: the same first screen with one shade; its picker is a row of three links
const alone = (v) => {
  const one = sceneHtml.replace(`data-shade="${CHOSEN}"`, `data-shade="${v.id}"`).replace('{{scene}}', () => sceneSvg('d', [v.id]) + sceneSvg('m', [v.id])).replace(/<p class="req"[\s\S]*?<\/p>\s*/g, (p) => (p.includes(`data-for="${v.id}"`) ? p.replace(' hidden', '') : '')).replace(/<p class="flip">[\s\S]*?<\/p>\s*/, '')
  const links = VARIANTS.map((q) => (q.id === v.id ? `<b aria-current="page">${q.name}</b>` : `<a class="btn line" href="${q.id}.html">${q.name}</a>`)).join('')
  const html = (src.slice(0, src.indexOf('<section id="jobs"')).replace(sceneHtml, () => one).replace('href="#jobs"', 'href="../index.html#jobs"').replace('href="#home"', 'href="../index.html#home"').replace('href="#faq"', 'href="../index.html#faq"')
    + `<section class="pick" aria-label="The three variants"><p>${v.position}. This is one of three variants of the request on the first screen.</p><nav class="acts" aria-label="Variants">${links}<a class="btn" href="../index.html#open">Back to the page</a></nav></section>\n\n</main>\n</body>\n</html>\n`)
    .replace(/<title>[^<]*/, `<title>${v.name}: one of three first screens`)
  return dress(put(html)).replaceAll('../assets/', '../../assets/')
}
const pages = [['../index.html', index], ...VARIANTS.map((v) => [`../${dir(v.id)}`, alone(v)])]

// ---- the landing itself
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) say(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') say('the h1 is not hers')
if (many(src, /<details/g) !== 7 || many(src, /scope="row"/g) !== 6 || many(part('class="six"', 'id="memory"'), /<li /g) !== 6 || many(src, /\{\{v (?:foot|shade|light)\}\}/g) !== 3) say('six jobs, three steps, six rows, seven questions: one is missing')
const lit = [...part('class="six"', 'id="memory"').matchAll(/\{\{v (\w+)\}\}/g)].map((m) => pictures[m[1]].v.state)
if (lit.filter((s) => s === 'lit').length !== 4 || pictures.posts.v.state !== 'asks' || pictures.shops.v.state !== 'asks') say('four jobs are lit, posting and paying wait')
if (!sceneHtml.includes(`data-open="no" data-shade="${CHOSEN}"`) || VARIANTS.some((v) => sceneHtml.includes(`data-for="${v.id}" hidden`) === (v.id === CHOSEN)) || !sceneHtml.includes(`>${VARIANTS.find((v) => v.id === CHOSEN)?.name}</b>`)) say('the page does not open with the chosen variant')
if (!/id="scene" data-scene/.test(src) || !src.includes('href="VARIANTS.md"')) say('the scene or the link to VARIANTS.md')
if (plain(src.slice(src.lastIndexOf('<h2'), src.indexOf('</main>'))) !== 'Your assistant. Finally yours.') say('the text ends with something else')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
const key = createHash('sha256').update(pages.map(([, h]) => same(h).replace(/\s/g, '')).join('')).digest('hex').slice(0, 16)

// ---- the report
let doc = md
if (!only) {
  const got = has('measured.json') ? JSON.parse(read('measured.json')) : null
  if (!md) say('no variants.md')
  if (!got || got.key !== key) say('measured.json belongs to another page: run measure.mjs')
  else {
    got.problems.forEach(say)
    const put2 = { ...got.fill, trade: VARIANTS.map((v) => `| ${v.name} | ${v.position} | ${v.right} | ${v.costs} |`).join('\n'), pairs: PAIRS.map(([w, a, b, need]) => `| ${w} | \`${a}\` on \`${b}\` | ${wcag(a, b).toFixed(2)} | ${need} |`).join('\n'), lamps: count, near: NEAR, windows: WINDOWS.map((w) => w[0]).join(', ') }
    doc = md.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in put2)) say(`VARIANTS.md: not filled ${m}`); return put2[k] })
  }
}
const words = plain(index.slice(index.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
const files = [...pages, ...(only ? [] : [['../VARIANTS.md', doc]])]
mkdirSync(at('../variants/'), { recursive: true })
if (check) { for (const [p, now] of files) if (!has(p) || same(read(p)) !== same(now)) say(`${p.slice(3)} is stale`) }
else for (const [p, now] of files) if (only || !problems.length) writeFileSync(at(p), now)
console.log(`${count} lamps, ${HOURS.length} windows, ${words} words, ${Math.round(index.length / 1024)} KB, key ${key}`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===PAGE_FAILED===' : '===PAGE_OK===')
process.exit(problems.length ? 1 : 0)
