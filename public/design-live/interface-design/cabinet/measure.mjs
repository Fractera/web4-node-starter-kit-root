// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished page in a browser without a window at every window of
// list.mjs, before and after «Yes», with all answers open, presses every thing there is to press, and writes measured.json. The ground of a word is
// read from a picture of the page with its words made invisible.
// Refused: a pair under 4.5 : 1 · a word on the ground nearer than 28 px to a drawer, a word that leaves its drawer, is cut by the window or lies on
// another · shut drawers that do not end on one line, orange on a drawer that does not stand out · a thing to press under 44 px, covered, without a
// name, a pointer or a visible focus, or that does nothing · text under 13 px · a first screen of a phone that needs a scroll for the drawer, the request
// or «Yes» · a request that can still be read while its drawer is going in · something that jumps after «Yes» or when the font comes late · a movement
// after a key, on a phone or where less motion is asked for · a last heading nearer than 32 px to the end of its section · an error in the console ·
// a shadow, a gradient, a round corner, capitals set by style.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { FADE, FRONTS, HOME, NEAR, OUT, SEAM, WINDOWS } from './list.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { cabinets } from './drawers.mjs'
import { wcag } from './colour.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = dirname(here), root = dirname(page)
const clean = (h) => h.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')
const key = createHash('sha256').update(clean(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPE = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }
const held = new Map() // a font asked for by a page with ?late=… is held until the measuring lets it go: no race with a busy computer
const server = createServer(async (q, a) => { const u = q.url.split('?')[0], late = u.endsWith('.woff2') && q.headers.referer?.match(/late=(\d+)/)?.[1]; if (late) await held.get(late)?.gate; try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPE[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/interface-design/index.html`

function look({ NEAR }) {
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], lines = []
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim() || e.outerHTML).slice(0, 30)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const pen = document.createElement('canvas').getContext('2d'); pen.font = '430 100px "Work Sans"'
  const f = pen.measureText('Hx'), A = f.fontBoundingBoxAscent / 100, D = f.fontBoundingBoxDescent / 100, CAP = pen.measureText('H').actualBoundingBoxAscent / 100
  const holder = (e) => e.closest('p,h1,h2,h3,li,a,button,summary,th,td,figcaption')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), range = document.createRange()
    range.selectNodeContents(t)
    for (const b of range.getClientRects()) if (b.width > 2) { const foot = b.top + (b.height * A) / (A + D); lines.push({ e, on: e.closest('.dr'), h: holder(e) ?? e, l: b.left, r: b.right, t: foot - size * CAP, b: foot + size * (/[gjpqy,;()Q]/.test(t.data) ? 0.22 : 0.01), size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none' || parseFloat(c.letterSpacing) > 0) bad.push(`capitals or wide letters by style: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.h !== b.h && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  for (const q of lines) { const c = q.e.closest('.cab'); if (c && getComputedStyle(c).overflowY !== 'visible') { const k = c.getBoundingClientRect(); if (q.b > k.bottom || q.t < k.top) bad.push(`cut by its cabinet: ${name(q.e)}`) } }
  // the drawers, as the browser put them; what the window cuts is not seen
  const box = (e) => { const b = e.getBoundingClientRect(); return { e, l: b.left, r: b.right, t: b.top, b: b.bottom } }
  const drawn = [...main.querySelectorAll('.dr,.body')].filter((e) => !e.closest('.squint') && seen(e)).map(box)
  // every word on a drawer stays inside it, with air
  for (const q of lines) if (q.on) { const d = q.on.getBoundingClientRect(); if (q.l < d.left + 8 || q.r > d.right - 8 || q.t < d.top + 7 || q.b > d.bottom - 5) bad.push(`a word at the edge of its drawer: ${name(q.e)}`) }
  // and every word on the ground keeps away from all of them
  let nearest = Infinity
  for (const d of drawn) for (const q of lines) { if (q.on) continue; const k = Math.hypot(Math.max(d.l - q.r, q.l - d.r, 0), Math.max(d.t - q.b, q.t - d.b, 0)); nearest = Math.min(nearest, k); if (k < NEAR) bad.push(`${Math.round(k)} px from a drawer: ${name(q.e)}`) }
  // the shut drawers of a cabinet end on one line, and a drawer is orange when it stands out, and only then
  const orange = getComputedStyle(document.documentElement).getPropertyValue('--waiting').trim().match(/\w\w/g).map((h) => parseInt(h, 16)).join(', ')
  let outs = 0
  for (const cab of main.querySelectorAll('.cab')) {
    if (cab.closest('.squint')) continue
    const list = [...cab.querySelectorAll('.dr')].filter(seen).map(box), right = cab.querySelector('.dr.right'), edge = (d) => (right ? d.r : d.l), lit = (d) => getComputedStyle(d.e).backgroundColor === `rgb(${orange})`, shut = list.filter((d) => !lit(d))
    if (shut.length && Math.max(...shut.map(edge)) - Math.min(...shut.map(edge)) > 0.6) bad.push(`the shut drawers do not end on one line: ${name(cab)}`)
    for (const d of list) if (lit(d)) { outs++; const by = right ? edge(d) - edge(shut[0]) : edge(shut[0]) - edge(d); if (by < 12) bad.push(`an orange drawer stands out by ${Math.round(by)} px: ${name(cab)}`) }
  }
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen)
  for (const a of press) {
    const b = a.getBoundingClientRect(), c = getComputedStyle(a)
    if (b.height < 43.9 || b.width < 43.9) bad.push(`${Math.round(b.width)} × ${Math.round(b.height)} to press: ${name(a)}`)
    if (b.left < 0 || b.right > vw) bad.push(`a button cut by the window: ${name(a)}`)
    if (a.scrollWidth > a.clientWidth + 1 && getComputedStyle(a).whiteSpace === 'nowrap') bad.push(`words wider than their button: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${name(a)}`)
    if (c.cursor !== 'pointer') bad.push(`no pointer: ${name(a)}`)
    a.focus({ preventScroll: true, focusVisible: true })
    if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    if (b.top > 0 && b.bottom < innerHeight) { const o = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`) }
  }
  document.activeElement.blur()
  const all = [document.body, ...main.querySelectorAll('*')].map((e) => getComputedStyle(e))
  for (const c of all) if (c.boxShadow !== 'none' || c.textShadow !== 'none' || /gradient/.test(c.backgroundImage) || c.backdropFilter !== 'none' || c.filter !== 'none' || parseFloat(c.borderTopLeftRadius) > 0) bad.push('a shadow, a gradient, a blur or a round corner')
  for (const i of document.images) if (!i.getAttribute('width') || !i.getAttribute('height') || !i.hasAttribute('alt')) bad.push(`a picture without its size or its alt: ${i.src}`)
  const levels = [...main.querySelectorAll('h1,h2,h3')].map((h) => +h.tagName[1])
  if (levels[0] !== 1 || levels.filter((l) => l === 1).length !== 1 || levels.some((l, i) => i && l - levels[i - 1] > 1)) bad.push('a skipped level of heading')
  const r = (s) => document.querySelector(s).getBoundingClientRect(), drawer = r('#drawer')
  // the last words keep their distance from the end of the page's last section: the band of the showcase comes right after it
  const end = r('#last').bottom - Math.max(...lines.filter((q) => q.e.closest('#t-last')).map((q) => q.b)); if (end < 32) bad.push(`the last heading ends ${Math.round(end)} px above the end of its section`)
  const still = ['h1', '#scene', '.facts', '#jobs', '#last'].map((s) => Math.round(r(s).top + scrollY))
  // what the page is made of, for SYSTEM.md
  const px = (s, k) => +parseFloat(getComputedStyle(document.querySelector(s))[k]).toFixed(1), of = (list) => [...new Set(list)].sort((a, b) => a - b), sizes = {}
  for (const q of lines) sizes[Math.round(q.size)] = (sizes[Math.round(q.size)] ?? 0) + 1
  const system = { sizes: Object.entries(sizes).map(([k, n]) => `${k} (${n})`).join(', '), weights: of(lines.map((q) => +getComputedStyle(q.e).fontWeight)).join(', '), btn: [px('.say .btn', 'height'), px('#steps>.btn', 'height'), px('#steps>.btn', 'paddingLeft'), px('#steps>.btn', 'fontSize'), px('#steps>.btn', 'fontWeight')], yes: [Math.round(r('#yes').width), Math.round(r('#yes').height), px('#yes', 'fontSize')], seam: px('#jobs .dr', 'borderTopWidth'), gap: px('#jobs', 'paddingTop'), side: px('#jobs', 'paddingLeft'), body: [px('body', 'fontSize'), px('body', 'lineHeight')], row: px('tbody td', 'paddingTop'), question: px('summary', 'minHeight') }
  return { end, outs, system, bad: [...new Set(bad)], texts: lines.map(({ e, h, on, ...q }) => ({ ...q, name: name(e) })), nearest, press: press.length, first: Math.round(Math.max(drawer.bottom, r('#yes').bottom)), yes: Math.round(r('#yes').top), still, height: main.scrollHeight, h1: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize), h2: Math.max(...[...document.querySelectorAll('h2:not(#t-last)')].map((h) => parseFloat(getComputedStyle(h).fontSize))), headings: levels.length }
}

const hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
let away = 0
const share = {}, ms = {}, problems = [], pairs = new Map(), rows = {}, clicks = [], late = {}
const b = await chromium.launch({ executablePath: exe })
async function grounds(tab, r, tag) {
  await tab.addStyleTag({ content: 'main *,main summary::after{color:transparent!important}' })
  const { data, info } = await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  if (tag === '1440') { let all = 0, top = 0; for (let i = 0, n = 0; i < data.length; i += 3, n++) if (data[i] === 255 && data[i + 1] === 138 && data[i + 2] === 61) { all++; if (n < info.width * 900) top++ } share.all = ((100 * all) / (info.width * info.height)).toFixed(1); share.first = ((100 * top) / (info.width * 900)).toFixed(1) }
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
const colourOf = (tab) => tab.evaluate(() => getComputedStyle(document.querySelector('#drawer')).backgroundColor)
// The drawer that went home is drawn as the shut ones beside it. Read from a picture, not from the style: in the row of the pull and in a row without it, where
// does the first line begin and end, how many lines are there, and is there anything but ground between the pull and the face?
async function alike(tab, tag) {
  const list = await tab.evaluate(() => { scrollTo(0, 0); return [...document.querySelectorAll('#scene .dr')].filter((e) => e.checkVisibility()).map((e) => { const b = e.getBoundingClientRect(); return { mine: e.id === 'drawer', pw: parseFloat(getComputedStyle(e, '::before').width), l: b.left, t: b.top, h: b.height } }).filter((b) => b.t + b.h / 2 < innerHeight) })
  const { data, info } = await sharp(await tab.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true }), seam = parseInt(SEAM.slice(1), 16), k = info.width / (await tab.evaluate(() => innerWidth))
  const runs = (l, y, pw) => { const out = []; let on = false; for (let x = Math.round((l - pw - 1.5) * k); x < (l + 9) * k; x++) { const i = (Math.round(y * k) * info.width + x) * 3, hit = [16, 8, 0].every((s, j) => Math.abs(data[i + j] - ((seam >> s) & 255)) < 24); if (hit && !on) out.push([x / k, x / k]); if (hit) out.at(-1)[1] = (x + 1) / k; on = hit } return out }
  const seen = list.map((b) => ({ ...b, pull: runs(b.l, b.t + b.h / 2, b.pw), face: runs(b.l, b.t + b.h * 0.2, b.pw) })), mine = seen.find((b) => b.mine)
  for (const b of seen) for (const part of ['pull', 'face']) { if (b[part].length !== 1) problems.push(`${tag} yes: ${b.mine ? 'the drawer that went home' : 'a shut drawer'} has ${b[part].length} lines at its ${part}, not one`); else if (!b.mine && mine[part].length === 1) { const off = Math.max(...[0, 1].map((i) => Math.abs(b[part][0][i] - mine[part][0][i]))); away = Math.max(away, off); if (off > 1) problems.push(`${tag} yes: the ${part} of the drawer that went home is ${off.toFixed(1)} px off its neighbour's`) } }
}
async function open([w, h], more = {}) {
  const phone = w < 1000, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, ...more }), tab = await ctx.newPage(), tag = `${w}${more.reducedMotion ? ' less motion' : ''}`
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`))
  const t = Date.now(), lap = (q) => process.argv.includes('--time') && console.log(tag, q, Date.now() - t)
  await tab.goto(base); await tab.evaluate(opened); lap('open')
  const one = await tab.evaluate(look, { NEAR })
  lap('look')
  if (phone && h > w && one.first > h) problems.push(`${tag}: the drawer, the request or Yes ends at ${one.first} px of ${h}`)
  // a thing that is covered by another is a defect of the page and not a reason to wait: it is written down and pressed by its own event
  const press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => { problems.push(`${tag}: ${s} cannot be pressed, something covers it`); return tab.evaluate((q) => document.querySelector(q).click(), s) })
  await press('#yes')
  const moves = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return parseFloat(c.transitionDuration) > 0 || c.animationName !== 'none' }).length)
  if ((phone || more.reducedMotion) && moves) problems.push(`${tag}: ${moves} things can move`)
  await tab.waitForTimeout(phone ? 20 : FADE + HOME); await tab.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)).then(() => 0))
  lap('pressed')
  await alike(tab, tag)
  const two = await tab.evaluate(look, { NEAR })
  lap('look 2')
  if (!/at noon/.test(await tab.textContent('#then')) || !(await tab.isVisible('#undo')) || (await tab.isVisible('#yes')) || (await tab.getAttribute('#ask', 'aria-hidden')) !== 'true') problems.push(`${tag}: after Yes nothing is said, there is no Undo, or the request can still be read out`)
  for (const [state, r] of [['', one], [' yes', two]]) for (const t of r.bad) problems.push(`${tag}${state}: ${t}`)
  if (one.outs !== two.outs + 1) problems.push(`${tag}: ${one.outs} orange drawers before Yes and ${two.outs} after`)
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
  let free; held.set(String(w), { gate: new Promise((ok) => { free = ok }) })
  const status = () => tab.evaluate(() => [...document.fonts].find((f) => /^"?Work Sans"?$/.test(f.family)).status)
  await tab.goto(`${base}?late=${w}`, { waitUntil: 'commit' }); await tab.waitForTimeout(1500)
  const early = await status()
  free(); await tab.evaluate(() => document.fonts.ready.then(() => 0)); await tab.waitForTimeout(300)
  if ((await status()) !== 'loaded') problems.push(`${w}: the late font never came`)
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
  const state = () => on('#scene', 'data-said'), place = () => tab.evaluate(() => document.querySelector('#drawer').getBoundingClientRect().left), out = await place(), way = cabinets.hero.d.list.find((q) => q.reach).reach, near = (x, y) => Math.abs(x - y) < 0.6
  // the way home, looked at in every picture the browser draws: where the drawer is, and how much of the request can still be read
  const film = (ms) => tab.evaluate((ms) => new Promise((ok) => { const all = [], d = document.querySelector('#drawer'), a = document.querySelector('#ask'), l = document.querySelector('.after'), u = document.querySelector('#undo'), t0 = performance.now(); const f = () => { const t = performance.now() - t0; all.push([t, d.getBoundingClientRect().left, +getComputedStyle(a).opacity, +getComputedStyle(l).opacity, u.getBoundingClientRect().right]); t < ms ? requestAnimationFrame(f) : ok(all) }; f() }), ms)
  const at = await tab.evaluate(() => { const r = document.querySelector('#yes').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] })
  await tab.mouse.move(at[0] - 60, at[1]); await tab.mouse.move(...at); await tab.waitForTimeout(250); const gave = (await place()) - out
  if (gave < 4 || gave > 16) problems.push(`by hand: under the mouse the drawer gives ${gave.toFixed(1)} px`)
  await tab.mouse.down(); await tab.mouse.up(); const go = await film(FADE + HOME + 200), home = out + way
  did('Button «Yes»', (await must('Yes', state(), 'yes')) && near(go.at(-1)[1], home), 'the request fades, the drawer slides home until its front is flush and takes a quiet brown; the line says «It goes to your channel at noon.»')
  const done = go.find(([, x]) => near(x, home))?.[0] ?? 9999, first = go.find(([, x]) => x > out + gave + 2)?.[0] ?? 0
  for (const [t, x, o] of go) if (o > 0.15 && x > out + 60) problems.push(`by hand: ${Math.round(t)} ms after Yes the request can still be read and the drawer is ${Math.round(x - out)} px on its way`)
  for (const [t, x, , o, r] of go) if (o > 0.05 && x < r) problems.push(`by hand: ${Math.round(t)} ms after Yes the next line can be seen and the drawer still lies under it`)
  if (go.at(-1)[3] < 1) problems.push('by hand: the next line does not come')
  if (done > FADE + HOME + 60) problems.push(`by hand: the drawer needs ${Math.round(done)} ms`)
  const quiet = hexOf(await colourOf(tab)); if (!Object.values(FRONTS).includes(quiet)) problems.push(`by hand: after Yes the drawer is ${quiet}`)
  await hit('#undo'); const back = await film(OUT + 200), rose = back.find(([, x]) => x < out + 14)?.[0] ?? 9999
  did('Button «Undo»', (await must('Undo', state(), 'no')) && back.at(-1)[1] < out + 14, 'the drawer comes out again, the request can be read again'); await must('the focus after Undo', tab.evaluate(() => document.activeElement.id), 'yes')
  if (rose >= done) problems.push(`by hand: Undo needs ${Math.round(rose)} ms and Yes ${Math.round(done)}`)
  Object.assign(ms, { done: Math.round(done), rose: Math.round(rose), starts: Math.round(first), gave: +gave.toFixed(1) })
  await tab.mouse.move(1300, 60); await tab.mouse.move(700, 60); await tab.waitForTimeout(260)
  for (const [k, want, on2] of [['Enter', 'yes', 'undo'], ['Escape', 'no', 'yes'], ['Space', 'yes', 'undo'], ['Space', 'no', 'yes']]) { await press(k); const now = await place(); await must(k, state(), want); if (!near(now, want === 'yes' ? home : out)) problems.push(`by hand: after the key ${k} something moves: ${now}`); await must(`the focus after ${k}`, tab.evaluate(() => document.activeElement.id), on2) }
  await press('Tab'); await must('Tab from Yes', tab.evaluate(() => document.activeElement.getAttribute('href')), 'https://fractera.ai'); await press('Shift+Tab'); await must('Shift and Tab', tab.evaluate(() => document.activeElement.id), 'yes')
  did('Keys on the scene: Enter, Space, Escape', !problems.some((p) => /^by hand: (Enter|Space|Escape|after the key|the focus after)/.test(p)), 'Enter and Space say yes or take it back, Escape takes it back, at once and without a movement; the focus goes to the button that is there')
  for (const [i, s] of (await tab.$$('summary')).entries()) { const text = (await s.textContent()).trim(), was = await s.evaluate((e) => e.parentElement.open); await s.click(); const now = await s.evaluate((e) => e.parentElement.open); await s.focus(); await press('Enter'); const back = await s.evaluate((e) => e.parentElement.open), ok = now !== was && back === was; if (!ok) problems.push(`by hand: the question ${i + 1} does not open and close`); did(`Question «${text}»`, ok, 'opens and closes, by mouse and by Enter') }
  await tab.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); await tab.mouse.move(300, 200); await tab.mouse.move(310, 200); await press('Escape'); await must('a key outside the scene', state(), 'no')
  const hand = () => tab.evaluate(() => 'hand' in document.querySelector('#scene').dataset)
  await tab.mouse.move(1000, 640); await tab.mouse.move(1004, 700); await must('the mouse over the scene', hand(), true)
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
const fill = { end: Math.floor(Math.min(...every.map((r) => r.end))), nearest: Math.floor(Math.min(...every.map((r) => r.nearest))), ends390: rows[390].first, ends360: rows[360].first,  h1: Math.round(rows[1440].h1), h2: Math.round(rows[1440].h2), ratio: (rows[1440].h1 / rows[1440].h2).toFixed(2), press: rows[1440].press, headings: rows[1440].headings, lowest: low[0].ratio.toFixed(2), outs: rows[1440].outs, orange: share.all, away: away.toFixed(1), orangeFirst: share.first, system: rows[1440].system, phone: rows[390].system, late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), ...ms,  things: moved.things, looks: (WINDOWS.length + 2) * 2, clicks: clicks.join('\n') }
const out = { key, problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: low.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })), late, fill }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], k = rest.replace(/^( yes| less motion)*: /, ''); short.set(k, [...new Set([...(short.get(k) ?? []), w])]) }
console.log([...short].slice(0, 70).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, clicks: clicks.length, late, moved }, null, 1)); console.log(out.pairs.map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
