// node fallback.mjs <folder of playwright-core> <browser> <folder of our fonts> <roboto-700.woff2> <noto-serif-400.woff2>: writes fallback.json. Until our two
// files arrive the words stand in a font of the device. The skill matches two fonts by size x x-height share; that sum is shown for each. The width of our own
// words decides, because a line that breaks elsewhere moves the page; the script fails if one does, at every known width of a phone.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const [, , pw, exe, fonts, rob, noto] = process.argv, { chromium } = createRequire(import.meta.url)(pw), at = (p) => new URL(p, import.meta.url)
const b64 = (p) => `url(data:font/woff2;base64,${readFileSync(p).toString('base64')})`
const OURS = { head: ['Chivo', b64(`${fonts}/chivo-latin-wght-normal.woff2`)], text: ['STIX Two Text', b64(`${fonts}/stix-two-text-latin-wght-normal.woff2`)] }
const SPARE = [['Head Spare', 'head', 'Arial Bold', 'local("Liberation Sans Bold")'], ['Head Spare Roboto', 'head', 'Roboto Bold', b64(rob)], ['Text Spare', 'text', 'Times New Roman', 'local("Liberation Serif")'], ['Text Spare Noto', 'text', 'Noto Serif', b64(noto)]]
const b = await chromium.launch({ executablePath: exe }), tab = await b.newPage({ viewport: { width: 390, height: 844 } })
const html = readFileSync(at('../index.html'), 'utf8').replace(/@font-face\{[^}]*\}/g, '').replace(/<link[^>]*>|<img[^>]*>|<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->/g, '')
const face = (name, src, more = '') => `@font-face{font-family:"${name}";src:${src};font-weight:100 900;${more}}`
await tab.setContent(html)
await tab.addStyleTag({ content: Object.values(OURS).map(([n, s]) => face(n, s)).join('') + SPARE.map(([n, , , s]) => face(`raw ${n}`, s)).join('') })
const out = await tab.evaluate(async ([ours, spare]) => {
  const words = { head: [], text: [] }, walk = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) { const e = walk.currentNode.parentElement, t = walk.currentNode.data.trim(); if (t && !e.closest('script,style,.raw')) { const c = getComputedStyle(e), job = /^"?Chivo/.test(c.fontFamily) ? 'head' : 'text'; words[job].push([t, +c.fontWeight, e.closest('.hero') ? 8 : 1]) } }
  for (const n of [...ours, ...spare.map((s) => `raw ${s[0]}`)]) for (const w of [400, 900]) await document.fonts.load(`${w} 20px "${n}"`)
  const pen = document.createElement('canvas').getContext('2d'), pc = (v) => `${+(v * 100).toFixed(2)}%`, xh = (f) => { const v = pen.canvas; v.width = v.height = 1100; pen.fillStyle = '#fff'; pen.fillRect(0, 0, 1100, 1100); pen.fillStyle = '#000'; pen.font = f; pen.fillText('x', 100, 900); const d = pen.getImageData(0, 0, 1100, 1100).data; let up = 0; for (let i = 0; i < d.length && !up; i += 4) if (d[i] < 128) up = Math.floor(i / 4400); return (900 - up) / 1000 }
  const wide = (font, list) => list.reduce((n, [t, w, k]) => { pen.font = font(w); return n + k * pen.measureText(t).width }, 0)
  return spare.map(([name, job, device]) => {
    const own = job === 'head' ? ours[0] : ours[1], W = job === 'head' ? 900 : 400
    pen.font = `${W} 1000px "${own}"`
    const m = pen.measureText('H'), up = m.fontBoundingBoxAscent / 1000, down = m.fontBoundingBoxDescent / 1000
    const k = wide((w) => `${w} 100px "${own}"`, words[job]) / wide(() => `100px "raw ${name}"`, words[job]), a = xh(`${W} 1000px "${own}"`), z = xh(`1000px "raw ${name}"`), size = job === 'head' ? 52 : 20
    return { name, device, stands: own, 'size-adjust': pc(k), 'ascent-override': pc(up / k), 'descent-override': pc(down / k), 'line-gap-override': '0%', sum: `ours ${size} x ${a.toFixed(3)} = ${(size * a).toFixed(2)} px; theirs ${size} x ${z.toFixed(3)} = ${(size * z).toFixed(2)} px, resized x ${k.toFixed(3)} = ${(size * z * k).toFixed(2)} px; by x-height alone it would be ${pc(a / z)}` }
  })
}, [Object.values(OURS).map((o) => o[0]), SPARE])
await tab.addStyleTag({ content: out.map((s, i) => face(s.name, SPARE[i][3], ['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';'))).join('') })
const SETS = { ours: ['Chivo', 'STIX Two Text'], 'Arial, Times New Roman': ['Head Spare', 'Text Spare'], 'Roboto, Noto Serif': ['Head Spare Roboto', 'Text Spare Noto'] }
let bad = 0
for (const w of [320, 344, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440, 820, 1440]) {
  await tab.setViewportSize({ width: w, height: w > 1000 ? 900 : 844 })
  const got = await tab.evaluate(async (sets) => { const all = {}, root = document.documentElement.style; for (const [k, [h, t]] of Object.entries(sets)) { root.setProperty('--head', `"${h}"`); root.setProperty('--text', `"${t}"`); for (const f of [h, t]) await document.fonts.load(`400 20px "${f}"`); all[k] = ['h1', '#ask', '#then', '.say .lead', '.facts', '#jobs'].map((s) => { const e = document.querySelector(s); return [s, Math.round(e.getBoundingClientRect().top + scrollY), e.offsetHeight] }) } return all }, SETS)
  for (const k of Object.keys(SETS).slice(1)) got[k].forEach(([s, t, h], i) => { const [, T, H] = got.ours[i]; if (Math.abs(t - T) > 2 || (s !== '#jobs' && Math.abs(h - H) > 2)) { bad++; console.log(`${w} ${k}: ${s} stands at ${t}, ${h} high, not ${T}, ${H}`) } })
}
await b.close()
writeFileSync(at('fallback.json'), JSON.stringify(out, null, 1))
console.log(out.map((s) => `${s.name} ${s['size-adjust']} ${s.sum}`).join('\n'))
console.log(bad ? '===FALLBACK_FAILED===' : '===FALLBACK_OK===')
process.exit(bad ? 1 : 0)
