// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished page in a browser without a window at every window of list.mjs, before
// and after «Yes» and «Undo», with all answers open, presses every thing there is to press, and writes measured.json. What is refused stands in look.mjs
// (words, papers, handwriting, coral, letters in a line, headings), in mouse.mjs (the walk of the mouse) and here: a weak pair read from a picture, a first
// screen of a phone that needs a scroll, a jump after «Yes» or with a late font, a movement after a key, on a phone or where less motion is asked for, a
// letter that shows before its turn, a line across an opening of the house, a second page at 200 % that is not whole, an error in the console.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { BACK, C, PEN, SCENES, WINDOWS } from './list.mjs'
import { written } from './hand.mjs'
import { HERE, THEN } from './words.mjs'
import { look } from './look.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { wcag } from './colour.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp'), total = written('Yes').total
const here = dirname(fileURLToPath(import.meta.url)), page = join(here, '..'), root = join(page, '..')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/<b id="n-\w+">\d+<\/b>|<span>(?:First drawn|Finished)[^<]*<\/span>/g, '').replace(/\s/g, '')
const key = createHash('sha256').update(same(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPES = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }, held = new Map()
const server = createServer(async (q, a) => { const u = q.url.split('?')[0], late = u.endsWith('.woff2') && q.headers.referer?.match(/late=(\d+)/)?.[1]; if (late) await held.get(late)?.gate; try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPES[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/web-typography/index.html`
const problems = [], pairs = new Map(), rows = {}, clicks = [], late = {}, moved = {}, pen = {}, ms = {}
const b = await chromium.launch({ executablePath: exe }), hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
const raw = async (tab, more) => sharp(await tab.screenshot(more)).removeAlpha().raw().toBuffer({ resolveWithObject: true })
async function grounds(tab, r, tag) {
  await tab.addStyleTag({ content: '.paper,.huge,.book{transform:none!important}main *{color:transparent!important}main .hand{visibility:hidden}main .waits{color:transparent!important}' })
  const { data, info } = await raw(tab, { fullPage: true })
  for (const q of r.texts) {
    const seen = new Map(); let n = 0
    for (let y = Math.max(0, Math.ceil(q.t)); y <= Math.min(info.height - 1, q.b); y += 2) for (let x = Math.max(0, Math.ceil(q.l)); x <= Math.min(info.width - 1, q.r); x += 3) { const i = (y * info.width + x) * 3, k = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; seen.set(k, (seen.get(k) ?? 0) + 1); n++ }
    const text = hexOf(q.color)
    for (const [k, times] of seen) if (times / n > 0.05) { const ground = '#' + k.toString(16).padStart(6, '0').toUpperCase(), ratio = wcag(text, ground); pairs.set(`${text} ${ground}`, { text, ground, ratio, what: q.name }); if (ratio < 4.5) problems.push(`${tag}: ${ratio.toFixed(2)}: ${q.name}, ${text} on ${ground}`) }
  }
}
const opened = () => { document.querySelectorAll('details').forEach((d) => { d.open = true }); return document.fonts.ready.then(() => new Promise((ok) => setTimeout(ok, 60))) }
async function doors(tab, w, tag) { const v = w < 600 ? 'm' : w < 1000 ? 't' : 'd', s = SCENES.house, box = await tab.evaluate(() => { const r = document.querySelector('#home .desk').getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height } }), { data, info } = await raw(tab, { fullPage: true, clip: box }), u = info.width / s.frame[v][0], bare = parseInt(C.ground.slice(1), 16)
  s.doors[v].forEach(([side, from, wide], i) => { const rule = (side === 'floor' ? s.rules[v][i][0] : s.rules[v][i][1]) * u, wall = (side === 'floor' ? s.walls[v][2] : s.walls[v][side === 'left' ? 0 : 1]) * u; let hit = 0, free = 0; for (let a = Math.ceil(from * u + 2); a < (from + wide) * u - 2; a++) if (Math.abs(a - rule) > 3) for (let c = -4; c <= 4; c++) { const [x, y] = side === 'floor' ? [a, Math.round(wall) + c] : [Math.round(wall) + c, a], k = (y * info.width + x) * 3; free++; if (((data[k] << 16) | (data[k + 1] << 8) | data[k + 2]) !== bare) hit++ }; if (!free || hit) problems.push(`${tag}: a line lies across door ${i + 1} of the house (${hit} of ${free} points)`) }) }
const state = (tab) => tab.evaluate(() => ({ said: document.querySelector('#scene').dataset.said, then: document.querySelector('#then').textContent, yes: document.querySelector('#yes').hidden, undo: document.querySelector('#undo').hidden, word: document.querySelector('#written').getAttribute('aria-hidden') }))
async function open([w, h], more = {}) {
  const phone = w < 1000 && !more.deviceScaleFactor, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, ...more }), tab = await ctx.newPage(), tag = `${w}${more.reducedMotion ? ' less motion' : ''}${more.deviceScaleFactor ? ' at 200 %' : ''}`
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) }); tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`))
  await tab.goto(base); await tab.evaluate(opened)
  const one = await tab.evaluate(look)
  if (phone && h > w && one.first.yes > h) problems.push(`${tag}: Yes ends at ${one.first.yes} px of ${h}`)
  if (`${one.counted}` !== `${one.told}`) problems.push(`${tag}: the page says ${one.told} characters, counted ${one.counted}`)
  if (!Object.keys(more).length) await doors(tab, w, tag)
  const press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => { problems.push(`${tag}: ${s} cannot be pressed`); return tab.evaluate((q) => document.querySelector(q).click(), s) })
  await press('#yes')
  const moves = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return c.transitionDuration.split(',').some((t) => parseFloat(t) > 0) || c.animationName !== 'none' }).length)
  if ((phone || more.reducedMotion) && moves) problems.push(`${tag}: ${moves} things can move`)
  await tab.waitForTimeout(phone ? 20 : total + 60)
  const said = await state(tab), two = await tab.evaluate(look)
  if (said.said !== 'yes' || said.then !== THEN || !said.yes || said.undo || said.word !== 'false') problems.push(`${tag}: after Yes: ${JSON.stringify(said)}`)
  if (two.waiting !== one.waiting - 1 || two.signed !== one.signed + 1) problems.push(`${tag}: ${one.waiting} lines wait and ${one.signed} are signed, after Yes ${two.waiting} and ${two.signed}`)
  if (`${one.still}` !== `${two.still}`) problems.push(`${tag}: something jumps after Yes: ${one.still} and ${two.still}`)
  if (Math.hypot(one.spot[0] - two.spot[0], one.spot[1] - two.spot[1]) > 1.5) problems.push(`${tag}: Undo stands at ${two.spot} and Yes stood at ${one.spot}`)
  await press('#undo'); await tab.waitForTimeout(phone ? 20 : total * BACK + 60)
  const back = await state(tab), three = await tab.evaluate(look)
  if (back.said !== 'no' || back.then !== HERE || back.yes || !back.undo || back.word !== 'true' || three.waiting !== one.waiting) problems.push(`${tag}: Undo does not bring it back: ${JSON.stringify(back)}`)
  for (const [s, r] of [['', one], [' yes', two], [' undo', three]]) for (const t of r.bad) problems.push(`${tag}${s}: ${t}`)
  if (!Object.keys(more).length) rows[w] = one
  if (!Object.keys(more).length && [320, 390, 820, 1440].includes(w)) await grounds(tab, one, tag)
  await ctx.close()
}
async function lateFont([w, h]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 }), tab = await ctx.newPage()
  await tab.addInitScript(() => { window.cls = 0; window.who = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.cls += e.value; for (const s of e.sources ?? []) window.who.push(s.node?.id || s.node?.className || s.node?.nodeName) } }).observe({ type: 'layout-shift', buffered: true }) })
  let free; held.set(String(w), { gate: new Promise((ok) => { free = ok }) }); const status = () => tab.evaluate(() => [...document.fonts].filter((f) => /^"?(Chivo|STIX Two Text)"?$/.test(f.family)).map((f) => f.status).join(' '))
  await tab.goto(`${base}?late=${w}`, { waitUntil: 'commit' }); await tab.waitForTimeout(1200); const early = await status(); free(); await tab.evaluate(() => document.fonts.ready.then(() => 0)); await tab.waitForTimeout(300)
  if ((await status()) !== 'loaded loaded' || /loaded/.test(early)) problems.push(`${w}: the fonts were not late: ${early}, ${await status()}`)
  late[w] = await tab.evaluate(() => window.cls); if (late[w] > 0.01) problems.push(`${w}: the first screen moves by ${late[w].toFixed(4)} when the fonts come late: ${await tab.evaluate(() => [...new Set(window.who)].join(', '))}`)
  await ctx.close()
}
// the pen: after every stroke only the letters that had their turn are there, and at the end the whole word is
async function strokes() {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), tab = await ctx.newPage(); await tab.goto(base); await tab.evaluate(opened)
  await tab.addStyleTag({ content: '#p-sheet{transform:none!important}.sign>.cross,.sign>.rule{visibility:hidden}' })
  const box = await tab.evaluate(() => { const g = document.querySelector('#written').getBoundingClientRect(); return { x: g.left, y: g.top, width: g.width, height: g.height } }), parts = await tab.evaluate(() => [...document.querySelectorAll('#written>g')].map((g) => { const r = g.querySelector('use').getBoundingClientRect(); return [r.left, r.right] }))
  const ink = async (k) => { await tab.addStyleTag({ content: PEN.map((_, i) => `#scene #m${i} .pen{stroke-dashoffset:${i < k ? 0 : 104}!important}`).join('') }); const { data, info } = await raw(tab, { clip: box }), on = new Uint8Array(info.width * info.height); for (let i = 0; i < on.length; i++) on[i] = data[i * 3] < 120 ? 1 : 0; return { on, w: info.width } }
  let early = 0, final; const amounts = []
  for (let k = 0; k <= PEN.length; k++) { const { on, w } = await ink(k); final = on; amounts.push(on.reduce((a, v) => a + v, 0)); const later = PEN.map((s, i) => [s, i]).filter(([s, i]) => i >= k && !PEN.slice(0, k).some((q) => q.on === s.on)).map(([, i]) => parts[i][0] - box.x); if (later.length) { const from = Math.min(...later), before = k ? Math.max(...parts.slice(0, k).map((q) => q[1] - box.x)) : 0; for (let i = 0; i < on.length; i++) if (on[i] && i % w > Math.max(from, before) + 1) early++ } }
  await tab.addStyleTag({ content: '#written mask{display:none}#written g{mask:none!important;clip-path:none!important}' }); const { data, info } = await raw(tab, { clip: box }); const full = new Uint8Array(data.length / 3); for (let i = 0; i < full.length; i++) full[i] = data[i * 3] < 120 ? 1 : 0; const last = final, W0 = info.width; let whole = 0, there = 0; for (let i = W0; i < full.length - W0; i++) if (full[i] && full[i - 1] && full[i + 1] && full[i - W0] && full[i + W0]) { whole++; if (last[i]) there++ } // the soft rim of a letter is left out
  Object.assign(pen, { early, covered: +((100 * there) / whole).toFixed(2), steps: amounts.map((a) => Math.round((100 * a) / whole)) })
  if (early) problems.push(`the pen: ${early} points of a later letter show early`); if (amounts[0]) problems.push(`the pen: ${amounts[0]} points before the first stroke`); if (pen.covered < 99.7) problems.push(`the pen: ${pen.covered} % of the word is there at the end`)
  await ctx.close()
}
// everything there is to press, once each, and what it did; the keys; a mouse that stands still while the page scrolls
async function hands() {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), tab = await ctx.newPage(), press = (k) => tab.keyboard.press(k), focus = () => tab.evaluate(() => document.activeElement.id), said = () => tab.getAttribute('#scene', 'data-said')
  const must = (what, v, want) => { if (v !== want) problems.push(`by hand: ${what}: ${v}, not ${want}`); return v === want }, did = (what, ok, then) => clicks.push(`| ${what} | ${then} | ${ok ? 'PASS' : 'FAIL'} |`)
  await tab.goto(base); await tab.evaluate(() => document.fonts.ready.then(() => 0))
  for (const [text, to] of await tab.evaluate(() => [...document.querySelectorAll('.skip,main a')].map((a) => [a.textContent.trim().replace(/\s+/g, ' ') || 'mark', a.getAttribute('href')]))) {
    let ok, then
    if (to.startsWith('#')) { ok = !!(await tab.$(to)); then = `scrolls to the section \`${to}\`` } else if (/^https:/.test(to)) { ok = ['https://fractera.ai', 'https://github.com/Fractera/web4-node-starter-kit'].includes(to); then = `leads to ${to}` } else { ok = existsSync(join(page, to)) || to === 'DIRECTION.md'; then = `opens \`${to}\` beside the page` }
    if (!ok) problems.push(`by hand: «${text}» leads nowhere: ${to}`); did(`Link «${text}»`, ok, then)
  }
  await tab.click('a[href="#jobs"]'); await tab.waitForTimeout(100); must('See how it works', await tab.evaluate(() => Math.abs(document.querySelector('#jobs').getBoundingClientRect().top) < 60), true); await tab.evaluate(() => scrollTo(0, 0))
  // the time the hand needs, looked at in every picture the browser draws
  const film = (t) => tab.evaluate((t) => new Promise((ok) => { const p = [...document.querySelectorAll('.pen')], t0 = performance.now(), all = []; const f = () => { all.push([performance.now() - t0, ...p.map((e) => parseFloat(getComputedStyle(e).strokeDashoffset))]); performance.now() - t0 < t ? requestAnimationFrame(f) : ok(all) }; f() }), t), done = (all, v) => Math.round(all.find((q) => q.slice(1).every((x) => Math.abs(x - v) < 0.5))?.[0] ?? 9999)
  const at = await tab.evaluate(() => { const r = document.querySelector('#yes').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] })
  await tab.mouse.move(at[0] - 40, at[1] - 60); await tab.mouse.move(...at); must('the mouse over the sheet', await tab.evaluate(() => 'hover' in document.querySelector('#scene').dataset), true); await tab.mouse.down(); await tab.mouse.up()
  const go = await film(total + 200); ms.done = done(go, 0); for (const q of go) for (let i = 2; i < q.length; i++) if (q[i] < 103 && q[i - 1] > 1) problems.push(`by hand: stroke ${i} begins before stroke ${i - 1} ends`)
  did('Button «Yes»', must('Yes', await said(), 'yes'), `the word is written on the line in ${total} ms, the line and its cross take the quiet colour, «${THEN}» stands beside the button`)
  await tab.click('#undo'); ms.back = done(await film(total * BACK + 200), 104); did('Button «Undo»', must('Undo', await said(), 'no') && must('the focus after Undo', await focus(), 'yes'), 'the writing goes the way it came, faster, and the line waits again')
  if (ms.done > 620 || ms.done < 440 || ms.back >= ms.done) problems.push(`by hand: Yes needs ${ms.done} ms and Undo ${ms.back}`)
  await tab.mouse.move(300, 60); await tab.mouse.move(200, 60); await tab.waitForTimeout(200)
  for (const [k, want, on] of [['Enter', 'yes', 'undo'], ['Escape', 'no', 'yes'], ['Space', 'yes', 'undo'], ['Space', 'no', 'yes']]) { await press(k); const now = await tab.evaluate(() => [...document.querySelectorAll('.pen')].map((e) => parseFloat(getComputedStyle(e).strokeDashoffset))); must(k, await said(), want); if (now.some((v) => Math.abs(v - (want === 'yes' ? 0 : 104)) > 0.5)) problems.push(`by hand: after the key ${k} something moves`); must(`the focus after ${k}`, await focus(), on) }
  await press('Tab'); must('Tab from Yes', await tab.evaluate(() => document.activeElement.getAttribute('href')), 'https://fractera.ai'); await press('Shift+Tab'); must('Shift and Tab', await focus(), 'yes')
  did('Keys on the sheet: Enter, Space, Escape', !problems.some((p) => /^by hand: (Enter|Space|Escape|after the key|the focus after)/.test(p)), 'Enter and Space say yes or take it back, Escape takes it back, at once and without a movement; the focus goes to the button that is there')
  for (const [i, s] of (await tab.$$('summary')).entries()) { const text = (await s.textContent()).trim(), is = () => s.evaluate((e) => e.parentElement.open), was = await is(); await s.click(); const now = await is(); await s.focus(); await press('Enter'); const ok = now !== was && (await is()) === was; if (!ok) problems.push(`by hand: the question ${i + 1} does not open and close`); did(`Question «${text}»`, ok, 'opens and closes, by mouse and by Enter') }
  await tab.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); await tab.mouse.move(300, 200); await tab.mouse.move(310, 200); await press('Escape'); must('a key outside the sheet', await said(), 'no')
  await tab.evaluate(() => scrollTo(0, 2400)); await tab.waitForTimeout(80); await tab.mouse.move(1100, 500); await tab.evaluate(() => scrollTo(0, 0)); await tab.waitForTimeout(200); must('a scroll under a still mouse', await tab.evaluate(() => 'hover' in document.querySelector('#scene').dataset), false)
  await ctx.close()
}
async function walks(w) { const { bad, most } = await walk(b, base, w); moved[w[0]] = most; for (const t of bad) problems.push(`${w[0]} mouse: ${t}`) }
async function everywhere() { const { bad, things } = await over(b, base); moved.things = things; for (const t of bad) problems.push(`1440 mouse: ${t}`) }
async function spoiled() { const { bad, most } = await walk(b, base.replace('index', 'spoiled'), [1440, 900]); moved.spoiled = most; if (most <= MOST || !bad.some((t) => /the scene moved/.test(t))) problems.push('the walk of the mouse does not see a scene that jumps') }
const quick = process.argv.includes('--quick'), queue = [() => hands(), () => everywhere(), () => walks([1280, 720]), () => walks([1440, 900]), () => walks([1920, 1080]), () => spoiled(), () => strokes(), ...WINDOWS.filter(([w]) => !quick || [320, 360, 390, 600, 820, 1000, 1440].includes(w)).map((w) => () => open(w)), () => open([720, 450], { deviceScaleFactor: 2 }), () => open([640, 360], { deviceScaleFactor: 2 }), () => open([1440, 900], { reducedMotion: 'reduce' }), ...[[320, 640], [360, 640], [390, 844], [430, 932], [820, 1180], [1440, 900]].map((w) => () => lateFont(w))]
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) { try { await queue.shift()() } catch (e) { problems.push(`not measured: ${e.message.split('\n')[0]}`) } } }))
await b.close(); server.close()
const every = Object.values(rows), low = [...pairs.values()].sort((x, y) => x.ratio - y.ratio), W = rows[1440], P = rows[390], role = (r) => r.roles.map((q) => `| ${q.join(' | ')} |`).join('\n'), floor = (v) => Math.floor(v * 10) / 10
const fill = W && P && { rawCount: W.counted[0], setCount: W.counted[1], rawPhone: P.counted[0], setPhone: P.counted[1], end: Math.floor(Math.min(...every.map((r) => r.end))), near: floor(Math.min(...every.map((r) => r.near))), air: Math.min(...every.map((r) => r.air)), side: Math.min(...every.map((r) => r.side)), nearSlip: floor(Math.min(...every.map((r) => r.nearSlip))), smallest: Math.min(...every.map((r) => r.smallest)), wideN: W.lines.n, wideMin: W.lines.min, wideMid: W.lines.mid, wideMax: W.lines.max, wideUnder: W.lines.under, phoneN: P.lines.n, phoneMin: P.lines.min, phoneMid: P.lines.mid, phoneMax: P.lines.max, phoneUnder: P.lines.under, longest: Math.max(...every.map((r) => Math.max(r.lines.max, r.lines.ends))), ends390: P.first.yes, ends360: rows[360].first.yes, waiting: W.waiting, signedNow: W.signed, press: W.press, headings: W.headings, lowest: (Math.floor(low[0].ratio * 100) / 100).toFixed(2), rolesWide: role(W), rolesPhone: role(P), late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), things: moved.things, covered: pen.covered, early: pen.early, ...ms, looks: (WINDOWS.length + 3) * 3, clicks: clicks.join('\n') }
const out = { key, problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: low.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })), late, fill }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], k = rest.replace(/^( yes| undo| less motion| at 200 %)*: /, '').replace(/^-?[\d.]+ px to/, 'px to'); short.set(k, [...new Set([...(short.get(k) ?? []), w])]) }
console.log([...short].slice(0, 80).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, clicks: clicks.length, late, moved, pen, rolesWide: 0, rolesPhone: 0 })); console.log(out.pairs.slice(0, 5).map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
