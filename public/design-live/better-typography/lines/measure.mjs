// node measure.mjs <folder of playwright-core> <browser> [--print] : opens the finished page in a browser without a window, at every window of
// list.mjs, before and after «Yes», with all answers open, and writes measured.json: the size, line height, weight and letter spacing of every
// role, the characters in the longest line, the width of every set line, how near a word comes to a big sign, what is cut, what is too small to press.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { LINES, NEAR, ROLES, SIGNS, WINDOWS } from './list.mjs'

const [, , pw, exe] = process.argv, { chromium } = createRequire(import.meta.url)(pw)
const here = dirname(fileURLToPath(import.meta.url)), file = join(dirname(here), 'index.html'), html = readFileSync(file, 'utf8')
const key = createHash('sha256').update(html.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s/g, '')).digest('hex').slice(0, 16)

function look({ ROLES, SIGNS, NEAR, ids }) {
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], texts = [], roles = {}
  const seen = (e) => e.checkVisibility({ visibilityProperty: true })
  const name = (e) => (e.closest('section')?.getAttribute('aria-labelledby') ?? '') + ' «' + e.textContent.trim().slice(0, 28) + '»'
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), byBlock = new Map()
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement
    if (!t.data.trim() || e.closest('script,style,.sample') || !seen(e)) continue
    const role = ROLES.map(([n, sel]) => ({ n, hit: e.closest(sel) })).filter((r) => r.hit)
    if (!role.length) { bad.push(`text outside the scale: ${name(e)}`); continue }
    role.sort((a, b) => (a.hit === b.hit ? 0 : a.hit.contains(b.hit) ? 1 : -1))
    const { n, hit } = role[0], c = getComputedStyle(e), size = parseFloat(c.fontSize)
    const r = (roles[n] ??= { sizes: new Set(), lh: new Set(), w: new Set(), ls: new Set(), chars: 0 })
    r.sizes.add(+size.toFixed(1)); r.w.add(+c.fontWeight); r.lh.add(+(parseFloat(c.lineHeight) / size).toFixed(2)); r.ls.add(c.letterSpacing === 'normal' ? 0 : +(parseFloat(c.letterSpacing) / size).toFixed(3))
    if (size < 13) bad.push(`${size} px: ${name(e)}`)
    if (size < 27.95 && +c.fontWeight < 400) bad.push(`weight ${c.fontWeight} at ${size.toFixed(1)} px: ${name(e)}`)
    const range = document.createRange()
    for (let i = 0; i < t.data.length; i++) {
      range.setStart(t, i); range.setEnd(t, i + 1)
      const b = range.getClientRects()[0]
      if (!b || (!b.width && /\s/.test(t.data[i]))) continue
      const list = byBlock.get(hit) ?? byBlock.set(hit, []).get(hit), mid = b.top + b.height / 2, last = list[list.length - 1]
      if (last && Math.abs(last.mid - mid) < size * 0.4 && b.left > last.r - size) { last.s += t.data[i]; last.r = Math.max(last.r, b.right) }
      else list.push({ s: t.data[i], l: b.left, r: b.right, mid, size, e, n })
    }
  }
  let longest = { chars: 0 }
  for (const [hit, list] of byBlock) for (const q of list) {
    const running = ROLES.find((r) => r[0] === q.n)[3], k = q.s.trim().length
    if (!k) continue
    roles[q.n].chars = Math.max(roles[q.n].chars, k)
    if (running && k > longest.chars) longest = { chars: k, s: q.s.trim() }
    if (running && k > 75) bad.push(`${k} characters in a line: ${name(hit)}`)
    // the letters themselves: the font has its middle 0.4 em above the foot of a letter; a tail goes 0.2 em lower
    texts.push({ hit, e: q.e, s: q.s.trim(), l: q.l, r: q.r, t: q.mid - q.size * 0.34, b: q.mid + q.size * (/[gjpqyQ,;()]/.test(q.s) ? 0.6 : 0.41) })
    if ((q.l < 12 || q.r > vw - 12) && !q.e.closest('.sign')) bad.push(`cut by the window: ${name(hit)}`)
  }
  const plain = texts.filter((t) => !t.e.closest('.sign,.word'))
  for (let i = 0; i < plain.length; i++) for (let j = i + 1; j < plain.length; j++) {
    const a = plain[i], b = plain[j]
    if (a.hit !== b.hit && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad.push(`a word on a word: ${name(a.hit)} and ${name(b.hit)}`)
  }
  const signs = {}
  for (const [id, s] of Object.entries(SIGNS)) {
    const el = document.querySelector(`[data-sign="${id}"]`), b = el.getBoundingClientRect(), own = s.own && document.querySelector(s.own)
    let near = Infinity
    for (const t of texts) {
      if (el.contains(t.e)) continue
      const dx = Math.max(b.left - t.r, t.l - b.right, 0), dy = Math.max(b.top - t.b, t.t - b.bottom, 0), d = Math.hypot(dx, dy)
      if (d === 0) bad.push(`the sign ${s.text} crosses ${name(t.hit)}`)
      if (own && own.contains(t.e)) continue
      near = Math.min(near, d)
      if (d < NEAR) bad.push(`${Math.round(d)} px from the sign ${s.text}: ${name(t.hit)}`)
    }
    signs[id] = { w: Math.round(b.width), h: Math.round(b.height), near: Math.round(near) }
  }
  for (const c of document.querySelectorAll('main .caret')) if (seen(c)) {
    const b = c.getBoundingClientRect()
    if (b.width < 13.9 || b.width > 26.5) bad.push(`a caret of ${b.width} px`)
    if (b.right > vw) bad.push('a caret is cut')
  }
  const lines = {}
  for (const id of ids) {
    const el = document.querySelector(`[data-line="${id}"]`), g = document.createRange()
    g.selectNodeContents(el)
    lines[id] = { size: Math.round(parseFloat(getComputedStyle(el).fontSize)), width: Math.round(g.getBoundingClientRect().width), caret: !!el.querySelector('.caret'), stop: /\.”?$/.test(el.textContent.trim()) }
  }
  let press = Infinity
  for (const a of main.querySelectorAll('a,button,summary')) if (seen(a)) {
    const b = a.getBoundingClientRect()
    press = Math.min(press, b.height, b.width)
    if (b.height < 43.9 || b.width < 43.9) bad.push(`${Math.round(b.width)} × ${Math.round(b.height)} to press: ${name(a)}`)
  }
  const wait = document.querySelector('.scene button:not([hidden])').getBoundingClientRect()
  return { bad: [...new Set(bad)], roles: Object.fromEntries(Object.entries(roles).map(([k, r]) => [k, { sizes: [...r.sizes], lh: [...r.lh], w: [...r.w], ls: [...r.ls], chars: r.chars }])), longest, signs, lines, press, yes: Math.round(wait.bottom + scrollY) }
}

const b = await chromium.launch({ executablePath: exe }), problems = [], all = {}
// six windows at a time
const open = async ([w, h]) => {
  const tab = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 1000 })
  await tab.goto(pathToFileURL(file).href)
  await tab.evaluate(() => document.fonts.ready)
  await tab.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true }))
  const arg = { ROLES, SIGNS, NEAR, ids: Object.keys(LINES) }
  const one = (all[w] = await tab.evaluate(look, arg))
  await tab.click('#yes')
  await tab.waitForSelector('#undo:not([hidden])')
  const two = await tab.evaluate(look, arg)
  for (const [state, r] of [['', one], [' after Yes', two]]) for (const t of r.bad) problems.push(`${w}${state}: ${t}`)
  if (one.yes > h && w < 1000 && h > w) problems.push(`${w}: Yes ends at ${one.yes} px, under the first screen`)
  for (const [id, l] of Object.entries(LINES)) if (one.lines[id].caret !== (l.end === 'caret') || one.lines[id].stop !== (l.end === 'stop')) problems.push(`${id} ends with something else than the list says`)
  await tab.close()
}
const queue = [...WINDOWS]
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await open(queue.shift()) }))
await b.close()
problems.sort((x, y) => parseInt(x) - parseInt(y))
const D = all[1440], P = all[390], each = Object.values(all)
const side = (r) => ({ min: Math.min(...r.sizes), max: Math.max(...r.sizes), chars: r.chars })
const uni = (n, k) => [...new Set(each.flatMap((r) => r.roles[n]?.[k] ?? []))].sort((x, y) => x - y)
const out = {
  key, windows: WINDOWS.map((w) => w[0]), problems: [...new Set(problems)],
  roles: ROLES.map(([name, , what]) => ({ name, what, phone: side(P.roles[name]), desk: side(D.roles[name]), lh: uni(name, 'lh'), weights: uni(name, 'w'), ls: uni(name, 'ls') })),
  lines: D.lines,
  signs: Object.entries(SIGNS).map(([id, s]) => ({ text: s.text, ...D.signs[id], near: Math.min(...each.map((r) => r.signs[id].near)) })),
  longest: each.map((r) => r.longest).sort((x, y) => y.chars - x.chars)[0],
  press: Math.floor(Math.min(...each.map((r) => r.press)) + 0.1),
  yes: Object.fromEntries(Object.entries(all).map(([w, r]) => [w, r.yes])),
}
if (!process.argv.includes('--print')) writeFileSync(join(here, 'measured.json'), JSON.stringify(out, null, 1))
console.log(out.problems.join('\n'))
console.log(out.roles.map((r) => [r.name, r.phone.min, r.phone.max, r.phone.chars, '|', r.desk.min, r.desk.max, r.desk.chars, '| lh', r.lh.join(), '| ls', r.ls.join(), '| w', r.weights.join()].join(' ')).join('\n'))
console.log(out.longest, JSON.stringify(out.yes), JSON.stringify(out.signs))
console.log(out.problems.length ? '===MEASURE_FAILED===' : '===MEASURE_OK===')
