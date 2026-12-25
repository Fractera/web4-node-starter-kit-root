// node measure.mjs <folder of playwright-core> <browser> [--print] : opens the finished page in a browser without a window, at every window of
// list.mjs, before and after «Yes», with all answers open, and writes measured.json. The ground of every line of text is read from a picture of
// the page with its words made invisible, so a word is measured on what is really under it, water and night included.
// Refused: a pair under 4.5 : 1 (or a glass line under 3 : 1), a word nearer than 28 px to a vessel it does not belong to, a word cut by the
// window or lying on another, a thing to press under 44 px, text under 13 px, two filled actions in one view, «Yes» under the first screen.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { NEAR, WINDOWS } from './list.mjs'
import { apca, toHex, wcag } from './ramps.mjs'

const [, , pw, exe] = process.argv, need = createRequire(import.meta.url), { chromium } = need(pw), sharp = need('sharp')
const here = dirname(fileURLToPath(import.meta.url)), file = join(dirname(here), 'index.html'), html = readFileSync(file, 'utf8')
const key = createHash('sha256').update(html.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')).digest('hex').slice(0, 16)

function look({ NEAR }) {
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], lines = []
  const seen = (e) => e.checkVisibility({ visibilityProperty: true })
  const where = (e) => e.closest('section')?.id || 'first screen'
  const name = (e) => `${where(e)} «${e.textContent.trim().slice(0, 28)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), range = document.createRange()
    range.selectNodeContents(t)
    for (const b of range.getClientRects()) if (b.width > 2) {
      // Anek Latin: the middle of its box stands 0.35 em over the foot of a letter; a capital is 0.64 em, a tail 0.2 em
      const foot = b.top + b.height / 2 + size * 0.35
      lines.push({ e, l: b.left, r: b.right, t: foot - size * 0.66, b: foot + size * (/[gjpqy,;()]/.test(t.data) ? 0.2 : 0.02), size, bold: +c.fontWeight >= 700, color: c.color, night: !!e.closest('.night'), light: !!e.closest('.light,.yes') })
    }
    if (size < 13) bad.push(`${size} px: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 12 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  const holder = (e) => e.closest('p,h1,h2,h3,li,a,button,summary,th,td,figcaption')
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (holder(a.e) !== holder(b.e) && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  // vessels and drops: the drawn shapes themselves, not their boxes on the page
  const shapes = [...main.querySelectorAll('[data-vessel] path,.yes path')].filter((p) => p.getBoundingClientRect().width && seen(p)).map((p) => ({ p, own: p.closest('.tubes') ?? p.closest('li,.stage,.scene,figure,#last .yes') ?? p.closest('[data-vessel]'), b: p.getBoundingClientRect(), id: p.closest('[data-vessel]')?.dataset.vessel ?? 'the drop' }))
  let nearest = Infinity
  for (const q of lines) for (const s of shapes) {
    if (s.own.contains(q.e)) continue
    const d = Math.hypot(Math.max(s.b.left - q.r, q.l - s.b.right, 0), Math.max(s.b.top - q.b, q.t - s.b.bottom, 0))
    if (d >= NEAR) { nearest = Math.min(nearest, d); continue }
    // the box is near: ask the outline itself
    const m = s.p.getScreenCTM(), n = s.p.getTotalLength(); let far = Infinity
    for (let k = 0; k <= 160; k++) { const v = s.p.getPointAtLength((n * k) / 160).matrixTransform(m); far = Math.min(far, Math.hypot(Math.max(v.x - q.r, q.l - v.x, 0), Math.max(v.y - q.b, q.t - v.y, 0))) }
    nearest = Math.min(nearest, far)
    if (far < NEAR) bad.push(`${Math.round(far)} px from ${s.id}: ${name(q.e)}`)
  }
  for (const a of main.querySelectorAll('a,button,summary')) if (seen(a)) { const b = a.getBoundingClientRect(); if (b.height < 43.9 || b.width < 43.9) bad.push(`${Math.round(b.width)} × ${Math.round(b.height)} to press: ${name(a)}`) }
  const fills = [...main.querySelectorAll('a,button')].filter(seen).filter((a) => a.querySelector('.drop') || !['rgba(0, 0, 0, 0)', getComputedStyle(document.body).backgroundColor].includes(getComputedStyle(a).backgroundColor)).map((a) => { const b = (a.querySelector('.drop') ?? a).getBoundingClientRect(); return [b.top, b.bottom] })
  const line = (sel, ground) => { const p = document.querySelector(sel); return p && { line: getComputedStyle(p).stroke === 'none' ? getComputedStyle(p).fill : getComputedStyle(p).stroke, ground: getComputedStyle(document.querySelector(ground)).backgroundColor } }
  const wait = document.querySelector('.scene button:not([hidden])').getBoundingClientRect(), ask = document.querySelector('#ask').lastElementChild.getBoundingClientRect()
  return { bad: [...new Set(bad)], texts: lines.map(({ e, ...q }) => ({ ...q, name: name(e), where: where(e) })), fills, height: document.documentElement.scrollHeight, end: main.getBoundingClientRect().bottom, nearest, first: Math.round(Math.max(wait.bottom, ask.bottom)), strokes: { 'a line of a glass on the page': line('#jobs .g', 'body'), 'the drop on the page': line('#jobs .drop', 'body'), 'a line of a glass in the night': line('#hours .g', '#hours'), 'the drop in the night': line('#hours .drop', '#hours') } }
}

const hexOf = (css) => { // the browser gives oklch() or rgb(); one canvas pixel would do, but the numbers are here already
  const v = css.match(/-?[\d.]+/g).map(Number)
  if (css.startsWith('rgb')) return '#' + v.slice(0, 3).map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase()
  const [l, c, h] = v, a = c * Math.cos((h * Math.PI) / 180), k = c * Math.sin((h * Math.PI) / 180), [p, q, r] = [l + 0.3963377774 * a + 0.2158037573 * k, l - 0.1055613458 * a - 0.0638541728 * k, l - 0.0894841775 * a - 1.291485548 * k].map((x) => x ** 3)
  return toHex([4.0767416621 * p - 3.3077115913 * q + 0.2309699292 * r, -1.2684380046 * p + 2.6097574011 * q - 0.3413193965 * r, -0.0041960863 * p - 0.7034186147 * q + 1.707614701 * r])
}
const b = await chromium.launch({ executablePath: exe }), problems = [], pairs = new Map(), all = {}
async function grounds(tab, r, tag) {
  await tab.addStyleTag({ content: '*{color:transparent!important}summary::after{color:transparent!important}' })
  const { data, info } = await sharp(await tab.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (const q of r.texts) {
    const seen = new Map(); let all = 0
    const [x0, x1, y0, y1] = [Math.max(0, Math.ceil(q.l)), Math.min(info.width - 1, Math.floor(q.r)), Math.max(0, Math.ceil(q.t)), Math.min(info.height - 1, Math.floor(q.b))]
    for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x += 3) { const i = (y * info.width + x) * 3, k = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; seen.set(k, (seen.get(k) ?? 0) + 1); all++ }
    const text = hexOf(q.color), limit = q.size >= 24 || (q.size >= 18.67 && q.bold) ? 3 : 4.5
    for (const [k, times] of seen) if (times / all > 0.04) {
      const ground = '#' + k.toString(16).padStart(6, '0').toUpperCase(), ratio = wcag(text, ground), id = `${text} ${ground} ${q.night}`
      const old = pairs.get(id)
      if (!old) pairs.set(id, { text, ground, ratio, lc: apca(text, ground), night: q.night, size: q.size, what: q.name })
      else if (q.size < old.size) Object.assign(old, { size: q.size, what: q.name })
      if (ratio < 4.5) problems.push(`${tag}: ${ratio.toFixed(2)} (needs 4.5, by size ${limit}): ${q.name}, ${text} on ${ground}`)
    }
  }
}
async function open([w, h]) {
  const tab = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 1000 })
  await tab.goto(pathToFileURL(file).href)
  await tab.evaluate(() => { document.fonts.ready; document.querySelectorAll('details').forEach((d) => { d.open = true }) })
  await tab.evaluate(() => document.fonts.ready)
  const one = (all[w] = await tab.evaluate(look, { NEAR }))
  if (one.first > h && w < 1000 && h > w) problems.push(`${w}: the request or Yes ends at ${one.first} px, under the first screen`)
  await tab.click('#yes'); await tab.waitForSelector('#undo:not([hidden])'); await tab.waitForTimeout(w < 1000 ? 50 : 700)
  const two = await tab.evaluate(look, { NEAR })
  for (const [state, r] of [['', one], [' after Yes', two]]) for (const t of r.bad) problems.push(`${w}${state}: ${t}`)
  if ([360, 390, 1000, 1440].includes(w)) { await grounds(tab, two, `${w} after Yes`); if (w === 390 || w === 1440) { await tab.reload(); await tab.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true })); await tab.evaluate(() => document.fonts.ready); await grounds(tab, one, `${w}`) } }
  await tab.close()
}
const queue = [...WINDOWS].sort((x, y) => y[0] - x[0])
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) await open(queue.shift()) }))
await b.close()
// what is filled at every height of the window, step by step of 40 px, down to the end of the page itself
const filled = [[390, 844], [1440, 900]].map(([w, h]) => { const r = all[w]; let most = 0, none = 0, stops = 0; for (let y = 0; y <= r.end - h; y += 40) { const k = r.fills.filter(([t, q]) => q > y + 1 && t < y + h - 1).length; most = Math.max(most, k); if (!k) none++; stops++ } if (most > 1) problems.push(`${w}: ${most} filled actions in one view`); return { w, h, stops, most, none } })
const lines = Object.entries(all[1440].strokes).map(([what, q]) => { const line = hexOf(q.line), ground = hexOf(q.ground), ratio = wcag(line, ground); if (ratio < 3) problems.push(`${what}: ${ratio.toFixed(2)}`); return { what, line, ground, ratio, lc: apca(line, ground) } })
const out = { key, windows: WINDOWS.map((w) => w[0]), problems: [...new Set(problems)].sort((x, y) => parseInt(x) - parseInt(y)), pairs: [...pairs.values()].map((p) => ({ ...p, size: `${+p.size.toFixed(1)} px`, ratio: +p.ratio.toFixed(3), lc: +p.lc.toFixed(1) })).sort((x, y) => x.ratio - y.ratio), lines, filled, nearest: Math.round(Math.min(...Object.values(all).map((r) => r.nearest))), first: Object.fromEntries(Object.entries(all).map(([w, r]) => [w, r.first])) }
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
const short = new Map(); for (const t of out.problems) { const [, w, rest] = t.match(/^(\d+)[^:]*: (.*)$/) ?? [0, '', t]; short.set(rest, [...new Set([...(short.get(rest) ?? []), w])]) }
console.log([...short].slice(0, 25).map(([t, w]) => `${t} [${w}]`).join('\n')); console.log(out.pairs.slice(0, 14).map((p) => `${p.ratio} Lc ${p.lc} ${p.text} on ${p.ground} ${p.night ? 'night' : ''} ${p.size} ${p.what}`).join('\n'))
console.log(JSON.stringify(out.lines.map((l) => [l.what, l.ratio.toFixed(2)])), JSON.stringify(filled), out.nearest, JSON.stringify(out.first))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
