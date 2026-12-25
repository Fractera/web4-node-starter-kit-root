// node fallback.mjs <folder of playwright-core> <browser> <folder with roboto-400.woff2 and roboto-700.woff2>: writes fallback.json.
// Until Reddit Sans Condensed arrives the words stand in a font of the device. The real words of the page are measured in our two cuts and in Arial (Liberation
// Sans has its widths) and Roboto; each spare font is resized so that they take the same room, and its height is set to ours. Then the first screen
// is laid out in all three at every known width of a phone, and the script fails if a line breaks elsewhere.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const [, , pw, exe, rob] = process.argv, { chromium } = createRequire(import.meta.url)(pw), at = (p) => new URL(p, import.meta.url)
const b64 = (p) => `url(data:font/woff2;base64,${readFileSync(p).toString('base64')})`
const b = await chromium.launch({ executablePath: exe }), tab = await b.newPage({ viewport: { width: 390, height: 844 } })
const html = readFileSync(at('../index.html'), 'utf8').replace(/@font-face\{[^}]*\}/g, '').replace(/<link[^>]*>|<img[^>]*>|<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->/g, '')
const face = (name, src, weight, more = '') => `@font-face{font-family:"${name}";src:${src};font-weight:${weight};${more}}`
const FILES = { Arial: { text: 'local("Liberation Sans")', big: 'local("Liberation Sans Bold")' }, Roboto: { text: b64(`${rob}/roboto-400.woff2`), big: b64(`${rob}/roboto-700.woff2`) } }
await tab.setContent(html)
await tab.addStyleTag({ content: face('Reddit Sans Condensed', b64(at('../../assets/fonts/reddit-sans-condensed-latin-wght-normal.woff2')), '200 900') + Object.entries(FILES).map(([d, f]) => face(`${d} text`, f.text, '100 900') + face(`${d} big`, f.big, '100 900')).join('') })
const out = await tab.evaluate(async () => {
  const words = { text: [], big: [] }, walk = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) { const e = walk.currentNode.parentElement, t = walk.currentNode.data.trim(); if (t && !e.closest('script,style')) { const c = getComputedStyle(e); (+c.fontWeight > 600 ? words.big : words.text).push([t, +c.fontWeight, e.closest('.hero') ? 6 : 1]) } }
  await Promise.all(['400 20px "Reddit Sans Condensed"', '900 20px "Reddit Sans Condensed"', '20px "Arial text"', '20px "Arial big"', '20px "Roboto text"', '20px "Roboto big"'].map((f) => document.fonts.load(f)))
  const pen = document.createElement('canvas').getContext('2d'), pc = (v) => `${+(v * 100).toFixed(2)}%`, res = []
  const wide = (font, list) => list.reduce((n, [t, w, k]) => { pen.font = font(w); return n + k * pen.measureText(t).width }, 0)
  pen.font = '400 1000px "Reddit Sans Condensed"'; const m = pen.measureText('H'), up = m.fontBoundingBoxAscent / 1000, down = m.fontBoundingBoxDescent / 1000
  for (const cut of ['text', 'big']) for (const d of ['Arial', 'Roboto']) { const k = wide((w) => `${w} 100px "Reddit Sans Condensed"`, words[cut]) / wide(() => `100px "${d} ${cut}"`, words[cut]); res.push({ device: d, cut, 'size-adjust': pc(k), 'ascent-override': pc(up / k), 'descent-override': pc(down / k), 'line-gap-override': '0%' }) }
  return res
})
await tab.addStyleTag({ content: out.map((s) => face(`Spare ${s.device}`, FILES[s.device][s.cut], s.cut === 'text' ? '100 600' : '601 900', ['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';'))).join('') })
let bad = 0
for (const w of [320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440, 820, 1440]) {
  await tab.setViewportSize({ width: w, height: w > 1000 ? 900 : 844 })
  const got = await tab.evaluate(async () => { const all = {}; for (const f of ['Reddit Sans Condensed', 'Spare Arial', 'Spare Roboto']) { document.body.style.fontFamily = `"${f}"`; await document.fonts.load(`400 20px "${f}"`); await document.fonts.load(`900 20px "${f}"`); all[f] = ['h1', '.say .lead', '#ask', '#then', '.facts', '.scene', '#jobs'].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [s, Math.round(r.top + scrollY), Math.round(r.height)] }) } return all })
  for (const f of ['Spare Arial', 'Spare Roboto']) got[f].forEach(([s, t, h], i) => { const [, T, H] = got['Reddit Sans Condensed'][i]; if (Math.abs(t - T) > 2 || (s !== '#jobs' && Math.abs(h - H) > 2)) { bad++; console.log(`${w} ${f}: ${s} stands at ${t}, ${h} high, not ${T}, ${H}`) } })
}
await b.close(); writeFileSync(at('fallback.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out.map((s) => [s.device, s.cut, s['size-adjust']]))); console.log(bad ? '===FALLBACK_FAILED===' : '===FALLBACK_OK==='); process.exit(bad ? 1 : 0)
