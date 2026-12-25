// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished page in a browser without a window at every window of
// list.mjs, before and after «Yes», with all answers open, presses every thing there is to press, and writes measured.json. The ground of a word is
// read from a picture of the page with its words made invisible.
// Refused: a pair under 4.5 : 1 · a word nearer than 28 px to a board it does not belong to, a word that leaves its piece, is cut by the window or
// lies on another · a thing to press under 44 px, covered, without a name, a pointer or a visible focus, or that does nothing · text under 13 px ·
// a first screen of a phone that needs a scroll for the request, the hole or «Yes» · something that jumps after «Yes» or when the font comes late ·
// a broken key · an error in the console · a movement on a phone or where less motion is asked for · a shadow, a gradient, capitals set by style.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MILK, NEAR, WAITS, WINDOWS } from './list.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { POINTS } from './boards.mjs'
import { wcag } from './colour.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = dirname(here), root = dirname(page)
const clean = (h) => h.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')
const key = createHash('sha256').update(clean(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPE = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }
const server = createServer((q, a) => { const [u, late] = q.url.split('?'); setTimeout(() => { try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPE[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } }, u.endsWith('.woff2') && /late/.test(q.headers.referer ?? '') ? 1500 : 0) })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/antislop/index.html`

function look({ NEAR }) {
  const POINTS = window.outlinePoints
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], lines = []
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim() || e.outerHTML).slice(0, 30)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const pen = document.createElement('canvas').getContext('2d'); pen.font = '400 100px Gabarito'
  const f = pen.measureText('Hx'), A = f.fontBoundingBoxAscent / 100, D = f.fontBoundingBoxDescent / 100, CAP = pen.measureText('H').actualBoundingBoxAscent / 100
  const holder = (e) => e.closest('p,h1,h2,h3,li,a,button,summary,th,td,.w')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), range = document.createRange()
    range.selectNodeContents(t)
    for (const b of range.getClientRects()) if (b.width > 2) { const foot = b.top + (b.height * A) / (A + D); lines.push({ e, h: holder(e), l: b.left, r: b.right, t: foot - size * CAP, b: foot + size * (/[gjpqy,;()Q]/.test(t.data) ? 0.2 : 0.01), foot, size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none' || parseFloat(c.letterSpacing) > 0) bad.push(`capitals or wide letters by style: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.h !== b.h && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  // the drawn things: an outline, where it stands, and the board it belongs to
  const own = (p) => p.closest('.scene,.sixes,#asks,.closeup,.thrown li,details') ?? p.closest('.board')
  const drawn = [...main.querySelectorAll('.plate,use.piece,.yes use')].filter((p) => { const r = p.getBoundingClientRect(); return r.width + r.height > 0 && seen(p) }).map((p) => {
    const path = p.tagName === 'use' ? document.querySelector(p.getAttribute('href')) : p, m = p.ownerSVGElement.getScreenCTM(), x = +(p.getAttribute('x') ?? 0), y = +(p.getAttribute('y') ?? 0)
    return { p, path, m, x, y, own: own(p), box: p.getBoundingClientRect() }
  })
  const inside = (q, X, Y) => { const v = new DOMPoint(X, Y).matrixTransform(q.m.inverse()); return q.path.isPointInFill(new DOMPoint(v.x - q.x, v.y - q.y)) }
  // a word on a piece stays inside it
  for (const q of lines) if (q.e.closest('.w:not(.on-plate),.notes,.openings,.yes')) {
    const X = (q.l + q.r) / 2, Y = (q.t + q.foot) / 2, on = drawn.filter((d) => d.p.tagName === 'use' && inside(d, X, Y)).pop()
    if (!on) { bad.push(`a word beside its piece: ${name(q.e)}`); continue }
    const air = Math.max(3, q.size * 0.12)
    if (![[q.l - air, q.t - air], [q.r + air, q.t - air], [q.l - air, q.foot + air], [q.r + air, q.foot + air]].every(([a, b]) => inside(on, a, b))) bad.push(`a word at the edge of its piece: ${name(q.e)}`)
  }
  let nearest = Infinity
  for (const d of drawn) {
    const b = d.box, far = (q, x, y) => Math.hypot(Math.max(x - q.r, q.l - x, 0), Math.max(y - q.b, q.t - y, 0))
    const strange = lines.filter((q) => !d.own.contains(q.e) && Math.hypot(Math.max(b.left - q.r, q.l - b.right, 0), Math.max(b.top - q.b, q.t - b.bottom, 0)) < 60)
    if (!strange.length) continue
    // a plate is as good as its box; an outline is given by the same points that drew it
    const pts = d.p.tagName === 'use' ? POINTS[d.path.id].map(([x, y]) => ({ x: (x + d.x) * d.m.a + d.m.e, y: (y + d.y) * d.m.d + d.m.f })) : null
    for (const q of strange) { const k = pts ? Math.min(...pts.map((v) => far(q, v.x, v.y))) : Math.hypot(Math.max(b.left - q.r, q.l - b.right, 0), Math.max(b.top - q.b, q.t - b.bottom, 0)); nearest = Math.min(nearest, k); if (k < NEAR) bad.push(`${Math.round(k)} px from a board: ${name(q.e)}`) }
  }
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen)
  for (const a of press) {
    const b = a.getBoundingClientRect(), c = getComputedStyle(a)
    if (b.height < 43.9 || b.width < 43.9) bad.push(`${Math.round(b.width)} × ${Math.round(b.height)} to press: ${name(a)}`)
    if (b.left < 0 || b.right > vw) bad.push(`a button cut by the window: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${name(a)}`)
    if (c.cursor !== 'pointer') bad.push(`no pointer: ${name(a)}`)
    a.focus({ preventScroll: true, focusVisible: true })
    if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    if (b.top > 0 && b.bottom < innerHeight) { const o = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`) }
  }
  document.activeElement.blur()
  const all = [document.body, ...main.querySelectorAll('*')].map((e) => getComputedStyle(e))
  for (const c of all) if (c.boxShadow !== 'none' || c.textShadow !== 'none' || /gradient/.test(c.backgroundImage) || c.backdropFilter !== 'none' || c.filter !== 'none') bad.push('a shadow, a gradient or a blur')
  for (const i of document.images) if (!i.getAttribute('width') || !i.getAttribute('height') || !i.hasAttribute('alt')) bad.push(`a picture without its size or its alt: ${i.src}`)
  const levels = [...main.querySelectorAll('h1,h2,h3')].map((h) => +h.tagName[1])
  if (levels[0] !== 1 || levels.filter((l) => l === 1).length !== 1 || levels.some((l, i) => i && l - levels[i - 1] > 1)) bad.push('a skipped level of heading')
  const r = (s) => document.querySelector(s).getBoundingClientRect(), hole = [...document.querySelectorAll('#scene .hole')].find(seen).getBoundingClientRect()
  const still = ['#ask', '.facts', '#jobs', '#last'].map((s) => Math.round(r(s).top + scrollY))
  return { bad: [...new Set(bad)], texts: lines.map(({ e, h, foot, ...q }) => ({ ...q, name: name(e) })), nearest, press: press.length, first: Math.round(Math.max(hole.bottom, r('#yes').bottom, r('#ask').bottom)), yes: Math.round(r('#yes').top), still, height: main.scrollHeight, h1: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize), h2: Math.max(...[...document.querySelectorAll('h2:not(#t-last)')].map((h) => parseFloat(getComputedStyle(h).fontSize))), headings: levels.length }
}

const hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
const problems = [], pairs = new Map(), rows = {}, clicks = [], late = {}
const b = await chromium.launch({ executablePath: exe })
async function grounds(tab, r, tag) {
  await tab.addStyleTag({ content: 'main *,main summary::after{color:transparent!important}' })
  const { data, info } = await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (const q of r.texts) {
    const seen = new Map(); let n = 0
    for (let y = Math.max(0, Math.ceil(q.t)); y <= Math.min(info.height - 1, q.b); y += 2) for (let x = Math.max(0, Math.ceil(q.l)); x <= Math.min(info.width - 1, q.r); x += 3) { const i = (y * info.width + x) * 3, k = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; seen.set(k, (seen.get(k) ?? 0) + 1); n++ }
    const text = hexOf(q.color)
    for (const [k, times] of seen) if (times / n > 0.04) {
      const ground = '#' + k.toString(16).padStart(6, '0').toUpperCase(), ratio = wcag(text, ground)
      pairs.set(`${text} ${ground}`, { text, ground, ratio, what: q.name })
      if (ratio < 4.5) problems.push(`${tag}: ${ratio.toFixed(2)}: ${q.name}, ${text} on ${ground}`)
    }
  }
}
const opened = () => { document.querySelectorAll('details').forEach((d) => { d.open = true }); return document.fonts.ready.then(() => 0) }
const colourOf = (tab) => tab.evaluate(() => getComputedStyle(document.querySelector('#yes use')).fill)
async function open([w, h], more = {}) {
  const phone = w < 1000, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, ...more }), tab = await ctx.newPage(), tag = `${w}${more.reducedMotion ? ' less motion' : ''}`
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`))
  const t = Date.now(), lap = (q) => process.argv.includes('--time') && console.log(tag, q, Date.now() - t)
  await tab.addInitScript({ content: `window.outlinePoints=${JSON.stringify(POINTS)}` })
  await tab.goto(base); await tab.evaluate(opened); lap('open')
  const one = await tab.evaluate(look, { NEAR })
  lap('look')
  if (phone && h > w && one.first > h) problems.push(`${tag}: the request, the hole or Yes ends at ${one.first} px of ${h}`)
  // a thing that is covered by another is a defect of the page and not a reason to wait: it is written down and pressed by its own event
  const press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => { problems.push(`${tag}: ${s} cannot be pressed, something covers it`); return tab.evaluate((q) => document.querySelector(q).click(), s) })
  await press('#left')
  if ((await tab.getAttribute('#scene', 'data-open')) !== 'no' || (await colourOf(tab)) !== (await tab.evaluate((c) => { const i = document.createElement('i'); i.style.color = c; document.body.append(i); const v = getComputedStyle(i).color; i.remove(); return v }, WAITS))) problems.push(`${tag}: a piece went into a hole that is not its own`)
  await tab.waitForTimeout(phone ? 20 : 280)
  // on another hole it must not lie on the request, on the line under it or on what there is to press
  for (const t of await tab.evaluate(() => { const y = document.querySelector('#yes').getBoundingClientRect(); return ['#ask', '#then', '#left', '#right'].filter((s) => { const n = document.createRange(); n.selectNodeContents(document.querySelector(s)); const r = s[1] < 'l' || s === '#then' ? n.getBoundingClientRect() : document.querySelector(s).getBoundingClientRect(); return Math.min(r.right, y.right) - Math.max(r.left, y.left) > 1 && Math.min(r.bottom, y.bottom) - Math.max(r.top, y.top) > 1 }) })) problems.push(`${tag}: on another hole the piece lies on ${t}`)
  await press('#right')
  await press('#yes')
  const moves = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return parseFloat(c.transitionDuration) > 0 || c.animationName !== 'none' }).length)
  if ((phone || more.reducedMotion) && moves) problems.push(`${tag}: ${moves} things can move`)
  await tab.waitForTimeout(phone ? 20 : 320)
  lap('pressed')
  const two = await tab.evaluate(look, { NEAR })
  lap('look 2')
  if (!/goes out/.test(await tab.textContent('#then')) || !(await tab.isVisible('#undo'))) problems.push(`${tag}: nothing is said after Yes, or no Undo`)
  for (const [state, r] of [['', one], [' yes', two]]) for (const t of r.bad) problems.push(`${tag}${state}: ${t}`)
  if (`${one.still}${one.height}` !== `${two.still}${two.height}`) problems.push(`${tag}: something jumps after Yes`)
  if (!Object.keys(more).length) rows[w] = one
  if (!Object.keys(more).length && [320, 390, 820, 1089, 1440].includes(w)) { await grounds(tab, two, `${tag} yes`); if (w === 390 || w === 1440) { await tab.reload(); await tab.evaluate(opened); await grounds(tab, one, tag) } }
  lap('end')
  await ctx.close()
}
// a font that comes a second and a half late: how far the first screen moves
async function lateFont([w, h]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 }), tab = await ctx.newPage()
  await tab.addInitScript(() => { window.cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.cls += e.value }).observe({ type: 'layout-shift', buffered: true }) })
  await tab.goto(`${base}?late`, { waitUntil: 'commit' }); await tab.waitForTimeout(1000)
  const early = await tab.evaluate(() => [...document.fonts].find((f) => /^"?Gabarito"?$/.test(f.family)).status)
  await tab.waitForTimeout(1300)
  late[w] = await tab.evaluate(() => window.cls)
  if (early === 'loaded') problems.push(`${w}: the late font was not late`)
  if (late[w] > 0.01) problems.push(`${w}: the first screen moves by ${late[w].toFixed(4)} when the font comes late`)
  await ctx.close()
}
// everything there is to press, once each, and what it did; the keys; a mouse that stands still while the page scrolls
async function hands() {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), tab = await ctx.newPage(), hit = (s) => tab.click(s, { timeout: 3000 }).catch(() => { problems.push(`by hand: ${s} cannot be pressed, something covers it`); return tab.evaluate((q) => document.querySelector(q).click(), s) }), press = (k) => tab.keyboard.press(k), on = (s, a) => tab.getAttribute(s, a)
  const must = async (what, got, want) => { const v = await got; if (v !== want) problems.push(`by hand: ${what}: ${v}, not ${want}`); return v === want }
  const did = (what, ok, then) => clicks.push(`| ${what} | ${then} | ${ok ? 'PASS' : 'FAIL'} |`)
  await tab.goto(base)
  const links = await tab.evaluate(() => [...document.querySelectorAll('.skip,main a')].map((a) => [a.textContent.trim().replace(/\s+/g, ' ') || 'mark', a.getAttribute('href')]))
  for (const [text, to] of links) {
    let ok = true, then
    if (to.startsWith('#')) { ok = !!(await tab.$(to)); then = `scrolls to the section \`${to}\`` } else if (/^https:/.test(to)) { ok = ['https://fractera.ai', 'https://github.com/Fractera/web4-node-starter-kit'].includes(to); then = `leads to ${to}` } else { ok = existsSync(join(page, to)) || to === 'GATE.md'; then = `opens \`${to}\` beside the page` }
    if (!ok) problems.push(`by hand: «${text}» leads nowhere: ${to}`)
    did(`Link «${text}»`, ok, then)
  }
  await tab.evaluate(() => scrollTo(0, 0)); await tab.click('a[href="#jobs"]'); await tab.waitForTimeout(100); await must('See how it works', tab.evaluate(() => Math.abs(document.querySelector('#jobs').getBoundingClientRect().top) < 60), true); await tab.evaluate(() => scrollTo(0, 0))
  const state = () => on('#scene', 'data-open'), hole = async () => (await on('#scene', 'data-at')) ?? 'its own'
  await hit('#left'); did('Button «One hole left»', await must('left', hole(), '2'), 'the piece lies on the hole to the left, stays on top and says so')
  await hit('#right'); did('Button «One hole right»', await must('right', hole(), 'its own'), 'the piece comes back over its own hole')
  await hit('#yes'); did('Button «Yes»', await must('Yes', state(), 'yes'), 'the piece drops into its hole and turns milk; the line says «It goes out to your channel now.»')
  await tab.waitForTimeout(330); const milk = hexOf(await colourOf(tab)); if (milk !== MILK) problems.push(`by hand: after Yes the piece is ${milk}`)
  await hit('#undo'); did('Button «Undo»', await must('Undo', state(), 'no'), 'the piece is lifted out, the question stands again'); await must('the focus after Undo', tab.evaluate(() => document.activeElement.id), 'yes')
  for (const [k, want] of [['ArrowLeft', '2'], ['ArrowLeft', '1'], ['ArrowLeft', '0'], ['ArrowLeft', 'its own'], ['ArrowRight', '0']]) { await press(k); await must(k, hole(), want) }
  await press('Enter'); await must('Enter from another hole', state(), 'yes'); await must('the piece is in its own hole', hole(), 'its own'); await press('Escape'); await must('Escape', state(), 'no'); await press('Space'); await must('Space', state(), 'yes'); await press('Space'); await must('Space again', state(), 'no')
  did('Keys on the board: left and right arrow, Enter, Space, Escape', !problems.some((p) => /^by hand: (Arrow|Enter|Space|Escape|the piece)/.test(p)), 'the arrows move the piece from hole to hole, Enter and Space say yes, Escape lifts it out')
  for (const [i, s] of (await tab.$$('summary')).entries()) { const text = (await s.textContent()).trim(), was = await s.evaluate((e) => e.parentElement.open); await s.click(); const now = await s.evaluate((e) => e.parentElement.open); await s.focus(); await press('Enter'); const back = await s.evaluate((e) => e.parentElement.open), ok = now !== was && back === was; if (!ok) problems.push(`by hand: the question ${i + 1} does not open and close`); did(`Question «${text}»`, ok, 'opens and closes, by mouse and by Enter') }
  await tab.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); await tab.mouse.move(300, 300); await tab.mouse.move(310, 300); await press('ArrowLeft'); await must('an arrow outside the scene', hole(), 'its own')
  const hand = () => tab.evaluate(() => 'hand' in document.querySelector('#scene').dataset)
  await tab.mouse.move(1000, 500); await must('the mouse over the board', hand(), true)
  await tab.evaluate(() => scrollTo(0, 2000)); await tab.waitForTimeout(100); await tab.mouse.move(1000, 510); await must('the mouse elsewhere', hand(), false)
  await tab.evaluate(() => scrollTo(0, 0)); await tab.waitForTimeout(200); await must('a scroll under a still mouse', hand(), false)
  await ctx.close()
}
const moved = {}
async function walks(w) { const { bad, most } = await walk(b, base, w); moved[w[0]] = most; for (const t of bad) problems.push(`${w[0]} mouse: ${t}`) }
async function everywhere() { const { bad, things } = await over(b, base); moved.things = things; for (const t of bad) problems.push(`1440 mouse: ${t}`) }
// a walk that lets the broken page pass proves nothing
async function spoiled() { const { bad, most } = await walk(b, base.replace('index', 'spoiled'), [1440, 900]); moved.spoiled = most; if (most <= MOST || !bad.some((t) => /was pressed/.test(t))) problems.push('the walk of the mouse does not see a board that jumps') }
const queue = [() => hands(), () => everywhere(), () => walks([1280, 720]), () => walks([1440, 900]), () => walks([1920, 1080]), () => spoiled(), ...WINDOWS.map((w) => () => open(w)), () => open([640, 450], { isMobile: false }), () => open([1440, 900], { reducedMotion: 'reduce' }), ...[[320, 640], [360, 640], [390, 844], [430, 932], [820, 1180], [1440, 900]].map((w) => () => lateFont(w))]
const T0 = Date.now(), said = (w) => process.argv.includes('--time') && console.log(`${((Date.now() - T0) / 1000).toFixed(1)} s ${w}`)
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) { try { const q = queue.shift(); await q(); said(`${q}`.slice(6, 40)) } catch (e) { problems.push(`not measured: ${e.message.split('\n')[0]}`) } } }))
await b.close(); server.close()
const every = Object.values(rows), low = [...pairs.values()].sort((x, y) => x.ratio - y.ratio)
const fill = { nearest: Math.floor(Math.min(...every.map((r) => r.nearest))), ends390: rows[390].first, ends360: rows[360].first, yes390: rows[390].yes, h1: Math.round(rows[1440].h1), h2: Math.round(rows[1440].h2), ratio: (rows[1440].h1 / rows[1440].h2).toFixed(2), press: rows[1440].press, headings: rows[1440].headings, lowest: low[0].ratio.toFixed(2), late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), things: moved.things, looks: (WINDOWS.length + 2) * 2, clicks: clicks.join('\n') }
const out = { key, problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: low.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })), late, fill }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], k = rest.replace(/^( yes| less motion)*: /, ''); short.set(k, [...new Set([...(short.get(k) ?? []), w])]) }
console.log([...short].slice(0, 70).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, clicks: clicks.length, late, moved }, null, 1)); console.log(out.pairs.map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
