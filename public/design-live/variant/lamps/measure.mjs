// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished pages in a browser without a window, at every window of
// list.mjs, in all three variants, before and after «Yes», with all answers open, and writes measured.json. The ground of a word is read from a
// picture of the page with its words made invisible, so a word on the edge of the light is measured on both sides of it.
// Refused: a pair under 4.5 : 1, a word nearer than 28 px to a lamp it does not belong to, a word cut by the window or lying on another, a thing to
// press under 44 px or without a name or a visible focus, text under 13 px, a first screen of a phone that needs a scroll for the request or «Yes»,
// something under the lamp that jumps after «Yes», less than 10 px between the request and the answer, a broken key, an error in the console, a movement on a phone or where less motion is asked for.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CHOSEN, NEAR, VARIANTS, WINDOWS } from './list.mjs'
import { wcag } from './colour.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = dirname(here), root = dirname(page), ids = VARIANTS.map((v) => v.id)
const clean = (h) => h.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')
const files = ['index.html', ...ids.map((id) => `variants/${id}.html`)], key = createHash('sha256').update(files.map((f) => clean(readFileSync(join(page, f), 'utf8'))).join('')).digest('hex').slice(0, 16)
const TYPE = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }
const server = createServer((q, a) => { try { const b = readFileSync(join(root, normalize(decodeURIComponent(q.url.split('?')[0])))); a.writeHead(200, { 'content-type': TYPE[extname(q.url.split('?')[0])] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/variant/`

function look({ NEAR }) {
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], lines = []
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const where = (e) => e.closest('section')?.id || 'first screen', name = (e) => `${where(e)} «${e.textContent.trim().slice(0, 28)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    if (e.closest('.trade thead') && vw < 700) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), range = document.createRange()
    range.selectNodeContents(t)
    for (const b of range.getClientRects()) if (b.width > 2) {
      // Madefor: the middle of its box stands 0.378 em over the foot of a letter; a capital is 0.715 em, a tail 0.21 em
      const foot = b.top + b.height / 2 + size * 0.378
      lines.push({ e, l: b.left, r: b.right, t: foot - size * 0.73, b: foot + size * (/[gjpqy,;()]/.test(t.data) ? 0.21 : 0.02), size, color: c.color })
    }
    if (size < 13) bad.push(`${size} px: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  const holder = (e) => e.closest('p,h1,h2,h3,li,a,button,summary,th,td,.yes')
  for (const q of lines) q.h = holder(q.e)
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.h !== b.h && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  // lamps: the drawn lines themselves; the light is ground, not lamp
  const OWN = { memory: '.opened', home: '.stage', last: '#last', asks: '[data-lamp="asks"]', table: '[data-lamp="table"]', bent: '[data-lamp="bent"]' }
  const shapes = [...main.querySelectorAll('svg :is(.stem,.base,.cap,.sh,.cord,.knob)')].filter((p) => { const r = p.getBoundingClientRect(); return r.height + r.width > 0 && seen(p) }).map((p) => {
    const lamp = p.closest('[data-lamp]')?.dataset.lamp, own = lamp ? (OWN[lamp] ? document.querySelector(OWN[lamp]) : p.closest('li')) : p.closest('.scene'), r = p.getBoundingClientRect(), pts = []
    // only a lamp whose box comes within 60 px of a strange word is walked along its line
    if (!lines.some((q) => Math.hypot(Math.max(r.left - q.r, q.l - r.right, 0), Math.max(r.top - q.b, q.t - r.bottom, 0)) < 60 && !own.contains(q.e))) return { own, pts }
    const m = p.getScreenCTM(), n = p.getTotalLength(), box = { t: -1e6, b: 1e6, l: -4, r: vw + 4 }
    // what a parent cuts off is not seen
    for (let e = p.closest('svg').parentElement; e && e !== main; e = e.parentElement) if (/clip|hidden/.test(getComputedStyle(e).overflowY)) { const c = e.getBoundingClientRect(); Object.assign(box, { t: Math.max(box.t, c.top), b: Math.min(box.b, c.bottom), l: Math.max(box.l, c.left), r: Math.min(box.r, c.right) }) }
    const steps = Math.min(3000, Math.ceil((n * m.a) / 4))
    if (!steps) return { own, pts }
    for (let k = 0; k <= steps; k++) { const v = p.getPointAtLength((n * k) / steps).matrixTransform(m); if (v.y >= box.t - 1 && v.y <= box.b + 1 && v.x >= box.l && v.x <= box.r) pts.push([v.x, v.y]) }
    return { own, pts, id: lamp ?? 'the lamp of the first screen', x0: Math.min(...pts.map((p) => p[0])), x1: Math.max(...pts.map((p) => p[0])), y0: Math.min(...pts.map((p) => p[1])), y1: Math.max(...pts.map((p) => p[1])) }
  })
  let nearest = Infinity
  for (const s of shapes) for (const q of lines) {
    // the box of the lamp is far: no line of it can be nearer than what is known
    if (!s.pts.length || Math.hypot(Math.max(s.x0 - q.r, q.l - s.x1, 0), Math.max(s.y0 - q.b, q.t - s.y1, 0)) >= Math.max(NEAR, Math.min(nearest, 200)) || s.own.contains(q.e)) continue
    let far = Infinity
    for (const [x, y] of s.pts) far = Math.min(far, Math.hypot(Math.max(x - q.r, q.l - x, 0), Math.max(y - q.b, q.t - y, 0)))
    nearest = Math.min(nearest, far)
    if (far < NEAR) bad.push(`${Math.round(far)} px from ${s.id}: ${name(q.e)}`)
  }
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen)
  for (const a of press) {
    const b = a.getBoundingClientRect()
    if (b.height < 43.9 || b.width < 43.9) bad.push(`${Math.round(b.width)} × ${Math.round(b.height)} to press: ${name(a)}`)
    if (b.left < 0 || b.right > vw) bad.push(`a button cut by the window: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${a.outerHTML.slice(0, 60)}`)
    a.focus({ preventScroll: true, focusVisible: true })
    if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    if (b.top > 0 && b.bottom < innerHeight) { const o = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`) }
  }
  document.activeElement.blur()
  const req = [...document.querySelectorAll('#ask .req')].find(seen), said = lines.filter((q) => req.contains(q.e)), edge = (k, f) => Math[f](...said.map((q) => q[k])), box = { width: edge('r', 'max') - edge('l', 'min'), height: edge('b', 'max') - edge('t', 'min'), bottom: edge('b', 'max') }
  const wait = document.querySelector('#yes:not([hidden]),#undo:not([hidden])').getBoundingClientRect(), flip = document.querySelector('.flip')?.getBoundingClientRect()
  const sizes = [...new Set([req, ...req.querySelectorAll('span')].filter((e) => [...e.childNodes].some((k) => k.nodeType === 3 && k.data.trim())).map((e) => +parseFloat(getComputedStyle(e).fontSize).toFixed(1)))]
  // the air between the request and what is said after «Yes», from the foot of the one to the head of the other; and what must not jump
  const told = lines.filter((q) => q.e.closest('#then')), air = told.length ? Math.min(...told.map((q) => q.t)) - edge('b', 'max') : null
  if (air !== null && air < 10) bad.push(`${air.toFixed(1)} px between the request and the answer`)
  const under = ['.flip', '.facts', '#jobs'].map((s) => document.querySelector(s)?.getBoundingClientRect().top + scrollY)
  return { air, under, bad: [...new Set(bad)], texts: lines.map(({ e, h, ...q }) => ({ ...q, name: name(e) })), nearest, press: press.length, request: { w: Math.round(box.width), h: Math.round(box.height), sizes }, first: Math.round(Math.max(wait.bottom, box.bottom)), flip: flip && Math.round(flip.bottom), h1: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize) }
}

const hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
const problems = [], pairs = new Map(), all = {}, low = {}
const b = await chromium.launch({ executablePath: exe })
async function grounds(tab, r, tag, id) {
  await tab.addStyleTag({ content: '*{color:transparent!important}summary::after{color:transparent!important}' })
  const { data, info } = await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (const q of r.texts) {
    const seen = new Map(); let n = 0
    for (let y = Math.max(0, Math.ceil(q.t)); y <= Math.min(info.height - 1, q.b); y += 2) for (let x = Math.max(0, Math.ceil(q.l)); x <= Math.min(info.width - 1, q.r); x += 3) { const i = (y * info.width + x) * 3, k = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; seen.set(k, (seen.get(k) ?? 0) + 1); n++ }
    const text = hexOf(q.color)
    for (const [k, times] of seen) if (times / n > 0.04) {
      const ground = '#' + k.toString(16).padStart(6, '0').toUpperCase(), ratio = wcag(text, ground), pid = `${text} ${ground}`
      if (!pairs.has(pid)) pairs.set(pid, { text, ground, ratio, what: q.name })
      if (q.name.startsWith('first screen')) low[id] = Math.min(low[id] ?? 99, ratio)
      if (ratio < 4.5) problems.push(`${tag}: ${ratio.toFixed(2)}: ${q.name}, ${text} on ${ground}`)
    }
  }
}
const opened = () => { document.querySelectorAll('details').forEach((d) => { d.open = true }); return document.fonts.ready.then(() => 0) }
async function open([w, h], id, path = 'index.html', more = {}) {
  const phone = w < 1000, main = path === 'index.html', ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, ...more }), tab = await ctx.newPage(), tag = `${w} ${id}${main ? '' : ' alone'}`
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`))
  await tab.goto(`${base}${path}${main ? `?__variant=${id}` : ''}`)
  await tab.evaluate(opened)
  if ((await tab.getAttribute('#scene', 'data-shade')) !== id) problems.push(`${tag}: another variant stands there`)
  const one = await tab.evaluate(look, { NEAR })
  if (phone && h > w && one.first > h) problems.push(`${tag}: the request or Yes ends at ${one.first} px of ${h}`)
  const moves = await tab.evaluate(() => [...document.querySelectorAll('*')].filter((e) => { const c = getComputedStyle(e); return parseFloat(c.transitionDuration) > 0 || c.animationName !== 'none' }).length)
  if ((phone || more.reducedMotion) && moves) problems.push(`${tag}: ${moves} things can move`)
  await (phone ? tab.tap('#yes') : tab.click('#yes'))
  await tab.waitForTimeout(phone ? 30 : 330)
  const two = await tab.evaluate(look, { NEAR }), told = await tab.textContent('#then')
  if (!told || !(await tab.isVisible('#undo'))) problems.push(`${tag}: nothing is said after Yes, or no Undo`)
  for (const [state, r] of [['', one], [' lit', two]]) for (const t of r.bad) problems.push(`${tag}${state}: ${t}`)
  if (`${one.under}` !== `${two.under}`) problems.push(`${tag}: something under the lamp jumps after Yes`)
  if (!Object.keys(more).length) (all[id] ??= {})[main ? w : `${w} alone`] = Object.assign(one, { air: two.air })
  if (main && !more.reducedMotion && [320, 390, 820, 1089, 1440].includes(w)) {
    await grounds(tab, two, `${tag} lit`, id)
    if (w === 390 || w === 1440) { await tab.reload(); await tab.evaluate(opened); await grounds(tab, one, tag, id) }
  }
  await ctx.close()
}
// the keys, and a mouse that does not move while the page scrolls
async function keys() {
  const tab = await b.newPage({ viewport: { width: 1440, height: 900 } }), at = () => tab.getAttribute('#scene', 'data-shade'), state = () => tab.getAttribute('#scene', 'data-open'), near = () => tab.evaluate(() => document.querySelector('#scene').classList.contains('near')), press = (k) => tab.keyboard.press(k)
  const must = async (what, got, want) => { const v = await got; if (v !== want) problems.push(`keys: ${what}: ${v}, not ${want}`) }
  await tab.goto(`${base}index.html`); await must('the page opens with the chosen one', at(), CHOSEN)
  await tab.focus('#yes')
  for (const [k, want] of [['ArrowRight', 'list'], ['ArrowRight', 'note'], ['ArrowRight', 'poster'], ['ArrowLeft', 'note'], ['ArrowLeft', 'list']]) { await press(k); await must(k, at(), want) }
  await must('the address', tab.evaluate(() => new URLSearchParams(location.search).get('__variant')), 'list')
  await press('Enter'); await must('Enter', state(), 'yes'); await must('focus goes to Undo', tab.evaluate(() => document.activeElement.id), 'undo')
  await press('Escape'); await must('Escape', state(), 'no'); await press('Space'); await must('Space', state(), 'yes'); await press('Enter'); await must('Undo by Enter', state(), 'no')
  await tab.click('#next'); await must('Next', at(), 'note'); await tab.click('#prev'); await must('Previous', at(), 'list')
  await tab.evaluate(() => document.activeElement.blur()); await tab.mouse.move(300, 300); await tab.mouse.move(310, 300); await press('ArrowRight'); await must('an arrow outside the scene', at(), 'list')
  await tab.mouse.move(1000, 500); await must('the mouse over it', near(), true); await press('ArrowRight'); await must('an arrow with the mouse over it', at(), 'note')
  await tab.evaluate(() => scrollTo(0, 2000)); await tab.waitForTimeout(100); await tab.mouse.move(1000, 510); await must('the mouse elsewhere', near(), false)
  await tab.evaluate(() => scrollTo(0, 0)); await tab.waitForTimeout(250); await must('a scroll under a still mouse', near(), false)
  await tab.close()
}
const queue = [...WINDOWS.flatMap((w) => ids.map((id) => [w, id])), ...[[360, 640], [390, 844], [820, 1180], [1440, 900]].flatMap((w) => ids.map((id) => [w, id, `variants/${id}.html`])), ...ids.map((id) => [[640, 450], id, 'index.html', { isMobile: false }]), ...ids.map((id) => [[1440, 900], id, 'index.html', { reducedMotion: 'reduce' }])]
const t0 = Date.now(), slow = (what) => { if (process.argv.includes('--time')) console.log(what, Date.now() - t0) }
await keys(); slow('keys')
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) { const q = queue.shift(); await open(...q); slow(q.slice(0, 3).join(' ')) } }))
await b.close(); server.close()
const row = (id) => { const at = (w) => { const r = all[id][w].request; return `${r.w} × ${r.h} | ${r.sizes.join(' and ')}` }; return `| ${VARIANTS.find((v) => v.id === id).name} | ${at(1440)} | ${at(390)} | ${low[id].toFixed(2)} |` }
const every = Object.values(all).flatMap((r) => Object.values(r)), most = (w) => Math.max(...ids.map((id) => all[id][w].first))
const fill = { measured: ids.map(row).join('\n'), ...Object.fromEntries([320, 360, 390, 1440].map((w) => [`air${w}`, all[CHOSEN][w].air.toFixed(1)])), nearest: Math.floor(Math.min(...every.map((r) => r.nearest))), ends390: most(390), ends360: most(360), flip390: all.note[390].flip, flip360: all.note[360].flip, h1: Math.round(all.note[1440].h1), looks: every.length + 2 * ids.length, presses: all.note[1440].press, lowest: Math.min(...[...pairs.values()].map((p) => p.ratio)).toFixed(2) }
const out = { key, problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: [...pairs.values()].map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })).sort((x, y) => x.ratio - y.ratio), fill }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t]; const k = rest.replace(/^ (note|poster|list)( alone)?( lit)?: /, ''); short.set(k, [...new Set([...(short.get(k) ?? []), w])]) }
console.log([...short].slice(0, 60).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify(fill, null, 1)); console.log(out.pairs.map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
