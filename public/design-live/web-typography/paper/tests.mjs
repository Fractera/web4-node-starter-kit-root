// node tests.mjs <folder of playwright-core> <browser> <node_modules with the @fontsource families>: puts free families through the tests of the
// skill for its two jobs and writes tests.json. Everything is measured in the letters as the browser draws them and in the file itself; the yardstick is
// the serif and the sans every reader already has (Liberation Serif and Sans, which have the widths of Times New Roman and Arial).
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const [, , pw, exe, mods] = process.argv, { chromium } = createRequire(import.meta.url)(pw)
const TEXT = ['source-serif-4', 'newsreader', 'merriweather', 'lora', 'stix-two-text', 'roboto-serif'], HEAD = ['chivo', 'libre-franklin', 'overpass', 'epilogue', 'league-spartan', 'rethink-sans']
const dir = (f) => `${mods}/@fontsource-variable/${f}`, file = (f, s = 'normal') => { const n = readdirSync(`${dir(f)}/files`).find((q) => q.endsWith(`-latin-wght-${s}.woff2`)); return n && `${dir(f)}/files/${n}` }
// the tables of a woff2 by their number in its directory: 8 is cvt, 9 is fpgm, 12 is prep: the instructions for a coarse screen
const TAGS = 'cmap head hhea hmtx maxp name OS/2 post cvt fpgm glyf loca prep CFF VORG EBDT EBLC gasp hdmx kern LTSH PCLT VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC JSTF MATH CBDT CBLC COLR CPAL SVG sbix acnt avar bdat bloc bsln cvar fdsc feat fmtx fvar gvar'.split(' ')
function tables(path) { const b = readFileSync(path), n = b.readUInt16BE(12), all = []; let p = 48; const num = () => { let v = 0; for (;;) { const c = b[p++]; v = (v << 7) | (c & 127); if (!(c & 128)) return v } }; for (let i = 0; i < n; i++) { const f = b[p++], k = f & 63; let t = TAGS[k]; if (k === 63) { t = b.toString('latin1', p, p + 4); p += 4 } num(); if (['glyf', 'loca'].includes(t) ? f >> 6 !== 3 : f >> 6 !== 0) num(); all.push(t) } return all }
const face = (f, s = 'normal') => (file(f, s) ? `@font-face{font-family:"${f}";src:url(data:font/woff2;base64,${readFileSync(file(f, s)).toString('base64')});font-weight:100 900;font-style:${s}}` : '')
const b = await chromium.launch({ executablePath: exe }), tab = await b.newPage({ viewport: { width: 900, height: 900 } })
await tab.setContent(`<style>${[...TEXT, ...HEAD].map((f) => face(f)).join('')}</style><p id="p" style="position:absolute;white-space:nowrap;margin:0"></p>`)
const measure = (name, weight, size) => tab.evaluate(async ([name, weight, size]) => {
  const own = `"${name}"`, f = (w, s) => `${w} ${s}px ${own}`
  await document.fonts.load(f(weight, 100))
  const cv = document.createElement('canvas'), W = (cv.width = 900), H = (cv.height = 900), c = cv.getContext('2d', { willReadFrequently: true })
  const draw = (t, s = 500) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#000'; c.font = f(weight, s); c.fillText(t, 150, 650); const d = c.getImageData(0, 0, W, H).data, on = (x, y) => d[(y * W + x) * 4] < 128; let l = W, r = 0, t0 = H, b0 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) { l = Math.min(l, x); r = Math.max(r, x); t0 = Math.min(t0, y); b0 = Math.max(b0, y) } return { on, l, r, t: t0, b: b0 } }
  const runs = (g, x) => { const all = []; let from = null; for (let y = g.t; y <= g.b; y++) { if (g.on(x, y)) { if (from !== null) all.push(y - from); from = null } else if (from === null && all.ink) from = y; if (g.on(x, y)) all.ink = 1 } return all }
  const x = draw('x'), high = x.b - x.t
  const open = (t) => { const g = draw(t), at = Math.round(g.l + (g.r - g.l) * 0.86); return Math.max(0, ...runs(g, at)) / high }
  const o = draw('o'), mid = Math.round((o.l + o.r) / 2), my = Math.round((o.t + o.b) / 2); let top = 0, side = 0; for (let y = o.t; o.on(mid, y); y++) top++; for (let q = o.l; o.on(q, my); q++) side++
  // how far two signs are from being one: laid over each other by their middle and their foot, the share of ink that only one of them has
  const apart = (a, d) => { const g = draw(a), k = draw(d); let one = 0, any = 0; const gx = Math.round((g.l + g.r) / 2), kx = Math.round((k.l + k.r) / 2); for (let y = -520; y < 60; y++) for (let q = -260; q < 260; q++) { const u = g.on(gx + q, 650 + y), v = k.on(kx + q, 650 + y); if (u || v) { any++; if (u !== v) one++ } } return one / any }
  const kern = ['AV', 'To', 'Ty'].map((t) => { c.font = f(weight, 1000); c.fontKerning = 'normal'; const a = c.measureText(t).width; c.fontKerning = 'none'; const z = c.measureText(t).width; c.fontKerning = 'auto'; return Math.round(a - z) })
  const p = document.querySelector('#p'), wide = (t, css) => { p.style.cssText = `position:absolute;white-space:nowrap;margin:0;font:${weight} 100px ${own};${css}`; p.textContent = t; return p.getBoundingClientRect().width }
  const NEED = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,:;!?()“”‘’–—−×·€£éñüçøß', missing = [...NEED].filter((t) => Math.abs(wide(t, `font-family:${own},monospace`) - wide(t, 'font-family:monospace')) < 0.01 && Math.abs(wide(t, `font-family:${own},serif`) - wide(t, 'font-family:serif')) < 0.01)
  const tab1 = wide('1111', 'font-variant-numeric:tabular-nums'), tab8 = wide('8888', 'font-variant-numeric:tabular-nums'), weights = new Set([100, 200, 300, 400, 500, 600, 700, 800, 900].map((w) => wide('Hamburg', `font-weight:${w}`).toFixed(1)))
  const zero = (() => { const g = draw('0'), at = Math.round((g.l + g.r) / 2); return runs(g, at).length === 1 })()
  // the evenness of a block: how much the darkness of a piece as wide as three letters changes along the lines, at the size of use, on a screen of 2x
  const LONG = 'Life and work have become one flow. An idea hits on a walk. A deal moves over dinner. Groceries sit right next to your next launch. Fractera is built for that rhythm, so you can switch in a second and never lose the thread.'.split(' ')
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#000'; c.font = f(weight, size * 2); const lines = ['']; for (const w of LONG) { const t = `${lines.at(-1)} ${w}`.trim(); if (c.measureText(t).width > 860) lines.push(w); else lines[lines.length - 1] = t }
  const d = [], step = Math.round(size * 2 * 1.5); lines.slice(0, -1).forEach((t, i) => c.fillText(t, 10, (i + 1) * size * 2 * 1.6)); const px = c.getImageData(0, 0, W, H).data
  lines.slice(0, -1).forEach((t, i) => { const y1 = Math.round((i + 1) * size * 2 * 1.6), w = c.measureText(t).width; for (let q = 10; q + step < 10 + w; q += step) { let s = 0, n = 0; for (let y = y1 - Math.round((high / 500) * size * 2); y < y1; y++) for (let k = q; k < q + step; k++) { s += 255 - px[(y * W + k) * 4]; n++ } d.push(s / n) } })
  const mean = d.reduce((a, q) => a + q, 0) / d.length, even = Math.sqrt(d.reduce((a, q) => a + (q - mean) ** 2, 0) / d.length) / mean
  const r2 = (v) => Math.round(v * 1000) / 1000
  return { xHeight: r2(high / 500), openE: r2(open('e')), openC: r2(open('c')), thin: r2(top / side), Il: r2(apart('I', 'l')), I1: r2(apart('I', '1')), l1: r2(apart('l', '1')), O0: r2(apart('O', '0')), kern, missing: missing.join(''), tabular: Math.abs(tab1 - tab8) < 0.5, weights: weights.size, plainZero: zero, even: r2(even) }
}, [name, weight, size])
const kb = (f, s) => (file(f, s) ? +(statSync(file(f, s)).size / 1024).toFixed(1) : null), licence = (f) => (/SIL OPEN FONT LICENSE Version 1\.1/i.test(readFileSync(`${dir(f)}/LICENSE`, 'utf8')) ? 'OFL 1.1' : '?')
const same = { text: await measure('Liberation Serif', 400, 18), head: await measure('Liberation Sans', 700, 30) }
const judge = {
  // The bars are ours: the skill names what to look at and gives no number for most of it. Where the reader already has a font, the bar is that font.
  text: (m) => [[m.xHeight >= same.text.xHeight, `x-height ${m.xHeight}, under ${same.text.xHeight}`], [m.openE >= 0.33 && m.openC >= 0.33, `closed: e ${m.openE}, c ${m.openC}`], [m.thin >= 0.35, `thin strokes: ${m.thin}`], [Math.min(m.Il, m.I1, m.l1) >= 0.22, `Il1: ${Math.min(m.Il, m.I1, m.l1)}`], [m.O0 >= 0.3, `O0: ${m.O0}`], [+m.even.toFixed(2) <= +same.text.even.toFixed(2), `uneven: ${m.even}`], [m.kern.every(Boolean), 'no kerning in Ty'], [!m.missing, `no ${m.missing}`], [m.italic, 'no italic'], [m.weights >= 3, 'fewer than three weights'], [m.plainZero, 'a barred zero'], [m.hinted, 'not hinted'], [m.kb < 50, `${m.kb} KB, over 50`]],
  head: (m) => [[Math.min(m.Il, m.I1, m.l1) >= 0.22, `Il1: ${Math.min(m.Il, m.I1, m.l1)}, «AI» reads as «Al»`], [m.O0 >= 0.15, `O0: ${m.O0}`], [m.kern.every(Boolean), 'no kerning in AV, To, Ty at 900'], [!m.missing, `no ${m.missing}`], [m.weights >= 3, 'fewer than three weights'], [m.plainZero, 'a barred zero'], [m.hinted, 'not hinted'], [m.kb < 50, `${m.kb} KB, over 50`]],
}
const out = { same }
for (const [job, list, w, s] of [['text', TEXT, 400, 18], ['head', HEAD, 900, 30]]) { out[job] = {}; for (const f of list) { const m = { ...(await measure(f, w, s)), hinted: ['fpgm', 'prep'].every((t) => tables(file(f)).includes(t)), kb: kb(f), italic: kb(f, 'italic'), licence: licence(f), version: JSON.parse(readFileSync(`${dir(f)}/package.json`)).version }; m.failed = judge[job](m).filter(([ok]) => !ok).map(([, t]) => t); out[job][f] = m } }
await b.close(); writeFileSync(new URL('tests.json', import.meta.url), JSON.stringify(out, null, 1))
for (const j of ['text', 'head']) { console.log(j, JSON.stringify(same[j])); for (const [f, m] of Object.entries(out[j])) console.log(f, JSON.stringify(m)) }
