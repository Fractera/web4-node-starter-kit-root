// node fallback.mjs <folder of playwright-core> <browser> <folder of our fonts> <roboto-700.woff2> <roboto-400.woff2>: writes fallback.json. Until our file
// arrives the words stand in a font of the device, resized to the width of our own words on the first screen, because a line that breaks elsewhere moves the
// page. It fails if a line does move, at every known width of a phone.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const [, , pw, exe, fonts, bold, plain] = process.argv, { chromium } = createRequire(import.meta.url)(pw), at = (p) => new URL(p, import.meta.url)
const b64 = (p) => `url(data:font/woff2;base64,${readFileSync(p).toString('base64')})`
const SPARE = [['Head Spare', 'head', 'Arial Bold', 'local("Liberation Sans Bold")'], ['Head Spare Roboto', 'head', 'Roboto Bold', b64(bold)], ['Text Spare', 'text', 'Arial', 'local("Liberation Sans")'], ['Text Spare Roboto', 'text', 'Roboto', b64(plain)]]
const b = await chromium.launch({ executablePath: exe }), tab = await b.newPage({ viewport: { width: 390, height: 844 } })
const html = readFileSync(at('../index.html'), 'utf8').replace(/@font-face\{[^}]*\}/g, '').replace(/<link[^>]*>|<img[^>]*>|<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->/g, '')
await tab.setContent(html)
await tab.addStyleTag({ content: `@font-face{font-family:"Special Gothic";src:${b64(`${fonts}/special-gothic-latin-wdth-normal.woff2`)};font-weight:400 700;font-stretch:75% 125%}` + SPARE.map(([n, , , s]) => `@font-face{font-family:"raw ${n}";src:${s};font-weight:100 900}`).join('') })
const out = await tab.evaluate(async (spare) => {
  const JOBS = { head: ['#t-hero'], text: ['.say .lead', '.facts', '#ask', '.say .btn', '#yes'] }
  for (const n of ['Special Gothic', ...spare.map((s) => `raw ${s[0]}`)]) for (const w of [400, 600, 700]) await document.fonts.load(`${w} 20px "${n}"`)
  const wide = (list, family) => { let n = 0; for (const s of list) for (const e of document.querySelectorAll(s)) { const c = e.cloneNode(true), k = getComputedStyle(e); c.removeAttribute('id'); c.style.cssText = `position:absolute;left:0;top:0;width:max-content;max-width:none;padding:0;border:0;white-space:nowrap;font:${k.fontWeight} 40px "${family}";font-stretch:${k.fontStretch};letter-spacing:${parseFloat(k.letterSpacing) / parseFloat(k.fontSize) || 0}em`; document.body.append(c); n += c.getBoundingClientRect().width; c.remove() } return n }
  const pen = document.createElement('canvas').getContext('2d'), pc = (v) => `${+(v * 100).toFixed(2)}%`; pen.font = '700 1000px "Special Gothic"'
  const m = pen.measureText('H'), up = m.fontBoundingBoxAscent / 1000, down = m.fontBoundingBoxDescent / 1000
  return spare.map(([name, job, device]) => { const k = wide(JOBS[job], 'Special Gothic') / wide(JOBS[job], `raw ${name}`); return { name, device, 'size-adjust': pc(k), 'ascent-override': pc(up / k), 'descent-override': pc(down / k), 'line-gap-override': '0%' } })
}, SPARE)
await tab.addStyleTag({ content: out.map((s, i) => `@font-face{font-family:"${s.name}";src:${SPARE[i][3]};font-weight:100 900;${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('') })
const SETS = { ours: ['Special Gothic', 'Special Gothic'], Arial: ['Head Spare', 'Text Spare'], Roboto: ['Head Spare Roboto', 'Text Spare Roboto'] }
let bad = 0
for (const w of [320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440, 820, 1000, 1280, 1440]) {
  await tab.setViewportSize({ width: w, height: w > 900 ? 900 : 844 })
  const got = await tab.evaluate(async (sets) => { const all = {}, root = document.documentElement.style; for (const [k, [h, t]] of Object.entries(sets)) { root.setProperty('--head', `"${h}"`); root.setProperty('--text', `"${t}"`); for (const f of [h, t]) for (const q of [400, 600, 700]) await document.fonts.load(`${q} 20px "${f}"`); all[k] = ['h1', '#ask', '.say .lead', '.acts', '.facts', '#jobs'].map((s) => { const e = document.querySelector(s); return [s, Math.round(e.getBoundingClientRect().top + scrollY), e.offsetHeight] }) } return all }, SETS)
  for (const k of Object.keys(SETS).slice(1)) got[k].forEach(([s, t, h], i) => { const [, T, H] = got.ours[i]; if (Math.abs(t - T) > 2 || (s !== '#jobs' && Math.abs(h - H) > 2)) { bad++; console.log(`${w} ${k}: ${s} stands at ${t}, ${h} high, not ${T}, ${H}`) } })
}
await b.close()
writeFileSync(at('fallback.json'), JSON.stringify(out, null, 1))
console.log(out.map((s) => `${s.name} ${s['size-adjust']}`).join(', '))
console.log(bad ? '===FALLBACK_FAILED===' : '===FALLBACK_OK===')
process.exit(bad ? 1 : 0)
