// node measure.mjs <folder of playwright-core> <browser> [--print]: opens the finished page in a browser without a window at every window of list.mjs, before
// and after «Yes» and «Undo», with all answers open, films one press picture by picture, presses in the middle of the movement by mouse, finger and key, and
// writes measured.json. What is refused stands in look.mjs (words, strings, pegs, buttons, yellow-green), in mouse.mjs (the walk of the mouse) and here.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { BACK, SCENES, TIME, TOTAL, WINDOWS } from './list.mjs'
import { THEN } from './words.mjs'
import { look } from './look.mjs'
import { film, read } from './film.mjs'
import { MOST, over, SPOIL, walk } from './mouse.mjs'
import { wcag } from './colour.mjs'
import { free, LEAST, NARROW, pairs as wordPairs } from './gaps.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), page = join(here, '..'), root = join(page, '..')
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/<b class="ms"[^>]*>\d+<\/b>|<span>(?:First drawn|Finished)[^<]*<\/span>/g, '').replace(/\s/g, '')
const key = createHash('sha256').update(same(readFileSync(join(page, 'index.html'), 'utf8'))).digest('hex').slice(0, 16)
const TYPES = { '.html': 'text/html', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' }, held = new Map()
const server = createServer(async (q, a) => { const u = q.url.split('?')[0], late = u.endsWith('.woff2') && q.headers.referer?.match(/late=(\d+)/)?.[1]; if (late) await held.get(late)?.gate; try { const b = u.endsWith('/spoiled.html') ? readFileSync(join(page, 'index.html'), 'utf8').replace('</body>', SPOIL) : readFileSync(join(root, normalize(decodeURIComponent(u)))); a.writeHead(200, { 'content-type': TYPES[extname(u)] ?? 'text/plain' }).end(b) } catch { a.writeHead(404).end() } })
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/microinteractions/index.html`, problems = [], pairs = new Map(), rows = {}, tried = [], late = {}, spaces = [], moved = {}, films = {}
const b = await chromium.launch({ executablePath: exe }), hexOf = (css) => '#' + css.match(/[\d.]+/g).slice(0, 3).map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()
const opened = () => { document.querySelectorAll('details').forEach((d) => { d.open = true }); return document.fonts.ready.then(() => new Promise((ok) => setTimeout(ok, 60))) }
const state = (tab) => tab.evaluate(() => { const s = document.querySelector('#scene'), y = document.querySelector('#yes'), e = [...s.querySelectorAll('.is-held')].find((q) => q.closest('svg').checkVisibility()), n = e.getAttribute('d').match(/-?[\d.]+/g).map(Number), v = (q) => +getComputedStyle(document.querySelector(q)).opacity > 0.98 && getComputedStyle(document.querySelector(q)).visibility === 'visible'; return { said: s.dataset.said, move: s.dataset.move ?? '', then: document.querySelector('#then').textContent, off: y.getAttribute('aria-disabled') === 'true', undo: !document.querySelector('#undo').hidden, line: n.length === 4 ? 'straight' : n.length === 6 ? 'held' : 'bent', ask: v('#ask'), told: v('#then') } })
const YES = { said: 'yes', move: '', then: THEN, off: true, undo: true, line: 'straight', ask: false, told: true }, NO = { said: 'no', move: '', then: '', off: false, undo: false, line: 'held', ask: true }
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
// no line lies across an opening of the house, but the one string that goes through it
async function doors(tab, w, tag) {
  const v = w < 600 ? 'm' : w < 1000 ? 't' : 'd', s = SCENES.house
  const hits = await tab.evaluate(([doors, walls, most]) => { const svg = [...document.querySelectorAll('#home svg')].find((q) => q.checkVisibility()), out = []; for (const [side, from, wide] of doors) { let through = 0; for (const e of svg.querySelectorAll('path')) { const long = e.getTotalLength(), half = e.classList.contains('wall') ? 0 : +e.style.getPropertyValue('--w') / 2; let hit = false; for (let i = 0; i <= 900; i++) { const p = e.getPointAtLength((long * i) / 900), [a, z] = side === 'floor' ? [p.x, p.y] : [p.y, p.x], at = side === 'floor' ? walls[2] : side === 'left' ? walls[0] : walls[1]; if (Math.abs(z - at) < 3 && a > from + 1 - half && a < from + wide - 1 + half) hit = true } if (hit) e.classList.contains('is-thin') ? through++ : out.push(`${side}: ${e.dataset.s ?? 'the wall'}`); if (hit && e.classList.contains('is-thin')) { const b = e.getBBox(), deep = side === 'floor' ? walls[2] - b.y : side === 'left' ? b.x + b.width - walls[0] : walls[1] - b.x; if (deep > most || deep < 8) out.push(`${side}: the string goes ${Math.round(deep)} units into the house`) } } if (through !== 1) out.push(`${side}: ${through} strings go through`) } return out }, [s.doors[v], s.walls[v], 44])
  for (const t of hits) problems.push(`${tag}: an opening of the house, ${t}`)
}
async function open([w, h], more = {}) {
  const phone = w < 1000 && !more.deviceScaleFactor, tag = `${w}${more.reducedMotion ? ' less motion' : ''}${more.deviceScaleFactor ? ' at 200 %' : ''}`
  const [tab, ctx] = await fresh([w, h], { hasTouch: phone, isMobile: phone, ...more })
  tab.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`)); tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${tag}: console: ${m.text().slice(0, 90)}`) })
  const one = await tab.evaluate(look), press = (s) => (phone ? tab.tap(s, { timeout: 3000 }) : tab.click(s, { timeout: 3000 })).catch(() => problems.push(`${tag}: ${s} cannot be pressed`))
  if (phone && h > w && one.yes > h - 8) problems.push(`${tag}: Yes ends at ${one.yes} px of ${h}`)
  if (!Object.keys(more).length) await doors(tab, w, tag)
  await press('#yes'); const quick = phone || more.reducedMotion
  if (quick) { const now = wrong(await state(tab), YES); if (now) problems.push(`${tag}: not at once: ${now}`); const n = await tab.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const c = getComputedStyle(e); return c.transitionDuration.split(',').some((t) => parseFloat(t) > 0) || c.animationName !== 'none' }).length); if (n) problems.push(`${tag}: ${n} things can move`) }
  await tab.waitForTimeout(quick ? 20 : TOTAL + 150); await settled(tab)
  const said = wrong(await state(tab), YES), two = await tab.evaluate(look); if (said) problems.push(`${tag}: after Yes: ${said}`)
  if (two.held !== one.held - 1) problems.push(`${tag}: ${one.held} strings wait, after Yes ${two.held}`)
  if (`${one.still}` !== `${two.still}` || `${one.spot}` !== `${two.spot}`) problems.push(`${tag}: something jumps after Yes: ${one.still} ${one.spot} and ${two.still} ${two.spot}`)
  await press('#undo'); await tab.waitForTimeout(quick ? 20 : BACK + 150); await settled(tab)
  const back = wrong(await state(tab), NO), three = await tab.evaluate(look); if (back) problems.push(`${tag}: after Undo: ${back}`)
  for (const [s, r] of [['', one], [' yes', two], [' undo', three]]) for (const t of r.bad) problems.push(`${tag}${s}: ${t}`)
  if (!Object.keys(more).length) rows[w] = one
  if (!Object.keys(more).length && [320, 390, 820, 1440].includes(w)) await grounds(tab, one, tag)
  await ctx.close()
}
// the free ground between two words of every heading and every name, at twice the points of the screen
async function ground([w, h]) {
  const [tab, ctx] = await fresh([w, h], { deviceScaleFactor: 2, isMobile: w < 1000, hasTouch: w < 1000 }), list = await tab.evaluate(wordPairs, NARROW)
  for (const q of free(list, await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true }), 2)) { spaces.push(q.share); if (q.share < LEAST) problems.push(`${w}: words run together, ${q.share.toFixed(2)} of the size: ${q.what}`) }
  await ctx.close()
}
async function lateFont([w, h]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000 }), tab = await ctx.newPage()
  await tab.addInitScript(() => { window.cls = 0; window.who = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.cls += e.value; for (const s of e.sources ?? []) window.who.push(s.node?.id || s.node?.className || s.node?.nodeName) } }).observe({ type: 'layout-shift', buffered: true }) })
  let free; held.set(String(w), { gate: new Promise((ok) => { free = ok }) }); const status = () => tab.evaluate(() => [...document.fonts].filter((f) => /Special Gothic/.test(f.family)).map((f) => f.status).join(' '))
  await tab.goto(`${base}?late=${w}`, { waitUntil: 'commit' }); await tab.waitForTimeout(1200); const early = await status(), was = await tab.evaluate(() => ['#ask', '.say .lead', '.facts', '#jobs'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top))); free(); await tab.evaluate(() => document.fonts.ready.then(() => 0)); await tab.waitForTimeout(300)
  const now = await tab.evaluate(() => ['#ask', '.say .lead', '.facts', '#jobs'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top)))
  if ((await status()) !== 'loaded' || /loaded/.test(early)) problems.push(`${w}: the font was not late: ${early}, ${await status()}`)
  late[w] = await tab.evaluate(() => window.cls); if (late[w] > 0.01 || `${was}` !== `${now}`) problems.push(`${w}: the first screen moves by ${late[w].toFixed(4)} when the font comes late (${was} and ${now}): ${await tab.evaluate(() => [...new Set(window.who)].join(', '))}`)
  await ctx.close()
}

// ---- the press itself, in every picture the browser draws
const centre = (tab, s) => tab.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }, s)
async function shoot(tab, ms, act) { await tab.evaluate(film, ms); await act(); await tab.waitForFunction(() => window.filmed, null, { timeout: 9000 }); return read(await tab.evaluate(() => window.filmed)) }
async function press() {
  const [tab, ctx] = await fresh([1440, 900]), m = tab.mouse, yes = await centre(tab, '#yes'), all = [], hit = async () => { await m.down(); await m.up() }; await tab.waitForTimeout(600)
  // five presses; the one in the middle by its length is told, because this computer has other work too
  for (let i = 0; i < 5; i++) {
    await m.move(yes[0] - 50, yes[1] - 9); await m.move(...yes); await tab.waitForTimeout(120); const go = await shoot(tab, TOTAL + 200, hit)
    const undo = await centre(tab, '#undo'); await m.move(undo[0] - 9, undo[1]); await m.move(...undo); await tab.waitForTimeout(60); all.push([go, await shoot(tab, BACK + 200, hit)])
  }
  const middle = (k) => all.map((q) => q[k]).sort((x, y) => x.still - y.still)[2], go = middle(0), back = middle(1); Object.assign(films, { yes: go, undo: back, lengths: all.map((q) => [q[0].still, q[1].still]) })
  if (go.answers === null || go.answers >= 100) problems.push(`the press: the peg answers after ${go.answers} ms`)
  if (go.still < 600 || go.still > 800) problems.push(`the press: still after ${go.still} ms`)
  if (back.still >= go.still) problems.push(`the press: Undo takes ${back.still} ms and Yes ${go.still}`)
  if (Math.abs(go.end) > 0.05) problems.push(`the press: the string ends ${go.end} px from its rest`)
  if (go.tops.length < 3 || go.tops.length > 4) problems.push(`the press: ${go.tops.length} swings`)
  go.tops.slice(1).forEach((q, i) => { const r = Math.abs(q.px / go.tops[i].px); if (Math.abs(r - TIME.share) > 0.07 && Math.abs(q.px) > 4) problems.push(`the press: swing ${i + 2} has ${r.toFixed(2)} of the one before it`) })
  for (const [what, f] of [['Yes', go], ['Undo', back]]) { if (f.ends > 1) problems.push(`the press, ${what}: an end of the string is ${f.ends.toFixed(1)} px off`); if (f.near < 15.6) problems.push(`the press, ${what}: the string comes to ${f.near} px from «${f.who}» after ${f.whoAt} ms`); if (f.curves > 1) problems.push(`the press, ${what}: more than one arc`) }
  await ctx.close()
}
// the second press, the press in the middle, by every hand
async function hands() {
  const did = (what, by, got, want, then) => { const w = wrong(got, want); tried.push(`| ${what} | ${by} | ${then} | ${w || 'as promised'} |`); if (w) problems.push(`by hand: ${what}, ${by}: ${w}`) }
  const CASES = [
    ['«Yes» twice at once', [['#yes', 0], ['#yes', 0]], YES, 'stays yes, nothing happens twice'], ['«Yes» again while the string swings', [['#yes', 0], ['#yes', 260]], YES, 'stays yes, the swing goes on'], ['«Yes» again when it is still', [['#yes', 0], ['#yes', 900]], YES, 'stays yes'],
    ['«Undo» while the request fades', [['#yes', 0], ['#undo', 30]], NO, 'back at the peg'], ['«Undo» in the middle of the swing', [['#yes', 0], ['#undo', 240]], NO, 'pulled down from where it is'], ['«Yes» while it is pulled down', [['#yes', 0], ['#undo', 850], ['#yes', 170]], YES, 'let go from where it is'], ['«Yes», «Undo», «Yes» as fast as it goes', [['#yes', 0], ['#undo', 0], ['#yes', 0]], YES, 'the last press wins'],
  ]
  const mouse = async () => { const [tab, ctx] = await fresh([1440, 900]); for (const [what, steps, want, then] of CASES) { await tab.reload(); await tab.evaluate(opened); let worst = 0; for (const [s, wait] of steps) { await tab.waitForTimeout(wait); const c = await centre(tab, s); await tab.mouse.move(...c); await tab.mouse.down(); await tab.mouse.up() } await tab.waitForTimeout(900); await settled(tab); did(what, 'mouse', await state(tab), want, then) } await ctx.close() }
  const finger = async () => { const [tab, ctx] = await fresh([390, 844], { hasTouch: true, isMobile: true }); for (const [what, steps, want, then] of CASES) { await tab.reload(); await tab.evaluate(opened); for (const [s, wait] of steps) { await tab.waitForTimeout(Math.min(wait, 300)); await tab.touchscreen.tap(...(await centre(tab, s))) } did(what, 'finger', await state(tab), want, 'at once') } await ctx.close() }
  const keys = async () => {
    const [tab, ctx] = await fresh([1440, 900]), k = (q) => tab.keyboard.press(q), on = () => tab.evaluate(() => document.activeElement.id); await tab.focus('#yes')
    for (const [what, list, want, focus] of [['«Yes» by Enter', ['Enter'], YES, 'yes'], ['Enter again', ['Enter'], YES, 'yes'], ['Escape', ['Escape'], NO, 'yes'], ['«Yes» by Space, Tab, «Undo» by Space', ['Space', 'Tab', 'Space'], NO, 'yes'], ['Enter and Escape as fast as it goes', ['Enter', 'Escape', 'Enter', 'Escape'], NO, 'yes']]) { for (const q of list) await k(q); did(what, 'key', await state(tab), want, 'at once, nothing moves'); if ((await on()) !== focus) problems.push(`by hand: the focus after ${what} is on ${await on()}`) }
    // a key in the middle of a movement that a mouse began
    const c = await centre(tab, '#yes'); await tab.mouse.move(...c); await tab.mouse.down(); await tab.mouse.up(); await tab.waitForTimeout(200); await k('Escape'); did('Escape in the middle of the swing', 'mouse, then key', await state(tab), NO, 'back at the peg at once')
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

// the film runs alone, so that nothing else takes its time; the rest four at a time
await press()
if (process.argv.includes('--film')) { console.log(JSON.stringify(films, null, 1), problems.join('\n')); await b.close(); process.exit() }
const queue = [hands, everywhere, () => walks([1280, 720]), () => walks([1440, 900]), () => walks([1920, 1080]), spoiled, ...WINDOWS.map((w) => () => open(w)), ...WINDOWS.map((w) => () => ground(w)), () => open([720, 450], { deviceScaleFactor: 2 }), () => open([1440, 900], { reducedMotion: 'reduce' }), ...[[320, 640], [360, 640], [390, 844], [430, 932], [820, 1180], [1440, 900]].map((w) => () => lateFont(w))]
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) { try { await queue.shift()() } catch (e) { problems.push(`not measured: ${e.message.split('\n')[0]}`) } } }))
await b.close(); server.close()

const every = Object.values(rows), low = [...pairs.values()].sort((x, y) => x.ratio - y.ratio), W = rows[1440], y = films.yes, u = films.undo, floor = (v) => Math.floor(v * 10) / 10, least = (k) => floor(Math.min(...every.map((r) => r[k])))
const at = (i) => y.tops[i]?.ms ?? 0, sizes = y.tops.map((q) => `| ${q.px < 0 ? 'up' : 'down'} | ${q.ms} | ${Math.abs(q.px)} |`).join('\n')
const shown = { answers: y.answers, moments: [0, SCENES.press.moments[1], at(0), at(1), at(2), y.still] }
const fill = W && { answers: y.answers, leaves: y.leaves, gone: y.gone, told: y.told, still: y.still, back: u.still, undoAnswers: u.leaves, sizes, swings: y.tops.length, top1: Math.abs(y.tops[0]?.px ?? 0), pictures: y.pictures, between: y.between, nearest: Math.min(y.near, u.near), ends: y.ends.toFixed(1), gap: Math.max(...every.map((r) => r.gap)).toFixed(2), near: least('near'), own: least('own'), air: least('air'), end: Math.floor(least('end')), side: least('side'), smallest: least('smallest'), words: (Math.floor(Math.min(...spaces) * 100) / 100).toFixed(2), spacesN: spaces.length, waiting: W.held, straight: W.quiet, press: W.press, headings: W.headings, yes390: rows[390].yes, yes360: rows[360].yes, yes320: rows[320].yes, lowest: (Math.floor(low[0].ratio * 100) / 100).toFixed(2), late: Math.max(...Object.values(late)).toFixed(4), moved: Math.max(moved[1280], moved[1440], moved[1920]), jumped: Math.round(moved.spoiled), things: moved.things, tried: tried.join('\n'), triedN: tried.length }
const out = { key, problems: [...new Set(problems)].sort((x, z) => parseInt(x) - parseInt(z)), film: shown, films, late, fill, pairs: low.map((p) => ({ ...p, ratio: +p.ratio.toFixed(2) })) }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)([^]*)$/) ?? [0, '', t], k = rest.replace(/^( yes| undo| less motion| at 200 %)*: /, '').replace(/^-?[\d.]+ px (from|between)/, 'px $1'); const px = rest.match(/: (-?[\d.]+) px (?:from|between)/)?.[1]; short.set(k, [...new Set([...(short.get(k) ?? []), px ? `${w}=${px}` : w])]) }
console.log([...short].slice(0, 90).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(JSON.stringify({ ...fill, tried: 0, sizes: 0 })); console.log(JSON.stringify(films)); console.log(out.pairs.slice(0, 3).map((p) => `${p.ratio} ${p.text} on ${p.ground} ${p.what}`).join('\n'))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
