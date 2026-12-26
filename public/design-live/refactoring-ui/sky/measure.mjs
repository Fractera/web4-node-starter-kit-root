// node measure.mjs <folder of playwright-core> <browser> [--print] [--time]: opens the finished page in a browser without a window at every window of
// list.mjs, before and after «Yes», with all answers open, presses every thing there is to press, and writes measured.json. The ground of a word is
// read from a picture of the page with its words made invisible.
// Refused: a pair under 4.5 : 1 · a word on a balloon nearer than 20 px to its outline, a word on the ground nearer than 16 px to a balloon or a cord · a
// knot, a cord and a ring whose ends are more than 1 px apart · a coloured thing that is not held, a held one that is not coloured · a word that is cut
// or lies on another · a thing to press under 44 px, covered, without a name, a pointer or a visible focus, or that does nothing · text under 13 px · a
// first screen of a phone that needs a scroll for the request, the cord or «Yes» · a balloon that moves while its request can still be read · a next line
// that is seen under the balloon · something that jumps after «Yes» or when the font comes late · a movement after a key, on a phone or where less motion
// is asked for · last words nearer than 32 px to the end of their section · an error in the console · a shadow, a gradient, capitals set by style.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CLEAR, FADE, GREY, NEAR, PULL, RISE, SINK, WAIT, WINDOWS } from './list.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { RIM, scenes } from './balloons.mjs'
import { wcag } from './colour.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = dirname(here), root = dirname(page)
const clean = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')
const key = createHash('sha256').update(clean(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPES = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }
const held = new Map() // a font asked for by a page with ?late=… is held until the measuring lets it go: no race with a busy computer
const server = createServer(async (q, a) => { const u = q.url.split('?')[0], late = u.endsWith('.woff2') && q.headers.referer?.match(/late=(\d+)/)?.[1]; if (late) await held.get(late)?.gate; try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPES[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/refactoring-ui/index.html`
const GIVEN = { NEAR, CLEAR, RIM, day: WAIT[500], night: WAIT[300] }

function look({ NEAR, CLEAR, RIM, day, night }) {
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], lines = []
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim().replace(/\s+/g, ' ') || e.className?.baseVal || e.className || e.tagName).slice(0, 30)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const pen = document.createElement('canvas').getContext('2d'); pen.font = '500 100px "Red Hat Display"'
  const f = pen.measureText('Hx'), A = f.fontBoundingBoxAscent / 100, D = f.fontBoundingBoxDescent / 100, CAP = pen.measureText('H').actualBoundingBoxAscent / 100
  const holder = (e) => e.closest('p,h1,h2,h3,li,a,button,summary,th,td,figcaption')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), range = document.createRange()
    range.selectNodeContents(t)
    for (const b of range.getClientRects()) if (b.width > 2) { const foot = b.top + (b.height * A) / (A + D); lines.push({ e, on: e.closest('.bal'), h: holder(e) ?? e, l: b.left, r: b.right, t: foot - size * CAP, b: foot + size * (/[gjpqy,;()Q]/.test(t.data) ? 0.22 : 0.01), size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none' || parseFloat(c.letterSpacing) > 0) bad.push(`capitals or wide letters by style: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.h !== b.h && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  // the balloons as the browser put them: their rim, and the way from every word to it
  const box = (e) => e.getBoundingClientRect(), seg = (p, q, r) => { const dx = r[0] - q[0], dy = r[1] - q[1], k = Math.max(0, Math.min(1, ((p[0] - q[0]) * dx + (p[1] - q[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] - q[0] - k * dx, p[1] - q[1] - k * dy) }
  const inside = ([x, y], poly) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) on = !on } return on }
  const way = (q, poly) => { let m = Infinity; const pts = []; for (let i = 0; i <= 8; i++) for (const y of [q.t, (q.t + q.b) / 2, q.b]) pts.push([q.l + ((q.r - q.l) * i) / 8, y]); for (const p of pts) for (let i = 0; i < poly.length; i++) m = Math.min(m, seg(p, poly[i], poly[(i + 1) % poly.length])); const at = [(q.l + q.r) / 2, (q.t + q.b) / 2]; return { m, in: inside(at, poly) } }
  const all = [...main.querySelectorAll('.bal:not(.flat,.half)')].filter(seen).map((e) => { const b = box(e.querySelector('.skin')), clip = box(e.closest('#scene,#asks .sky,#last .sky') ?? e.closest('section')); return { e, b, clip, rim: RIM.map(([x, y]) => [b.left + (x * b.width) / 100, b.top + (y * b.height) / 120]) } })
  let near = Infinity, clear = Infinity
  for (const w of all) {
    const own = lines.filter((q) => q.on === w.e)
    for (const q of own) { const k = way(q, w.rim); near = Math.min(near, k.in ? k.m : 0); if (!k.in || k.m < NEAR - 0.05) bad.push(`${k.in ? k.m.toFixed(1) : 'outside'}, a word at the rim of its balloon: ${name(q.e)}`) }
    const parts = [w.rim, ...[...w.e.querySelectorAll('.cord,.loose')].filter(seen).map((c) => { const r = box(c); return [[r.left, r.top], [r.right, r.top], [r.right, r.bottom], [r.left, r.bottom]] })]
    for (const q of lines) { if (q.on || q.b < w.clip.top || q.t > w.clip.bottom || q.e.closest('header,.top') && innerWidth < 1000) continue; for (const p of parts) { const k = way(q, p); clear = Math.min(clear, k.in ? 0 : k.m); if (k.in || k.m < CLEAR) bad.push(`${k.in ? 'behind it' : Math.round(k.m) + ' px'}, a balloon or a cord at a word that is not its own: ${name(q.e)} and ${name(w.e)}`) } }
  }
  // no word stands on the line of the ground
  for (const s of main.querySelectorAll('.sky')) { if (!seen(s)) continue; const y = box(s).top + parseFloat(getComputedStyle(s, '::after').top) + 1; for (const q of lines) if (!q.on && q.t - 6 < y && q.b + 6 > y && s.closest('section') === q.e.closest('section') && !(s.matches('.own') && !s.parentElement.contains(q.e))) bad.push(`a word on the line of the ground: ${name(q.e)}`) }
  // the knot, the cord and the ring of every held one meet; the ring stands on the ground
  let gap = 0; const heldOnes = all.filter((w) => w.e.querySelector('.cord') && seen(w.e.querySelector('.cord')))
  for (const w of heldOnes) { const c = box(w.e.querySelector('.cord')), r = box(w.e.nextElementSibling), k = Math.max(Math.abs(c.top - w.b.bottom), Math.abs(c.bottom - r.top), Math.abs((c.left + c.right) / 2 - (r.left + r.right) / 2), Math.abs((c.left + c.right) / 2 - (w.b.left + w.b.right) / 2)); gap = Math.max(gap, k); if (k > 1) bad.push(`knot, cord and ring are ${k.toFixed(1)} px apart: ${name(w.e)}`) }
  // what carries the colour
  const rgb = (h) => `rgb(${h.match(/\w\w/g).map((x) => parseInt(x, 16)).join(', ')})`, lit = [rgb(day), rgb(night)], what = { balloons: 0, cords: 0, buttons: 0 }
  for (const w of all) { const on = lit.includes(getComputedStyle(w.e.querySelector('.skin path')).fill), kept = heldOnes.includes(w); if (on) what.balloons++; if (on !== kept) bad.push(`${on ? 'coloured and not held' : 'held and grey'}: ${name(w.e)}`) }
  for (const w of heldOnes) if (lit.includes(getComputedStyle(w.e.querySelector('.cord')).backgroundColor)) what.cords++; else bad.push('a grey cord on a held balloon')
  for (const e of main.querySelectorAll('*')) { if (!seen(e) || e.matches('.cord')) continue; const c = getComputedStyle(e); if ([c.backgroundColor, c.color, c.borderTopColor].some((v) => lit.includes(v))) { if (e.id === 'yes') what.buttons++; else bad.push(`the colour on ${name(e)}`) } }
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen)
  for (const a of press) {
    const b = box(a), c = getComputedStyle(a)
    if (b.height < 43.9 || b.width < 43.9) bad.push(`${Math.round(b.width)} × ${Math.round(b.height)} to press: ${name(a)}`)
    if (b.left < 4 || b.right > vw - 4) bad.push(`a button cut by the window: ${name(a)}`)
    if (a.scrollWidth > a.clientWidth + 1 && c.whiteSpace === 'nowrap') bad.push(`words wider than their button: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${name(a)}`)
    if (c.cursor !== 'pointer') bad.push(`no pointer: ${name(a)}`)
    a.focus({ preventScroll: true, focusVisible: true })
    if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    if (b.top > 0 && b.bottom < innerHeight) { const o = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`) }
  }
  document.activeElement.blur()
  for (const c of [document.body, ...main.querySelectorAll('*')].map((e) => getComputedStyle(e))) if (c.boxShadow !== 'none' || c.textShadow !== 'none' || /gradient/.test(c.backgroundImage) || c.backdropFilter !== 'none' || c.filter !== 'none') bad.push('a shadow, a gradient or a blur')
  for (const i of document.images) if (!i.getAttribute('width') || !i.getAttribute('height') || !i.hasAttribute('alt')) bad.push(`a picture without its size or its alt: ${i.src}`)
  const levels = [...main.querySelectorAll('h1,h2,h3')].map((h) => +h.tagName[1])
  if (levels[0] !== 1 || levels.filter((l) => l === 1).length !== 1 || levels.some((l, i) => i && l - levels[i - 1] > 1)) bad.push('a skipped level of heading')
  const r = (s) => box(document.querySelector(s)), end = r('#last').bottom - Math.max(...lines.filter((q) => q.e.closest('#t-last')).map((q) => q.b)); if (end < 32) bad.push(`the last words end ${Math.round(end)} px above the end of their section`)
  { const n = document.querySelector('.note'), c = getComputedStyle(n), r = n.getBoundingClientRect(), u = r.width / parseFloat(c.getPropertyValue('--W')), h = parseFloat(c.getPropertyValue(vw < 600 ? '--mh' : vw < 1000 ? '--th' : '--h')), left = h * u - 20 * u - r.height; if (left < 0) bad.push(`the large tag is ${Math.round(-left)} px too short for its words`) }
  // the longest line of running text, in letters
  let long = 0; for (const p of main.querySelectorAll('p:not(.facts,.guest,.when)')) { if (!seen(p) || p.closest('.bal,.sky')) continue; const c = getComputedStyle(p); pen.font = `${c.fontWeight} ${c.fontSize} "Red Hat Display"`; const one = pen.measureText(p.textContent).width / p.textContent.length, wide = Math.max(0, ...lines.filter((q) => q.h === p).map((q) => q.r - q.l)); long = Math.max(long, wide / one) }
  if (long > 75) bad.push(`a line of ${Math.round(long)} letters`)
  const h1 = parseFloat(getComputedStyle(document.querySelector('h1')).fontSize); for (const q of lines) if (q.t < innerHeight && q.e.closest('.hero') && !q.e.closest('h1') && q.size >= h1) bad.push(`as large as the headline: ${name(q.e)}`)
  const still = ['h1', '#ask', '#yes', '.facts', '#jobs', '#last'].filter((s) => s !== '#ask').map((s) => Math.round(r(s).top + scrollY)), big = r('#balloon .skin'), sizes = {}
  for (const q of lines) sizes[Math.round(q.size)] = (sizes[Math.round(q.size)] ?? 0) + 1
  return { end, near, clear, gap, what, long: Math.round(long), bad: [...new Set(bad)], texts: lines.map(({ e, h, on, ...q }) => ({ ...q, name: name(e) })), press: press.length, first: Math.round(r('#yes').bottom), head: Math.round(r('#ask').top), share: big.width / vw, tall: big.height / innerHeight, still, height: main.scrollHeight, h1, h2: parseFloat(getComputedStyle(document.querySelector('#t-jobs')).fontSize), headings: levels.length, sizes: Object.entries(sizes).map(([k, n]) => `${k} (${n})`).join(', ') }
}

const hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
let doors = 0
const share = {}, ms = {}, problems = [], pairs = new Map(), rows = {}, clicks = [], late = {}, gaps = []
const b = await chromium.launch({ executablePath: exe })
async function grounds(tab, r, tag) {
  await tab.addStyleTag({ content: 'main *,main summary::after{color:transparent!important}' })
  const { data, info } = await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  if (tag === '1440') { const lit = [WAIT[500], WAIT[300]].map((h) => parseInt(h.slice(1), 16)); let all = 0, top = 0, n = 0; for (let i = 0; i < data.length; i += 3, n++) if (lit.includes((data[i] << 16) | (data[i + 1] << 8) | data[i + 2])) { all++; if (n < info.width * 900) top++ } share.all = ((100 * all) / n).toFixed(1); share.first = ((100 * top) / (info.width * 900)).toFixed(1) }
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
async function open([w, h], more = {}) {
  const phone = w < 1000, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, ...more }), tab = await ctx.newPage(), tag = `${w}${more.reducedMotion ? ' less motion' : ''}`
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`))
  await tab.goto(base); await tab.evaluate(opened)
  const one = await tab.evaluate(look, GIVEN)
  if (phone && h > w && one.first > h) problems.push(`${tag}: Yes ends at ${one.first} px of ${h}`)
  // the doors of the house are open: read from a picture, nothing but the ground lies across an opening, save the one thin rule that leads through it
  { const v = w < 600 ? 'm' : w < 1000 ? 't' : 'd', s = scenes.house, at = s.at[v], box = await tab.evaluate(() => { const r = document.querySelector('#home .sky').getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height } }), { data, info } = await sharp(await tab.screenshot({ fullPage: true, clip: box })).removeAlpha().raw().toBuffer({ resolveWithObject: true }), u = info.width / at.W, bare = parseInt(GREY[100].slice(1), 16)
    s.doors[v].forEach(([side, from, wide], i) => { const rule = (side === 'floor' ? s.rules[v][i][0] : s.rules[v][i][1]) * u, line = (side === 'floor' ? at.ground : s.walls[v][side === 'left' ? 0 : 1]) * u; let hit = 0, free = 0; for (let a = Math.ceil(from * u + 2); a < (from + wide) * u - 2; a++) if (Math.abs(a - rule) > 3) for (let c = -4; c <= 4; c++) { const [x, y] = side === 'floor' ? [a, Math.round(line) + c] : [Math.round(line) + c, a], k = (y * info.width + x) * 3; free++; if (((data[k] << 16) | (data[k + 1] << 8) | data[k + 2]) !== bare) hit++ }; doors++; if (!free || hit) problems.push(`${tag}: a line lies across door ${i + 1} of the house (${hit} of ${free} points)`) }) }
  // a thing that is covered by another is a defect of the page and not a reason to wait: it is written down and pressed by its own event
  const press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => { problems.push(`${tag}: ${s} cannot be pressed, something covers it`); return tab.evaluate((q) => document.querySelector(q).click(), s) })
  await press('#yes')
  const moves = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return parseFloat(c.transitionDuration) > 0 || c.animationName !== 'none' }).length)
  if ((phone || more.reducedMotion) && moves) problems.push(`${tag}: ${moves} things can move`)
  const rest = async (t) => { await tab.waitForTimeout(phone ? 20 : t); await tab.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)).then(() => 0)) }
  await rest(FADE + RISE)
  const two = await tab.evaluate(look, GIVEN)
  if (!/at nine/.test(await tab.textContent('#then')) || !(await tab.isVisible('#undo')) || (await tab.isVisible('#yes')) || (await tab.getAttribute('#ask', 'aria-hidden')) !== 'true') problems.push(`${tag}: after Yes nothing is said, there is no Undo, or the request can still be read out`)
  // what is left of the balloon is seen at the upper edge, and it is grey
  const up = await tab.evaluate(() => { const s = document.querySelector('#scene').getBoundingClientRect(), k = document.querySelector('#balloon .skin').getBoundingClientRect(); return [(k.bottom - s.top) / k.height, k.top < s.top, getComputedStyle(document.querySelector('#balloon .skin path')).fill] })
  if (up[0] < 0.18 || up[0] > 0.45 || !up[1] || !Object.values(GREY).includes(hexOf(up[2]))) problems.push(`${tag}: after Yes ${Math.round(up[0] * 100)} % of the balloon is in sight, ${hexOf(up[2])}`)
  if (one.what.balloons !== two.what.balloons + 1 || one.what.buttons !== 1 || two.what.buttons) problems.push(`${tag}: ${JSON.stringify(one.what)} before Yes and ${JSON.stringify(two.what)} after`)
  if (`${one.still}${one.height}` !== `${two.still}${two.height}`) problems.push(`${tag}: something jumps after Yes`)
  const plainWindow = !Object.keys(more).length
  if (plainWindow && [320, 390, 820, 1089, 1440].includes(w)) await grounds(tab, two, `${tag} yes`)
  await press('#undo'); if (!phone) await tab.mouse.move(3, 3); await rest(SINK * 2 + FADE)
  const three = await tab.evaluate(look, GIVEN)
  for (const [state, r] of [['', one], [' yes', two], [' undo', three]]) { gaps.push(r.gap); for (const t of r.bad) problems.push(`${tag}${state}: ${t}`) }
  if (JSON.stringify(three.what) !== JSON.stringify(one.what) || (await tab.textContent('#then')) || (await tab.getAttribute('#ask', 'aria-hidden')) !== 'false') problems.push(`${tag}: Undo does not bring it back`)
  if (plainWindow) rows[w] = one
  if (plainWindow && (w === 390 || w === 1440)) await grounds(tab, one, tag)
  await ctx.close()
}
// a font that comes a second late: how far the first screen moves
async function lateFont([w, h]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 }), tab = await ctx.newPage()
  await tab.addInitScript(() => { window.cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.cls += e.value }).observe({ type: 'layout-shift', buffered: true }) })
  let free; held.set(String(w), { gate: new Promise((ok) => { free = ok }) })
  const status = () => tab.evaluate(() => [...document.fonts].find((f) => /^"?Red Hat Display"?$/.test(f.family)).status)
  await tab.goto(`${base}?late=${w}`, { waitUntil: 'commit' }); await tab.waitForTimeout(1200)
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
  await tab.click('a[href="#jobs"]'); await tab.waitForTimeout(100); await must('See how it works', tab.evaluate(() => Math.abs(document.querySelector('#jobs').getBoundingClientRect().top) < 60), true); await tab.evaluate(() => scrollTo(0, 0))
  const state = () => on('#scene', 'data-said'), place = () => tab.evaluate(() => document.querySelector('#balloon .skin').getBoundingClientRect().bottom), home = await place(), way = await tab.evaluate(() => { const s = document.querySelector('.scene .sky'); return parseFloat(getComputedStyle(s).getPropertyValue('--up')) * (innerWidth / 1440) }), near = (x, y) => Math.abs(x - y) < 0.8, gone = home - way
  // the way up and down, looked at in every picture the browser draws: the balloon, its request, the next line, and the ends of the cord
  const film = (ms) => tab.evaluate((ms) => new Promise((ok) => { const all = [], q = (s) => document.querySelector(s), k = q('#balloon .skin'), a = q('#ask'), l = q('#then'), c = q('#balloon .cord'), ring = q('#balloon+.ring'), t0 = performance.now(); const f = () => { const t = performance.now() - t0, kb = k.getBoundingClientRect().bottom, cb = c.getBoundingClientRect(), held = getComputedStyle(c).opacity > 0.5; all.push([t, kb, +getComputedStyle(a).opacity, +getComputedStyle(l).opacity, l.getBoundingClientRect().top, held ? Math.max(Math.abs(cb.top - kb), Math.abs(cb.bottom - ring.getBoundingClientRect().top)) : 0]); t < ms ? requestAnimationFrame(f) : ok(all) }; f() }), ms)
  const gapIn = (list, what) => { const g = Math.max(...list.map((q) => q[5])); gaps.push(g); if (g > 1) problems.push(`by hand: ${what} the cord is ${g.toFixed(1)} px off`) }
  const at = await tab.evaluate(() => { const r = document.querySelector('#yes').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] })
  await tab.mouse.move(at[0] - 40, at[1]); await tab.mouse.move(...at); gapIn(await film(SINK + 100), 'while it pulls'); const gave = home - (await place())
  if (gave < 3 || gave > 14) problems.push(`by hand: under the mouse the balloon pulls ${gave.toFixed(1)} px`)
  await tab.mouse.down(); await tab.mouse.up(); const go = await film(FADE + RISE + 260); gapIn(go, 'while it leaves')
  did('Button «Yes»', (await must('Yes', state(), 'yes')) && near(go.at(-1)[1], gone), 'the request fades, the cord lets go, the balloon rises and takes the grey of the others; the line says «It goes to your channel at nine.»')
  const done = go.find((q) => near(q[1], gone))?.[0] ?? 9999, first = go.find((q) => q[1] < home - gave - 2)?.[0] ?? 0
  for (const [t, y, o] of go) if (o > 0.15 && y < home - gave - 24) problems.push(`by hand: ${Math.round(t)} ms after Yes the request can still be read and the balloon is ${Math.round(home - y)} px on its way`)
  for (const [t, y, , o, top] of go) if (o > 0.05 && y > top) problems.push(`by hand: ${Math.round(t)} ms after Yes the next line can be seen and the balloon still lies over it`)
  if (go.at(-1)[3] < 1) problems.push('by hand: the next line does not come')
  if (done > FADE + RISE + 60) problems.push(`by hand: the balloon needs ${Math.round(done)} ms`)
  await hit('#undo'); const back = await film(SINK + FADE + 160), sunk = back.find((q) => q[1] > home - 14)?.[0] ?? 9999; gapIn(back, 'while it comes back')
  for (const [t, y, o] of back) if (o > 0.15 && y < home - 24) problems.push(`by hand: ${Math.round(t)} ms after Undo the request is back before its balloon`)
  did('Button «Undo»', (await must('Undo', state(), 'no')) && back.at(-1)[1] > home - 14, 'the balloon comes down to its ring, held and in its colour, and the request can be read again'); await must('the focus after Undo', tab.evaluate(() => document.activeElement.id), 'yes')
  if (sunk >= done) problems.push(`by hand: Undo needs ${Math.round(sunk)} ms and Yes ${Math.round(done)}`)
  Object.assign(ms, { done: Math.round(done), sunk: Math.round(sunk), starts: Math.round(first), gave: +gave.toFixed(1) })
  await tab.mouse.move(300, 60); await tab.mouse.move(200, 60); await tab.waitForTimeout(SINK + 60)
  for (const [k, want, on2] of [['Enter', 'yes', 'undo'], ['Escape', 'no', 'yes'], ['Space', 'yes', 'undo'], ['Space', 'no', 'yes']]) { await press(k); const now = await place(); await must(k, state(), want); if (!near(now, want === 'yes' ? gone : home)) problems.push(`by hand: after the key ${k} something moves: ${now}`); await must(`the focus after ${k}`, tab.evaluate(() => document.activeElement.id), on2) }
  await press('Tab'); await must('Tab from Yes', tab.evaluate(() => document.activeElement.getAttribute('href')), 'https://fractera.ai'); await press('Shift+Tab'); await must('Shift and Tab', tab.evaluate(() => document.activeElement.id), 'yes')
  did('Keys on the scene: Enter, Space, Escape', !problems.some((p) => /^by hand: (Enter|Space|Escape|after the key|the focus after)/.test(p)), 'Enter and Space say yes or take it back, Escape takes it back, at once and without a movement; the focus goes to the button that is there')
  for (const [i, s] of (await tab.$$('summary')).entries()) { const text = (await s.textContent()).trim(), was = await s.evaluate((e) => e.parentElement.open); await s.click(); const now = await s.evaluate((e) => e.parentElement.open); await s.focus(); await press('Enter'); const back = await s.evaluate((e) => e.parentElement.open), ok = now !== was && back === was; if (!ok) problems.push(`by hand: the question ${i + 1} does not open and close`); did(`Question «${text}»`, ok, 'opens and closes, by mouse and by Enter') }
  await tab.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); await tab.mouse.move(300, 200); await tab.mouse.move(310, 200); await press('Escape'); await must('a key outside the scene', state(), 'no')
  const hand = () => tab.evaluate(() => 'hand' in document.querySelector('#scene').dataset)
  await tab.mouse.move(1160, 400); await tab.mouse.move(1164, 440); await must('the mouse over the scene', hand(), true)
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
const every = Object.values(rows), low = [...pairs.values()].sort((x, y) => x.ratio - y.ratio), W = rows[1440], sum = W.what.balloons + W.what.cords + W.what.buttons
const fill = { doors, end: Math.floor(Math.min(...every.map((r) => r.end))), closest: Math.min(...every.map((r) => r.near)).toFixed(1), clearest: Math.floor(Math.min(...every.map((r) => r.clear))), gap: Math.max(...gaps).toFixed(2), long: Math.max(...every.map((r) => r.long)), ends390: rows[390].first, ends360: rows[360].first, share390: Math.round(rows[390].share * 100), share360: Math.round(rows[360].share * 100), tallNow: Math.round(W.tall * 100), h1: Math.round(W.h1), h2: Math.round(W.h2), press: W.press, headings: W.headings, lowest: low[0].ratio.toFixed(2), lit: sum, litBalloons: W.what.balloons, litCords: W.what.cords, area: share.all, areaFirst: share.first, sizesWide: W.sizes, sizesPhone: rows[390].sizes, late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), ...ms, things: moved.things, looks: (WINDOWS.length + 2) * 3, clicks: clicks.join('\n') }
const out = { key, problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: low.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })), late, fill }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], k = rest.replace(/^( yes| undo| less motion)*: /, '').replace(/^[\d.]+( px)?, a/, 'a'); short.set(k, [...new Set([...(short.get(k) ?? []), w])]) }
console.log([...short].slice(0, 70).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, clicks: clicks.length, late, moved }, null, 1)); console.log(out.pairs.slice(0, 8).map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
