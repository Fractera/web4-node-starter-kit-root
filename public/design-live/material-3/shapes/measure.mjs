// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished page in a browser without a window at every window of
// list.mjs, before and after «Yes» and «Undo», with all answers open, films one press picture by picture, presses in the middle of the movement by mouse,
// finger and key, chooses every seed, and writes measured.json. What is refused stands in look.mjs (words, shapes, buttons, the colour that waits), mouse.mjs and here.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { HERO, SEEDS, TIME, WINDOWS } from './list.mjs'
import { points } from './draw.mjs'
import { THEN } from './words.mjs'
import { look } from './look.mjs'
import { film, read } from './film.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { wcag } from './colour.mjs'
import { free, LEAST, NARROW, pairs as wordPairs } from './gaps.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = join(here, '..'), root = join(page, '..')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/<span>(?:First drawn|Finished)[^<]*<\/span>/g, '').replace(/\s/g, '')
const key = createHash('sha256').update(same(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPES = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }, held = new Map()
const server = createServer(async (q, a) => { const u = q.url.split('?')[0], late = u.endsWith('.woff2') && q.headers.referer?.match(/late=(\d+)/)?.[1]; if (late) await held.get(late)?.gate; try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPES[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/material-3/index.html`, problems = [], pairs = new Map(), rows = {}, tried = [], late = {}, spaces = [], moved = {}, films = {}
const b = await chromium.launch({ executablePath: exe }), hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
const opened = () => { document.querySelectorAll('details').forEach((d) => { d.open = true }); return document.fonts.ready.then(() => new Promise((ok) => setTimeout(ok, 60))) }
const state = (tab) => tab.evaluate(([r, amp]) => { const s = document.querySelector('#scene'), y = document.querySelector('#yes'), v = (q) => +getComputedStyle(document.querySelector(q)).opacity > 0.98 && getComputedStyle(document.querySelector(q)).visibility === 'visible', top = -document.querySelector('#edge').getAttribute('d').match(/-?[\d.]+/g).map(Number)[1]; return { said: s.dataset.said, move: s.dataset.move ?? '', then: document.querySelector('#then').textContent, off: y.getAttribute('aria-disabled') === 'true', undo: !document.querySelector('#undo').hidden, edge: Math.abs(top - r) < 0.11 ? 'smooth' : Math.abs(top - r - amp) < 0.11 ? 'wavy' : 'between', ask: v('#ask'), told: v('#then') } }, [HERO.r, HERO.amp])
const YES = { said: 'yes', move: '', then: THEN, off: true, undo: true, edge: 'smooth', ask: false, told: true }, NO = { said: 'no', move: '', then: '', off: false, undo: false, edge: 'wavy', ask: true }
const wrong = (got, want) => Object.entries(want).filter(([k, v]) => got[k] !== v).map(([k, v]) => `${k} is «${got[k]}», not «${v}»`).join(', ')
const fresh = async ([width, height], more = {}) => { const ctx = await b.newContext({ viewport: { width, height }, ...more }), tab = await ctx.newPage(); await tab.goto(base); await tab.evaluate(opened); return [tab, ctx] }

// this computer has other work too: the length of the movement is measured by the film, which runs alone; here only its end is waited for
const settled = (tab) => tab.waitForFunction(() => !('move' in document.querySelector('#scene').dataset), null, { timeout: 4000 }).then(() => tab.waitForTimeout(120), () => {})
// the ground under every word, read from a picture of the page
async function grounds(tab, r, tag) {
  await tab.addStyleTag({ content: 'main *{color:transparent!important}' })
  const { data, info } = await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (const q of r.texts) {
    const seen = new Map(); let n = 0
    for (let y = Math.max(0, Math.ceil(q.t)); y <= Math.min(info.height - 1, q.b); y += 2) for (let x = Math.max(0, Math.ceil(q.l)); x <= Math.min(info.width - 1, q.r); x += 3) { const i = (y * info.width + x) * 3, k = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; seen.set(k, (seen.get(k) ?? 0) + 1); n++ }
    const text = hexOf(q.color)
    for (const [k, times] of seen) if (times / n > 0.05) { const ground = '#' + k.toString(16).padStart(6, '0').toUpperCase(), ratio = wcag(text, ground); pairs.set(`${text} ${ground}`, { text, ground, ratio, what: q.name }); if (ratio < 4.5) problems.push(`${tag}: ${ratio.toFixed(2)}: ${q.name}, ${text} on ${ground}`) }
  }
}
async function open([w, h], more = {}) {
  const phone = w < 1000 && !more.deviceScaleFactor, tag = `${w}${more.reducedMotion ? ' less motion' : ''}${more.deviceScaleFactor ? ' at 200 %' : ''}`
  const [tab, ctx] = await fresh([w, h], { hasTouch: phone, isMobile: phone, ...more })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`)); tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  const one = await tab.evaluate(look), press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => problems.push(`${tag}: ${s} cannot be pressed`))
  if (phone && h > w && one.yes > h - 8) problems.push(`${tag}: Yes ends at ${one.yes} px of ${h}`)
  await press('#yes'); const quick = phone || more.reducedMotion
  if (quick) { const now = wrong(await state(tab), YES); if (now) problems.push(`${tag}: not at once: ${now}`); const n = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return c.transitionDuration.split(',').some((t) => parseFloat(t) > 0) || c.animationName !== 'none' }).length); if (n) problems.push(`${tag}: ${n} things can move`) }
  await tab.waitForTimeout(quick ? 20 : TIME.yes + 100); await settled(tab)
  const said = wrong(await state(tab), YES), two = await tab.evaluate(look); if (said) problems.push(`${tag}: after Yes: ${said}`)
  if (two.waits !== one.waits - 1) problems.push(`${tag}: ${one.waits} shapes wait, after Yes ${two.waits}`)
  if (`${one.still}` !== `${two.still}` || `${one.spot}` !== `${two.spot}`) problems.push(`${tag}: something jumps after Yes: ${one.still} ${one.spot} and ${two.still} ${two.spot}`)
  await press('#undo'); await tab.waitForTimeout(quick ? 20 : TIME.undo + 100); await settled(tab)
  const back = wrong(await state(tab), NO), three = await tab.evaluate(look); if (back) problems.push(`${tag}: after Undo: ${back}`)
  for (const [s, r] of [['', one], [' yes', two], [' undo', three]]) for (const t of r.bad) problems.push(`${tag}${s}: ${t}`)
  if (!Object.keys(more).length) rows[w] = one
  if (!Object.keys(more).length && [320, 390, 820, 1024, 1440].includes(w)) await grounds(tab, one, tag)
  await ctx.close()
}
// the free ground between two words of every heading and every name, at twice the points of the screen or, on a wide page, at once
async function ground([w, h]) {
  const k = w < 1200 ? 2 : 1 // a wide page at twice the points takes too much memory, and its letters are large enough
  const [tab, ctx] = await fresh([w, h], { deviceScaleFactor: k, isMobile: w < 1000, hasTouch: w < 1000 }), list = await tab.evaluate(wordPairs, NARROW)
  for (const q of free(list, await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true }), k)) { spaces.push(q.share); if (q.share < LEAST) problems.push(`${w}: words run together, ${q.share.toFixed(2)} of the size: ${q.what}`) }
  await ctx.close()
}
async function lateFont([w, h]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 }), tab = await ctx.newPage()
  await tab.addInitScript(() => { window.cls = 0; window.who = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.cls += e.value; for (const s of e.sources ?? []) window.who.push(s.node?.id || s.node?.className || s.node?.nodeName) } }).observe({ type: 'layout-shift', buffered: true }) })
  let free; held.set(String(w), { gate: new Promise((ok) => { free = ok }) }); const status = () => tab.evaluate(() => [...document.fonts].filter((f) => /Parkinsans/.test(f.family)).map((f) => f.status).join(' '))
  await tab.goto(`${base}?late=${w}`, { waitUntil: 'commit' }); await tab.waitForTimeout(1200); const early = await status(), was = await tab.evaluate(() => ['#ask', '.say .lead', '.facts', '#jobs'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top))); free(); await tab.evaluate(() => document.fonts.ready.then(() => 0)); await tab.waitForTimeout(300)
  const now = await tab.evaluate(() => ['#ask', '.say .lead', '.facts', '#jobs'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top)))
  if ((await status()) !== 'loaded' || /loaded/.test(early)) problems.push(`${w}: the font was not late: ${early}, ${await status()}`)
  late[w] = await tab.evaluate(() => window.cls); if (late[w] > 0.01 || `${was}` !== `${now}`) problems.push(`${w}: the first screen moves by ${late[w].toFixed(4)} when the font comes late (${was} and ${now}): ${await tab.evaluate(() => [...new Set(window.who)].join(', '))}`)
  await ctx.close()
}

// ---- the press itself, in every picture the browser draws
const centre = (tab, s) => tab.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }, s)
async function shoot(tab, ms, act) { await tab.evaluate(film, ms); await tab.waitForTimeout(80); await act(); await tab.waitForFunction(() => window.filmed, null, { timeout: 9000 }); return read(await tab.evaluate(() => window.filmed), HERO.r, HERO.amp, points) }
async function press() {
  const [tab, ctx] = await fresh([1440, 900]), m = tab.mouse, yes = await centre(tab, '#yes'), all = [], hit = async () => { await m.down(); await m.up() }; await tab.waitForTimeout(400)
  // five presses; the one in the middle by its length is told, because this computer has other work too
  for (let i = 0; i < 5; i++) {
    await m.move(yes[0] - 50, yes[1] - 9); await m.move(...yes); await tab.waitForTimeout(120); const go = await shoot(tab, TIME.yes + 160, hit)
    const undo = await centre(tab, '#undo'); await m.move(undo[0] - 9, undo[1]); await m.move(...undo); await tab.waitForTimeout(60); all.push([go, await shoot(tab, TIME.undo + 160, hit)])
  }
  const middle = (k) => all.map((q) => q[k]).sort((x, y) => x.still - y.still)[2], go = middle(0), back = middle(1); Object.assign(films, { yes: go, undo: back, lengths: all.map((q) => [q[0].still, q[1].still]) })
  if (go.answers === null || go.answers >= 100) problems.push(`the press: the first change after ${go.answers} ms`)
  if (go.still < 500 || go.still > 700) problems.push(`the press: still after ${go.still} ms`)
  if (back.still >= go.still) problems.push(`the press: Undo takes ${back.still} ms and Yes ${go.still}`)
  if (Math.abs(go.ends) > 0.004 || Math.abs(back.ends - 1) > 0.004) problems.push(`the press: the waves end at ${go.ends} and ${back.ends}`)
  for (const [what, f] of [['Yes', go], ['Undo', back]]) { if (f.wrong) problems.push(`the press, ${what}: the waves go back ${f.wrong} times`); if (f.low < HERO.r - 0.3) problems.push(`the press, ${what}: a hollow comes nearer to the words, ${f.low}`); if (f.jumps > 0.5) problems.push(`the press, ${what}: «Yes» moves by ${f.jumps} px`); if (f.both > 1) problems.push(`the press, ${what}: two texts in one place in ${f.both} pictures`) }
  await ctx.close()
}
// the second living thing: every seed colours its own section and nothing else, and every word in it can be read
async function seeds() {
  const [tab, ctx] = await fresh([1440, 900]), rest = () => tab.evaluate(() => [...document.querySelectorAll('main section:not(#open),main section:not(#open) *')].map((e) => { const c = getComputedStyle(e); return c.color + c.backgroundColor + c.fill }).join()), was = await rest()
  for (const [id, name] of [...SEEDS.slice(1), SEEDS[0]]) {
    await tab.click(`.seeds [value=${id}]`)
    const got = await tab.evaluate(() => ({ seed: document.querySelector('#open').dataset.seed, on: [...document.querySelectorAll('.seeds [aria-pressed=true]')].map((b) => b.value).join(), hex: [...document.querySelectorAll('.bands .hex')].map((e) => e.innerText.trim()), bg: [...document.querySelectorAll('.bands li')].map((e) => getComputedStyle(e).backgroundColor) }))
    if (got.seed !== id || got.on !== id) problems.push(`the seed ${name}: ${got.seed}, pressed ${got.on}`)
    got.hex.forEach((h, i) => { if (h !== hexOf(got.bg[i])) problems.push(`the seed ${name}: a band says ${h} and is ${hexOf(got.bg[i])}`) })
    if ((await rest()) !== was) problems.push(`the seed ${name} colours more than its section`)
    const weak = await tab.evaluate(() => { const L = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }, out = []; for (const e of document.querySelectorAll('#open *')) { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) || e.closest('script') || !e.checkVisibility()) continue; let p = e; while (getComputedStyle(p).backgroundColor === 'rgba(0, 0, 0, 0)') p = p.parentElement; const a = L(getComputedStyle(e).color), b = L(getComputedStyle(p).backgroundColor), k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); if (k < 4.5) out.push(`${k.toFixed(2)} «${e.textContent.trim().slice(0, 24)}»`) } return out })
    for (const t of weak) problems.push(`the seed ${name}: ${t}`)
  }
  await ctx.close()
}
// the second press, the press in the middle, by every hand
async function hands() {
  const did = (what, by, got, want, then) => { const w = wrong(got, want); tried.push(`| ${what} | ${by} | ${then} | ${w || 'as promised'} |`); if (w) problems.push(`by hand: ${what}, ${by}: ${w}`) }
  const CASES = [
    ['«Yes» twice at once', [['#yes', 0], ['#yes', 0]], YES, 'stays yes, nothing happens twice'], ['«Yes» again while the waves draw in', [['#yes', 0], ['#yes', 160]], YES, 'stays yes, the waves go on'], ['«Yes» again when it is still', [['#yes', 0], ['#yes', 900]], YES, 'stays yes'],
    ['«Undo» while the request fades', [['#yes', 0], ['#undo', 30]], NO, 'wavy again'], ['«Undo» in the middle', [['#yes', 0], ['#undo', 160]], NO, 'the waves come back from where they are'], ['«Yes» while the waves come back', [['#yes', 0], ['#undo', 750], ['#yes', 90]], YES, 'they draw in from where they are'], ['«Yes», «Undo», «Yes» as fast as it goes', [['#yes', 0], ['#undo', 0], ['#yes', 0]], YES, 'the last press wins'],
  ]
  const mouse = async () => { const [tab, ctx] = await fresh([1440, 900]); for (const [what, steps, want, then] of CASES) { await tab.reload(); await tab.evaluate(opened); let worst = 0; for (const [s, wait] of steps) { await tab.waitForTimeout(wait); const c = await centre(tab, s); await tab.mouse.move(...c); await tab.mouse.down(); await tab.mouse.up() } await tab.waitForTimeout(900); await settled(tab); did(what, 'mouse', await state(tab), want, then) } await ctx.close() }
  const finger = async () => { const [tab, ctx] = await fresh([390, 844], { hasTouch: true, isMobile: true }); for (const [what, steps, want, then] of CASES) { await tab.reload(); await tab.evaluate(opened); for (const [s, wait] of steps) { await tab.waitForTimeout(Math.min(wait, 300)); await tab.touchscreen.tap(...(await centre(tab, s))) } did(what, 'finger', await state(tab), want, 'at once') } await ctx.close() }
  const keys = async () => {
    const [tab, ctx] = await fresh([1440, 900]), k = (q) => tab.keyboard.press(q), on = () => tab.evaluate(() => document.activeElement.id); await tab.focus('#yes')
    for (const [what, list, want, focus] of [['«Yes» by Enter', ['Enter'], YES, 'yes'], ['Enter again', ['Enter'], YES, 'yes'], ['Escape', ['Escape'], NO, 'yes'], ['«Yes» by Space, Tab, «Undo» by Space', ['Space', 'Tab', 'Space'], NO, 'yes'], ['Enter and Escape as fast as it goes', ['Enter', 'Escape', 'Enter', 'Escape'], NO, 'yes']]) { for (const q of list) await k(q); did(what, 'key', await state(tab), want, 'at once, nothing moves'); if ((await on()) !== focus) problems.push(`by hand: the focus after ${what} is on ${await on()}`) }
    // a key in the middle of a movement that a mouse began
    const c = await centre(tab, '#yes'); await tab.mouse.move(...c); await tab.mouse.down(); await tab.mouse.up(); await tab.waitForTimeout(120); await k('Escape'); did('Escape in the middle', 'mouse, then key', await state(tab), NO, 'wavy again at once')
    await tab.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0) }); await tab.mouse.move(300, 200); await tab.mouse.move(310, 200); await tab.focus('header a'); await tab.evaluate(() => document.querySelector('#yes').click()); await k('Escape'); const outside = await tab.getAttribute('#scene', 'data-said'); if (outside !== 'yes') problems.push('by hand: Escape outside the scene takes the yes back')
    await tab.reload(); await tab.evaluate(opened); await tab.evaluate(() => scrollTo(0, 2400)); await tab.waitForTimeout(60); await tab.mouse.move(1100, 700); await tab.evaluate(() => scrollTo(0, 0)); await tab.waitForTimeout(150); if (await tab.evaluate(() => 'hover' in document.querySelector('#scene').dataset)) problems.push('by hand: a scroll under a still mouse wakes the scene')
    for (const s of await tab.$$('summary')) { const is = () => s.evaluate((e) => e.parentElement.open), was = await is(); await s.click(); const now = await is(); await s.focus(); await k('Enter'); if (now === was || (await is()) !== was) problems.push('by hand: a question does not open and close') }
    for (const [text, to] of await tab.evaluate(() => [...document.querySelectorAll('.skip,main a')].map((a) => [a.textContent.trim(), a.getAttribute('href')]))) { const ok = to.startsWith('#') ? !!(await tab.$(to)) : /^https:/.test(to) ? ['https://fractera.ai', 'https://github.com/Fractera/web4-node-starter-kit'].includes(to) : existsSync(join(page, to)) || to === 'DIRECTION.md'; if (!ok) problems.push(`by hand: «${text}» leads nowhere: ${to}`) }
    await ctx.close()
  }
  await Promise.all([mouse(), finger(), keys()])
}
async function walks(w) { const { bad, most } = await walk(b, base, w); moved[w[0]] = most; for (const t of bad) problems.push(`${w[0]} mouse: ${t}`) }
async function everywhere() { const { bad, things } = await over(b, base); moved.things = things; for (const t of bad) problems.push(`1440 mouse: ${t}`) }
async function spoiled() { const { bad, most } = await walk(b, base.replace('index', 'spoiled'), [1440, 900]); moved.spoiled = most; if (most <= MOST || !bad.some((t) => /moved by/.test(t))) problems.push('the walk of the mouse does not see a scene that jumps') }

// the film runs alone, so that nothing else takes its time; the rest three at a time
await press()
if (process.argv.includes('--film')) { console.log(JSON.stringify(films, null, 1), problems.join('\n')); await b.close(); process.exit() }
const queue = [hands, everywhere, seeds, () => walks([1280, 720]), () => walks([1440, 900]), () => walks([1920, 1080]), spoiled, ...WINDOWS.map((w) => () => open(w)), ...WINDOWS.filter(([w]) => [320, 390, 600, 840, 1200, 1440, 1600].includes(w)).map((w) => () => ground(w)), () => open([720, 450], { deviceScaleFactor: 2 }), () => open([1440, 900], { reducedMotion: 'reduce' }), ...[[320, 640], [360, 640], [390, 844], [430, 932], [820, 1180], [1440, 900]].map((w) => () => lateFont(w))]
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) { try { await queue.shift()() } catch (e) { problems.push(`not measured: ${e.message.split('\n')[0]}`) } } }))
await b.close(); server.close()

const every = Object.values(rows), low = [...pairs.values()].sort((x, y) => x.ratio - y.ratio), W = rows[1440], y = films.yes, u = films.undo, floor = (v) => Math.floor(v * 10) / 10, least = (k) => floor(Math.min(...every.map((r) => r[k])))
const fill = W && { answers: y.answers, half: y.half, gone: y.gone, told: y.told, still: y.still, back: u.still, undoAnswers: u.answers, pictures: y.pictures, depths: y.depths.map(([ms, d]) => `| ${ms} | ${d.toFixed(2)} |`).join('\n'), word: least('word'), air: least('air'), high: least('high'), end: Math.floor(least('end')), side: least('side'), smallest: least('smallest'), words: (Math.floor(Math.min(...spaces) * 100) / 100).toFixed(2), spacesN: spaces.length, waiting: W.waits, press: W.press, headings: W.headings, yes390: rows[390].yes, yes360: rows[360].yes, yes320: rows[320].yes, lowest: (Math.floor(low[0].ratio * 100) / 100).toFixed(2), pairsN: low.length, late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), things: moved.things, tried: tried.join('\n'), triedN: tried.length }
const out = { key, problems: [...new Set(problems)].sort((x, z) => parseInt(x) - parseInt(z)), films, late, fill, pairs: low.slice(0, 40).map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })) }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], px = rest.match(/: (-?[\d.]+) px (?:from|between)/)?.[1], k = rest.replace(/^( yes| undo| less motion| at 200 %)*: /, '').replace(/^-?[\d.]+ px (from|between)/, 'px $1'); short.set(k, [...new Set([...(short.get(k) ?? []), px ? `${w}=${px}` : w])]) }
console.log([...short].slice(0, 90).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, tried: 0, depths: 0 })); console.log(JSON.stringify(films)); console.log(out.pairs.slice(0, 3).map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
