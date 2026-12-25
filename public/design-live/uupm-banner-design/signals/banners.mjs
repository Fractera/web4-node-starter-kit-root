// node public/uupm-banner-design/signals/banners.mjs [--check] — draws the banners of banners.json at their exact sizes: an HTML file with
// real text, a PNG from the same numbers with the letters as outlines, and a drawing of the safe zone. Then it proves, from the font's
// own letters, that every word and the call lie inside the middle 80 %, over no flag, and that each colour pair is 4.5 : 1 or more.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { INK, box, clips, drawn } from './flags.mjs'
import { openFont } from './font.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'banners')
export const FOG = '#CFD8DC'
const G = { ...INK, fog: FOG }
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] }
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }
const font = openFont(join(HERE, 'barlow-condensed-800.woff'))
const esc = (s) => s.replace(/&/g, '&amp;')
const CALL = 'Get Fractera free'

export async function banner(b) {
  const [W, H] = b.size, no = [], inset = (1 - .8) / 2
  const safe = { x: W * inset, y: H * inset, w: W * .8, h: H * .8 }
  const onC = b.ground === 'C'
  let art = onC ? ['blue', 'white', 'red', 'white', 'blue'].map((c, i) => `<path fill="${INK[c]}" d="M0 ${(H / 5) * i}h${W}v${H / 5}H0z"/>`).join('') : `<path fill="${G[b.ground]}" d="M0 0h${W}v${H}H0z"/>`
  const boxes = []
  for (const [l, k, x, w] of b.flags) {
    const [x1, y1, x2, y2] = b.lines[k], slope = (y2 - y1) / (x2 - x1), y = y1 + slope * x, z = w / box(l)[0], h = box(l)[1] * z
    art += `<g transform="matrix(${z} ${(z * slope).toFixed(5)} 0 ${z} ${x} ${y.toFixed(1)})"><title>Flag ${l}${l === 'C' ? ': yes, affirmative' : ', the letter ' + l + ' in YES'}</title>${drawn(l)}</g>`
    boxes.push({ l, x, y: y + slope * w, w, h: h - slope * w })
  }
  for (const [x1, y1, x2, y2] of b.lines) art += `<path stroke="${INK.black}" stroke-width="${Math.round(Math.max(W, H) / 270)}" d="M${x1} ${y1}L${x2} ${y2}"/>`

  const [cx, cy, cw, ch, cs] = b.call, probe = font.text(CALL, 0, 0, cs)
  const label = [CALL, cx + (cw - probe.w) / 2 - probe.x, cy + ch / 2 + font.text('G', 0, 0, cs).h / 2 - cs * .01, cs]
  const words = [...b.words.map((w) => ({ w, on: onC ? 'white' : b.ground })), { w: ['Fractera', b.name[0], b.name[1], b.name[2]], on: onC ? 'red' : b.ground }]
  const found = words.map(({ w, on }) => ({ t: w[0], ...font.text(...w), size: w[3], on }))
  const lab = font.text(...label)
  const text = (outline) => words.map(({ w }, i) => (outline ? `<path fill="${INK.black}" d="${found[i].d}"/>` : `<text x="${w[1]}" y="${w[2]}" font-size="${w[3]}">${esc(w[0])}</text>`)).join('')
  const button = (outline) => `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${INK.black}"/>` + (outline ? `<path fill="#fff" d="${lab.d}"/>` : `<text x="${label[1].toFixed(1)}" y="${label[2].toFixed(1)}" font-size="${cs}" fill="#fff">${CALL}</text>`)
  const svg = (outline) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${clips()}</defs>${art}${text(outline)}${outline ? button(true) : `<a href="https://fractera.ai">${button(false)}</a>`}</svg>`

  // The proof
  const inside = (o, name) => { const m = Math.min(o.x - safe.x, o.y - safe.y, safe.x + safe.w - o.x - o.w, safe.y + safe.h - o.y - o.h); if (m < 0) no.push(`${b.file}: «${name}» leaves the safe zone by ${(-m).toFixed(1)} px`); return m }
  const rows = [...found.map((f) => ({ name: f.t, o: f, on: f.on })), { name: `the call «${CALL}»`, o: { x: cx, y: cy, w: cw, h: ch }, on: 'black' }].map((q) => ({ ...q, air: inside(q.o, q.name) }))
  for (const q of rows) for (const f of boxes) if (q.o.x < f.x + f.w && f.x < q.o.x + q.o.w && q.o.y < f.y + f.h && f.y < q.o.y + q.o.h) no.push(`${b.file}: «${q.name}» lies over flag ${f.l}`)
  for (const f of found) if (f.x < cx + cw && cx < f.x + f.w && f.y < cy + ch && cy < f.y + f.h) no.push(`${b.file}: «${f.t}» runs into the call`)
  if (lab.x < cx + 12 || lab.x + lab.w > cx + cw - 12) no.push(`${b.file}: the call is too narrow for its words`)
  if (ch < 44) no.push(`${b.file}: the call is under 44 px`)
  if (onC) for (const f of found) { const band = Math.floor(f.y / (H / 5)); if (Math.floor((f.y + f.h) / (H / 5)) !== band || ['blue', 'white', 'red', 'white', 'blue'][band] !== f.on) no.push(`${b.file}: «${f.t}» crosses a band`) }
  for (const f of found) if (ratio(INK.black, G[f.on]) < 4.5) no.push(`${b.file}: black on ${f.on}`)
  const area = rows.slice(0, -1).reduce((n, q) => n + q.o.w * q.o.h, lab.w * lab.h) / (W * H)

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${W}">
<meta name="robots" content="noindex, nofollow">
<title>${b.words.map((w) => w[0]).join(' ')} ${W} × ${H}</title>
<style>
@font-face{font-family:"Barlow Condensed";font-weight:800;font-display:swap;src:url(../../assets/fonts/barlow-condensed-latin-800-normal.woff2) format("woff2")}
body{margin:0}svg{display:block}text{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-kerning:none}
</style>
</head>
<body>
${svg(false)}
</body>
</html>
`
  const zone = `<svg xmlns="http://www.w3.org/2000/svg" width="${W / 2}" height="${H / 2}" viewBox="0 0 ${W} ${H}"><path fill="#fff" d="M0 0h${W}v${H}H0z"/>` +
    boxes.map((f) => `<path fill="#CFD8DC" d="M${f.x.toFixed(0)} ${f.y.toFixed(0)}h${f.w}v${f.h.toFixed(0)}h${-f.w}z"/>`).join('') +
    `<path fill="none" stroke="${INK.blue}" stroke-width="6" stroke-dasharray="24 14" d="M${safe.x} ${safe.y}h${safe.w}v${safe.h}h${-safe.w}z"/>` +
    rows.map((q) => `<path fill="${q.on === 'black' ? INK.red : INK.black}" d="M${q.o.x.toFixed(1)} ${q.o.y.toFixed(1)}h${q.o.w.toFixed(1)}v${q.o.h.toFixed(1)}h${(-q.o.w).toFixed(1)}z"/>`).join('') + '</svg>\n'
  return { ...b, W, H, safe, rows, area, no, html, zone, svg: svg(true) }
}

export async function banners({ check = false } = {}) {
  const spec = JSON.parse(readFileSync(join(HERE, 'banners.json'), 'utf8')), no = [], out = { finished: [], directions: [] }
  for (const kind of ['finished', 'directions']) for (const b of spec[kind]) {
    const d = await banner(b)
    no.push(...d.no)
    const files = { [`${b.file}.html`]: d.html, [`${b.file}-safe.svg`]: d.zone }
    for (const [f, body] of Object.entries(files)) {
      if (check) { if (!existsSync(join(OUT, f)) || readFileSync(join(OUT, f), 'utf8') !== body) no.push(`banners/${f} is stale`) } else writeFileSync(join(OUT, f), body)
    }
    const png = join(OUT, `${b.file}.png`)
    if (!check) writeFileSync(png, await sharp(Buffer.from(d.svg)).png({ palette: true, colours: 64 }).toBuffer())
    const meta = existsSync(png) ? await sharp(png).metadata() : {}
    if (meta.width !== d.W || meta.height !== d.H) no.push(`banners/${b.file}.png is not ${d.W} × ${d.H}`)
    out[kind].push(d)
  }
  return { ...out, no }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { finished, directions, no } = await banners({ check: process.argv.includes('--check') })
  for (const d of [...finished, ...directions]) console.log(d.file, 'least air to the safe zone', Math.min(...d.rows.map((q) => q.air)).toFixed(1), 'px, words', (d.area * 100).toFixed(1) + ' %')
  console.log(no.length ? no.join('\n') + '\n===BANNERS_FAILED===' : '===BANNERS_OK===')
  process.exit(no.length ? 1 : 0)
}
