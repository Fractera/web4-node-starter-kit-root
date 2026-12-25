// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished page in a browser without a window at every window of
// list.mjs, before and after «Yes», with all answers open, presses every thing there is to press, and writes measured.json. The ground of a word is
// read from a picture of the page with its words made invisible.
// Refused: a pair under 4.5 : 1 · a word nearer than 28 px to a plate it does not belong to, a word that leaves its plate, is cut by the window or
// lies on another · a plate off its ground line or at another angle than the counted one · a thing to press under 44 px, covered, without a name, a
// pointer or a visible focus, or that does nothing · text under 13 px · a first screen of a phone that needs a scroll for the request, the row or
// «Yes» · something that jumps after «Yes» or when the font comes late · a movement after a key, on a phone, where less motion is asked for, or longer
// than 800 ms · a last heading nearer than 20 px to the end of its section · an error in the console · a shadow, a gradient, capitals set by style.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { GO, MILK, NEAR, UP, WAITS, WINDOWS } from './list.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { moves } from './rows.mjs'
import { wcag } from './colour.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = dirname(here), root = dirname(page)
const clean = (h) => h.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')
const key = createHash('sha256').update(clean(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPE = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }
const server = createServer((q, a) => { const [u, late] = q.url.split('?'); setTimeout(() => { try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPE[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } }, u.endsWith('.woff2') && /late/.test(q.headers.referer ?? '') ? 1500 : 0) })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/waza-ui/index.html`

function look({ NEAR }) {
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], lines = []
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim() || e.outerHTML).slice(0, 30)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const pen = document.createElement('canvas').getContext('2d'); pen.font = '430 100px "Reddit Sans Condensed"'
  const f = pen.measureText('Hx'), A = f.fontBoundingBoxAscent / 100, D = f.fontBoundingBoxDescent / 100, CAP = pen.measureText('H').actualBoundingBoxAscent / 100
  const holder = (e) => e.closest('p,h1,h2,h3,li,a,button,summary,th,td,time,.p')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), range = document.createRange()
    range.selectNodeContents(t)
    for (const b of range.getClientRects()) if (b.width > 2) { const foot = b.top + (b.height * A) / (A + D); lines.push({ e, on: e.closest('.p'), h: holder(e), l: b.left, r: b.right, t: foot - size * CAP, b: foot + size * (/[gjpqy,;()Q]/.test(t.data) ? 0.2 : 0.01), foot, size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none' || parseFloat(c.letterSpacing) > 0) bad.push(`capitals or wide letters by style: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.h !== b.h && !(a.on && a.on === b.on && a.on.id === 'yes') && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  // the plates: four corners, turned the way the browser turned them, and the ground line under them
  const drawn = [...main.querySelectorAll('.p')].filter((p) => p.offsetWidth && seen(p)).map((p) => {
    const c = getComputedStyle(p), M = c.transform === 'none' ? new DOMMatrix() : new DOMMatrix(c.transform), [ox, oy] = c.transformOrigin.split(' ').map(parseFloat), w = parseFloat(c.width), h = parseFloat(c.height), o = p.offsetParent.getBoundingClientRect(), L = o.left + parseFloat(c.left), T = o.top + p.offsetParent.clientHeight - parseFloat(c.bottom) - h
    const flow = c.position === 'relative', box = p.getBoundingClientRect(), pts = flow ? [[box.left, box.top], [box.right, box.top], [box.right, box.bottom], [box.left, box.bottom]] : [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => { const v = new DOMPoint(x - ox, y - oy).matrixTransform(M); return [L + ox + v.x, T + oy + v.y] })
    const r = parseFloat(c.borderTopLeftRadius), a = (Math.atan2(M.b, M.a) * 180) / Math.PI, k = r * (Math.abs(Math.cos((a * Math.PI) / 180)) + Math.abs(Math.sin((a * Math.PI) / 180)) - 1)
    return { p, w, h, a, pts, flow, low: Math.max(...pts.map((v) => v[1])) - k, ground: o.top + p.offsetParent.clientHeight - parseFloat(c.bottom), want: parseFloat(c.getPropertyValue('--A')) || 0 }
  })
  for (const d of drawn) if (!d.flow) { if (Math.abs(d.low - d.ground) > 0.6) bad.push(`a plate ${(d.low - d.ground).toFixed(1)} px off its ground: ${name(d.p)}`); if (Math.abs(d.a - d.want) > 0.1) bad.push(`a plate at ${d.a.toFixed(1)} and not at ${d.want}: ${name(d.p)}`) }
  // a word on a plate stays inside it, whichever way the plate is turned
  for (const d of drawn) for (const w of d.p.querySelectorAll(':scope>b,:scope>span,:scope>h3,:scope>p,:scope>a')) {
    const n = document.createRange(); n.selectNodeContents(w)
    const wide = Math.abs(d.a) > 0.1 ? w.offsetWidth : n.getBoundingClientRect().width, high = Math.abs(d.a) > 0.1 ? w.offsetHeight : n.getBoundingClientRect().height, air = d.w < 120 ? 5 : 8
    if (wide > d.w - 2 * air || high > d.h - 2 * air || w.scrollWidth > w.clientWidth + 1) bad.push(`a word at the edge of its plate: ${name(w)}`)
    if (Math.abs(d.a) <= 0.1) { const q = n.getBoundingClientRect(), b = d.p.getBoundingClientRect(); if (q.left < b.left + air || q.right > b.right - air || q.bottom > b.bottom - air || q.top < b.top + air) bad.push(`a word at the edge of its plate: ${name(w)}`) }
  }
  let nearest = Infinity
  const edge = (q, P) => { let m = Infinity; for (let i = 0; i < 4; i++) { const [ax, ay] = P[i], [bx, by] = P[(i + 1) % 4], n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) / 3)); for (let j = 0; j <= n; j++) { const x = ax + ((bx - ax) * j) / n, y = ay + ((by - ay) * j) / n; m = Math.min(m, Math.hypot(Math.max(x - q.r, q.l - x, 0), Math.max(y - q.b, q.t - y, 0))) } } return m }
  for (const d of drawn) {
    const l = Math.min(...d.pts.map((v) => v[0])), r = Math.max(...d.pts.map((v) => v[0])), t = Math.min(...d.pts.map((v) => v[1])), b = Math.max(...d.pts.map((v) => v[1]))
    for (const q of lines) { if (q.on || Math.hypot(Math.max(l - q.r, q.l - r, 0), Math.max(t - q.b, q.t - b, 0)) > 60) continue; const k = edge(q, d.pts); nearest = Math.min(nearest, k); if (k < NEAR) bad.push(`${Math.round(k)} px from a plate: ${name(q.e)}`) }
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
  const r = (s) => document.querySelector(s).getBoundingClientRect(), row = document.querySelector('.track').getBoundingClientRect()
  // the last words keep their distance from the end of the page's last section: the band of the showcase comes right after it
  const end = r('#last').bottom - Math.max(...lines.filter((q) => q.e.closest('#t-last')).map((q) => q.b)); if (end < 20) bad.push(`the last heading ends ${Math.round(end)} px above the end of its section`)
  const still = ['#ask', '.facts', '#jobs', '#last'].map((s) => Math.round(r(s).top + scrollY))
  return { end, bad: [...new Set(bad)], texts: lines.filter((q) => q.on?.id !== 'yes' || !/^matrix/.test(getComputedStyle(q.on).transform)).map(({ e, h, on, foot, ...q }) => ({ ...q, name: name(e) })), nearest, press: press.length, first: Math.round(Math.max(row.bottom, r('#yes').bottom, r('#ask').bottom)), yes: Math.round(r('#yes').top), still, height: main.scrollHeight, h1: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize), h2: Math.max(...[...document.querySelectorAll('h2:not(#t-last)')].map((h) => parseFloat(getComputedStyle(h).fontSize))), headings: levels.length }
}

const hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
const ms = {}, problems = [], pairs = new Map(), rows = {}, clicks = [], late = {}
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
const colourOf = (tab) => tab.evaluate(() => getComputedStyle(document.querySelector('#yes')).backgroundColor)
async function open([w, h], more = {}) {
  const phone = w < 1000, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, ...more }), tab = await ctx.newPage(), tag = `${w}${more.reducedMotion ? ' less motion' : ''}`
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`))
  const t = Date.now(), lap = (q) => process.argv.includes('--time') && console.log(tag, q, Date.now() - t)
  await tab.goto(base); await tab.evaluate(opened); lap('open')
  const one = await tab.evaluate(look, { NEAR })
  lap('look')
  if (phone && h > w && one.first > h) problems.push(`${tag}: the request, the row or Yes ends at ${one.first} px of ${h}`)
  // a thing that is covered by another is a defect of the page and not a reason to wait: it is written down and pressed by its own event
  const press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => { problems.push(`${tag}: ${s} cannot be pressed, something covers it`); return tab.evaluate((q) => document.querySelector(q).click(), s) })
  await press('#yes')
  const moves = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return parseFloat(c.transitionDuration) > 0 || c.animationName !== 'none' }).length)
  if ((phone || more.reducedMotion) && moves) problems.push(`${tag}: ${moves} things can move`)
  await tab.waitForTimeout(phone ? 20 : GO); await tab.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)).then(() => 0))
  lap('pressed')
  const two = await tab.evaluate(look, { NEAR })
  lap('look 2')
  if (!/All five are set now/.test(await tab.textContent('#then')) || !(await tab.isVisible('#undo'))) problems.push(`${tag}: nothing is said after Yes, or no Undo`)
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
  const early = await tab.evaluate(() => [...document.fonts].find((f) => /^"?Reddit Sans Condensed"?$/.test(f.family)).status)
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
    if (to.startsWith('#')) { ok = !!(await tab.$(to)); then = `scrolls to the section \`${to}\`` } else if (/^https:/.test(to)) { ok = ['https://fractera.ai', 'https://github.com/Fractera/web4-node-starter-kit'].includes(to); then = `leads to ${to}` } else { ok = existsSync(join(page, to)) || to === 'DIRECTION.md'; then = `opens \`${to}\` beside the page` }
    if (!ok) problems.push(`by hand: «${text}» leads nowhere: ${to}`)
    did(`Link «${text}»`, ok, then)
  }
  await tab.evaluate(() => scrollTo(0, 0)); await tab.click('a[href="#jobs"]'); await tab.waitForTimeout(100); await must('See how it works', tab.evaluate(() => Math.abs(document.querySelector('#jobs').getBoundingClientRect().top) < 60), true); await tab.evaluate(() => scrollTo(0, 0))
  const state = () => on('#scene', 'data-gone'), angles = () => tab.evaluate(() => [...document.querySelectorAll('#scene .p')].map((p) => { const c = getComputedStyle(p).transform, m = new DOMMatrix(c === 'none' ? undefined : c); return +((Math.atan2(m.b, m.a) * 180) / Math.PI).toFixed(1) })), flat = moves.d.map((q) => +q.a.toFixed(1))
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 0.2), up = flat.map(() => 0)
  // the way over, looked at in every picture the browser draws
  const film = (s, ms) => tab.evaluate(([s, ms]) => new Promise((ok) => { const out = [], P = [...document.querySelectorAll('#scene .p')]; const t0 = performance.now(); const f = () => { out.push([performance.now() - t0, P.map((p) => { const c = getComputedStyle(p).transform, m = new DOMMatrix(c === 'none' ? undefined : c); return (Math.atan2(m.b, m.a) * 180) / Math.PI })]); performance.now() - t0 < ms ? requestAnimationFrame(f) : ok(out) }; f() }), [s, ms])
  const at = await tab.evaluate(() => { const r = document.querySelector('#yes').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] })
  await tab.mouse.move(at[0] - 60, at[1]); await tab.mouse.move(...at); await tab.waitForTimeout(250)
  await tab.mouse.down(); await tab.mouse.up(); const down = await film('#yes', GO + 200)
  did('Button «Yes»', (await must('Yes', state(), 'yes')) && near(down.at(-1)[1], flat), 'the first plate leans on the second, the second on the third, to the edge; all turn milk; the line says «All five are set now.»')
  const order = flat.map((_, i) => down.find(([, a]) => a[i] > (i ? 0.5 : 2.5))?.[0] ?? -1), done = down.find(([, a]) => near(a, flat))?.[0] ?? 9999
  if (order.some((t, i) => t < 0 || (i && t <= order[i - 1]))) problems.push(`by hand: the plates do not go one after another: ${order.map(Math.round)}`)
  if (done > 800 || done < 450) problems.push(`by hand: the row needs ${Math.round(done)} ms`)
  const milk = hexOf(await colourOf(tab)); if (milk !== MILK) problems.push(`by hand: after Yes the first plate is ${milk}`)
  await tab.mouse.move(300, 760); await hit('#undo'); const back = await film('#undo', UP + 200), rose = back.find(([, a]) => a.slice(1).every((v) => v < 0.2))?.[0] ?? 9999
  did('Button «Undo»', await must('Undo', state(), 'no'), 'the row stands up again, the question is asked again'); await must('the focus after Undo', tab.evaluate(() => document.activeElement.id), 'yes')
  if (rose >= done) problems.push(`by hand: Undo needs ${Math.round(rose)} ms and Yes ${Math.round(done)}`)
  Object.assign(ms, { done: Math.round(done), rose: Math.round(rose) })
  for (const [k, want] of [['Enter', 'yes'], ['Escape', 'no'], ['Space', 'yes'], ['Space', 'no']]) { await press(k); const now = await angles(); await must(k, state(), want); if (!near(now, want === 'yes' ? flat : up)) problems.push(`by hand: after the key ${k} something moves: ${now}`) }
  await press('Enter'); await press('Tab'); await must('Tab from Yes', tab.evaluate(() => document.activeElement.textContent), 'See how it works'); await press('Shift+Tab'); await press('Shift+Tab'); await must('Shift and Tab', tab.evaluate(() => document.activeElement.id), 'undo'); await press('Enter'); await must('Enter on Undo', state(), 'no')
  did('Keys on the scene: Enter, Space, Escape', !problems.some((p) => /^by hand: (Enter|Space|Escape|after the key)/.test(p)), 'Enter and Space say yes, Escape takes it back, at once and without a movement')
  for (const [i, s] of (await tab.$$('summary')).entries()) { const text = (await s.textContent()).trim(), was = await s.evaluate((e) => e.parentElement.open); await s.click(); const now = await s.evaluate((e) => e.parentElement.open); await s.focus(); await press('Enter'); const back = await s.evaluate((e) => e.parentElement.open), ok = now !== was && back === was; if (!ok) problems.push(`by hand: the question ${i + 1} does not open and close`); did(`Question «${text}»`, ok, 'opens and closes, by mouse and by Enter') }
  await tab.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); await tab.mouse.move(300, 200); await tab.mouse.move(310, 200); await press('Escape'); await must('a key outside the scene', state(), 'no')
  const hand = () => tab.evaluate(() => 'hand' in document.querySelector('#scene').dataset)
  await tab.mouse.move(1000, 500); await tab.mouse.move(1004, 600); await must('the mouse over the scene', hand(), true)
  await tab.evaluate(() => scrollTo(0, 2000)); await tab.waitForTimeout(100); await tab.mouse.move(1000, 510); await must('the mouse elsewhere', hand(), false)
  await tab.evaluate(() => scrollTo(0, 0)); await tab.waitForTimeout(200); await must('a scroll under a still mouse', hand(), false)
  await ctx.close()
}
const moved = {}
async function walks(w) { const { bad, most } = await walk(b, base, w); moved[w[0]] = most; for (const t of bad) problems.push(`${w[0]} mouse: ${t}`) }
async function everywhere() { const { bad, things } = await over(b, base); moved.things = things; for (const t of bad) problems.push(`1440 mouse: ${t}`) }
// a walk that lets the broken page pass proves nothing
async function spoiled() { const { bad, most } = await walk(b, base.replace('index', 'spoiled'), [1440, 900]); moved.spoiled = most; if (most <= MOST || !bad.some((t) => /the scene moved/.test(t))) problems.push('the walk of the mouse does not see a scene that jumps') }
const queue = [() => hands(), () => everywhere(), () => walks([1280, 720]), () => walks([1440, 900]), () => walks([1920, 1080]), () => spoiled(), ...WINDOWS.map((w) => () => open(w)), () => open([640, 450], { isMobile: false }), () => open([1440, 900], { reducedMotion: 'reduce' }), ...[[320, 640], [360, 640], [390, 844], [430, 932], [820, 1180], [1440, 900]].map((w) => () => lateFont(w))]
const T0 = Date.now(), said = (w) => process.argv.includes('--time') && console.log(`${((Date.now() - T0) / 1000).toFixed(1)} s ${w}`)
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) { try { const q = queue.shift(); await q(); said(`${q}`.slice(6, 40)) } catch (e) { problems.push(`not measured: ${e.message.split('\n')[0]}`) } } }))
await b.close(); server.close()
const every = Object.values(rows), low = [...pairs.values()].sort((x, y) => x.ratio - y.ratio)
const fill = { end: Math.floor(Math.min(...every.map((r) => r.end))), nearest: Math.floor(Math.min(...every.map((r) => r.nearest))), ends390: rows[390].first, ends360: rows[360].first, yes390: rows[390].yes, h1: Math.round(rows[1440].h1), h2: Math.round(rows[1440].h2), ratio: (rows[1440].h1 / rows[1440].h2).toFixed(2), press: rows[1440].press, headings: rows[1440].headings, lowest: low[0].ratio.toFixed(2), late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), ...ms,  things: moved.things, looks: (WINDOWS.length + 2) * 2, clicks: clicks.join('\n') }
const out = { key, problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: low.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })), late, fill }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], k = rest.replace(/^( yes| less motion)*: /, ''); short.set(k, [...new Set([...(short.get(k) ?? []), w])]) }
console.log([...short].slice(0, 70).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, clicks: clicks.length, late, moved }, null, 1)); console.log(out.pairs.map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
