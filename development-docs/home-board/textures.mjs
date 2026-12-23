// The materials of the motherboard, drawn by code and lit by one lamp: `node textures.mjs` writes `public/home/board/*.webp`. No picture generator,
// no foreign photo. Places come from `geometry.ts`, so a track on the picture always ends at the leg of its chip. Run it again after a change of geometry.
import { mkdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { CHIP, CHIPS, H, LEGS, NEIGHBOURS, PLATE, W, between, track } from './geometry.ts'

let dir = dirname(fileURLToPath(import.meta.url))
while (!dir.endsWith('/app')) dir = dirname(dir)
const OUT = join(dirname(dir), 'public', 'home', 'board')
mkdirSync(OUT, { recursive: true })

let seed = 20261222
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0), seed / 2 ** 32)
const pick = (a) => a[Math.floor(rnd() * a.length)]
const r1 = (n) => Math.round(n * 10) / 10

// ── what is taken: chips, the centre, their tracks — free tracks and small parts keep away from it
const G = 8
const cols = Math.ceil(W / G); const rows = Math.ceil(H / G)
const busy = new Uint8Array(cols * rows)
const take = (x, y, w, h, m = 6) => { for (let j = Math.max(0, Math.floor((y - m) / G)); j <= Math.min(rows - 1, Math.floor((y + h + m) / G)); j++) for (let i = Math.max(0, Math.floor((x - m) / G)); i <= Math.min(cols - 1, Math.floor((x + w + m) / G)); i++) busy[j * cols + i] = 1 }
const free = (i, j) => i > 1 && j > 1 && i < cols - 2 && j < rows - 2 && !busy[j * cols + i]
for (const c of CHIPS) take(c.x, c.y, CHIP, CHIP, 4)
take(PLATE.x, PLATE.y, PLATE.w, PLATE.h, 2)
for (const c of CHIPS) { // the corridor of its bundle
  const nums = track(c).match(/-?[\d.]+/g).map(Number); const d = track(c)
  const xs = []; const ys = []; let cur = [nums[0], nums[1]]; xs.push(cur[0]); ys.push(cur[1])
  for (const m of d.slice(1).matchAll(/([VHL])\s*(-?[\d.]+)(?:\s+(-?[\d.]+))?/g)) { cur = m[1] === 'V' ? [cur[0], +m[2]] : m[1] === 'H' ? [+m[2], cur[1]] : [+m[2], +m[3]]; xs.push(cur[0]); ys.push(cur[1]) }
  for (let i = 1; i < xs.length; i++) take(Math.min(xs[i], xs[i - 1]), Math.min(ys[i], ys[i - 1]), Math.abs(xs[i] - xs[i - 1]), Math.abs(ys[i] - ys[i - 1]), 18)
}

// ── free tracks: short bundles that turn by 45°, a via at each end
const DIR = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]
let loose = ''; let vias = ''
const via = (x, y, r = 3.1) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#gold)"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * 0.48)}" fill="#06281a"/>`
for (let n = 0; n < 2600; n++) {
  let i = Math.floor(rnd() * cols); let j = Math.floor(rnd() * rows)
  if (!free(i, j)) continue
  let d = Math.floor(rnd() * 8); const pts = [[i, j]]; const used = [[i, j]]
  for (let s = 0; s < 3; s++) {
    const len = 3 + Math.floor(rnd() * 11); let k = 0
    while (k < len && free(i + DIR[d][0], j + DIR[d][1]) && free(i + DIR[d][0], j) && free(i, j + DIR[d][1])) { i += DIR[d][0]; j += DIR[d][1]; used.push([i, j]); k++ }
    if (k) pts.push([i, j])
    d = (d + pick([1, 7])) % 8
  }
  if (used.length < 6) continue
  for (const [a, b] of used) busy[b * cols + a] = 1
  const at = pts.map(([a, b]) => [a * G + G / 2, b * G + G / 2])
  loose += `<path d="M${at.map((p) => p.join(' ')).join('L')}"/>`
  vias += via(...at[0]) + via(...at.at(-1))
}

const bundles = CHIPS.flatMap((c) => [-2, -1, 0, 1, 2].map((k) => `<path d="${track(c, k)}"/>`)).join('') + NEIGHBOURS.flatMap(([a, b]) => [-2, -1, 0, 1, 2].map((m) => `<path d="${between(a, b, m)}"/>`)).join('')

// ── gold: the feet of every chip, the centre, the fingers on the edge
let pads = ''; let silk = ''
for (const c of CHIPS) {
  for (let i = 0; i < 16; i++) {
    const p = 22 + i * ((CHIP - 44) / 15) - 2.6
    pads += `<rect x="${r1(c.x + p)}" y="${c.y - 2}" width="5.2" height="${LEGS + 3}" rx="1"/><rect x="${r1(c.x + p)}" y="${c.y + CHIP - LEGS - 1}" width="5.2" height="${LEGS + 3}" rx="1"/>`
    pads += `<rect x="${c.x - 2}" y="${r1(c.y + p)}" width="${LEGS + 3}" height="5.2" rx="1"/><rect x="${c.x + CHIP - LEGS - 1}" y="${r1(c.y + p)}" width="${LEGS + 3}" height="5.2" rx="1"/>`
  }
  pads += `<rect x="${c.x + 52}" y="${c.y + 52}" width="${CHIP - 104}" height="${CHIP - 104}" rx="4"/>`
  silk += `<rect x="${c.x + 18}" y="${c.y + 18}" width="${CHIP - 36}" height="${CHIP - 36}" rx="3"/><circle cx="${c.x + 30}" cy="${c.y + 30}" r="3.4" fill="#eef6ee" stroke="none"/>`
}
for (let i = 0; i < 25; i++) for (let j = 0; j < 17; j++) if (Math.abs(i - 12) > 3 || Math.abs(j - 8) > 3) pads += `<circle cx="${PLATE.x + 80 + i * 20}" cy="${PLATE.y + 36 + j * 20}" r="4.4"/>`
for (let i = 0; i < 26; i++) pads += `<rect x="${W - 20}" y="${330 + i * 10}" width="20" height="6.6" rx="1"/>`
silk += `<rect x="${PLATE.x + 6}" y="${PLATE.y + 6}" width="${PLATE.w - 12}" height="${PLATE.h - 12}" rx="10"/>`

const holes = [[20, 20], [W - 20, 20], [20, H - 20], [W - 20, H - 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="url(#gold)"/><circle cx="${x}" cy="${y}" r="7.4" fill="#050716"/>`).join('')
const screws = [[1, 1], [0, 1], [1, 0], [0, 0]].map(([a, b]) => { const x = PLATE.x + (a ? 28 : PLATE.w - 28); const y = PLATE.y + (b ? 28 : PLATE.h - 28); return `<circle cx="${x}" cy="${y}" r="13" fill="url(#gold)"/><circle cx="${x}" cy="${y}" r="7" fill="#050716"/>` }).join('')

// ── small parts with their own shadows: ceramic capacitors, resistors, coils, a crystal, tin cans
const shade = (w, h, r = 2) => `<rect x="${-w / 2 + 2.6}" y="${-h / 2 + 3}" width="${w}" height="${h}" rx="${r}" fill="#021a10" opacity=".55" filter="url(#soft)"/>`
const part = {
  cap: () => `${shade(15, 8)}<rect x="-7.5" y="-4" width="15" height="8" rx="1.4" fill="url(#ceramic)"/><rect x="-7.5" y="-4" width="3.6" height="8" rx="1.2" fill="url(#tin)"/><rect x="3.9" y="-4" width="3.6" height="8" rx="1.2" fill="url(#tin)"/>`,
  res: () => `${shade(15, 8)}<rect x="-7.5" y="-4" width="15" height="8" rx="1.2" fill="#14161c"/><rect x="-7.5" y="-4" width="3.2" height="8" rx="1" fill="url(#tin)"/><rect x="4.3" y="-4" width="3.2" height="8" rx="1" fill="url(#tin)"/><text x="0" y="1.9" font-size="4.6" fill="#dfe4ea" text-anchor="middle" font-family="DejaVu Sans Mono">${pick(['103', '472', '100', '221', '0R0'])}</text>`,
  coil: () => `${shade(20, 20, 4)}<rect x="-10" y="-10" width="20" height="20" rx="3" fill="url(#coil)"/><circle r="6.4" fill="#2b2f38"/><text x="0" y="2.4" font-size="6.4" fill="#aab0bb" text-anchor="middle" font-family="DejaVu Sans Mono">4R7</text>`,
  can: () => `<circle cx="3.4" cy="4" r="12" fill="#021a10" opacity=".6" filter="url(#soft)"/><circle r="12" fill="#1b1d25"/><circle r="10.6" fill="url(#can)"/><path d="M-10.2 -2.6A10.6 10.6 0 0 1 -2.6 -10.2L-2.6 10.2A10.6 10.6 0 0 1 -10.2 2.6Z" fill="#23262f" opacity=".9"/>`,
  xtal: () => `${shade(26, 11, 5)}<rect x="-13" y="-5.5" width="26" height="11" rx="5.5" fill="url(#tin)"/><rect x="-10.6" y="-3.4" width="21.2" height="6.8" rx="3.4" fill="#fff" opacity=".22"/>`,
}
let parts = ''; let taken = []
const put = (kind, x, y, a = 0) => { taken.push([x, y]); parts += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a})">${part[kind]()}</g>` }
for (let n = 0; n < 5200 && taken.length < 118; n++) {
  const x = 26 + rnd() * (W - 52); const y = 26 + rnd() * (H - 52); const kind = n < 160 ? pick(['can', 'coil', 'xtal']) : pick(['cap', 'cap', 'res', 'cap'])
  const m = kind === 'cap' || kind === 'res' ? 9 : 15
  if (CHIPS.some((c) => x > c.x - m - 4 && x < c.x + CHIP + m + 4 && y > c.y - m - 4 && y < c.y + CHIP + m + 4)) continue
  if (x > PLATE.x - m - 4 && x < PLATE.x + PLATE.w + m + 4 && y > PLATE.y - m - 4 && y < PLATE.y + PLATE.h + m + 4) continue
  if (taken.some(([a, b]) => Math.hypot(a - x, b - y) < m * 1.9)) continue
  put(kind, x, y, pick([0, 90]))
  if (m === 9 && rnd() > 0.45) for (let k = 1; k < 4; k++) { const yy = y + k * 13; if (yy < H - 24 && !CHIPS.some((c) => x > c.x - 14 && x < c.x + CHIP + 14 && yy > c.y - 14 && yy < c.y + CHIP + 14) && !(x > PLATE.x - 14 && x < PLATE.x + PLATE.w + 14 && yy > PLATE.y - 14 && yy < PLATE.y + PLATE.h + 14)) put(kind, x, yy, 0) }
}
const marks = CHIPS.map((c, i) => `<text x="${c.x + CHIP + 6}" y="${c.y + 12}">U${i + 1}</text>`).join('') + `<text x="${PLATE.x + 14}" y="${PLATE.y - 5}">CORE</text><text x="54" y="${H - 14}" font-size="15" letter-spacing="3">FRACTERA NODE</text>`

const defs = `
<linearGradient id="mask" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17925a"/><stop offset=".45" stop-color="#0d6f43"/><stop offset="1" stop-color="#08502f"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset=".4" stop-color="#e8bd6a"/><stop offset="1" stop-color="#9a6a24"/></linearGradient>
<linearGradient id="tin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcff"/><stop offset=".5" stop-color="#b9bfca"/><stop offset="1" stop-color="#70778a"/></linearGradient>
<linearGradient id="ceramic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7b48a"/><stop offset="1" stop-color="#8d6640"/></linearGradient>
<linearGradient id="coil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b7180"/><stop offset="1" stop-color="#2a2d36"/></linearGradient>
<radialGradient id="can" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#bcc2cd"/><stop offset="1" stop-color="#7a8192"/></radialGradient>
<radialGradient id="lamp" cx=".2" cy=".08" r="1.05"><stop offset="0" stop-color="#eafff2" stop-opacity=".4"/><stop offset=".45" stop-color="#d6ffe6" stop-opacity=".08"/><stop offset="1" stop-color="#001408" stop-opacity=".36"/></radialGradient>
<filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="weave" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".34 .34" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 .1  0 0 0 0 .04  0 0 0 1.5 -.62"/></filter>
<filter id="relief" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation=".7" result="b"/><feSpecularLighting in="b" surfaceScale="2.4" specularConstant="1" specularExponent="18" lighting-color="#d9ffe9" result="s"><feDistantLight azimuth="235" elevation="34"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="l"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="l"/></feMerge></filter>
<filter id="lit" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation=".6" result="b"/><feSpecularLighting in="b" surfaceScale="2" specularConstant=".8" specularExponent="14" lighting-color="#fff6dd" result="s"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="l"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="l"/></feMerge></filter>`

const board = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>
<rect width="${W}" height="${H}" fill="url(#mask)"/><rect width="${W}" height="${H}" filter="url(#weave)" opacity=".55"/>
<g fill="none" stroke="#2fa86a" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" filter="url(#relief)"><g opacity=".8">${loose}</g></g>
<g fill="none" stroke="#46c483" stroke-width="3" stroke-linejoin="round" filter="url(#relief)">${bundles}</g>
<g>${vias}</g><g fill="url(#gold)" filter="url(#lit)">${pads}</g>${holes}${screws}
<g fill="none" stroke="#eef6ee" stroke-width="1.7" opacity=".82">${silk}</g><g fill="#eef6ee" opacity=".86" font-family="DejaVu Sans Mono" font-size="10.5">${marks}</g>
${parts}<rect width="${W}" height="${H}" fill="url(#lamp)"/></svg>`

/** Brushed metal: long threads of noise laid over a gradient by soft light. */
const metal = (w, h, a, b, c, { fx = 0.0035, fy = 0.62, k = 0.5, sheen = 0.5 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>
<linearGradient id="s" x1="0" y1="0" x2="1" y2=".62"><stop offset=".08" stop-color="#fff" stop-opacity="0"/><stop offset=".27" stop-color="#fff" stop-opacity="${sheen}"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".74" stop-color="#fff" stop-opacity="${sheen * 0.45}"/><stop offset=".9" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${fx} ${fy}" numOctaves="4" seed="9"/><feColorMatrix values=".9 .9 .9 0 -.85  .9 .9 .9 0 -.85  .9 .9 .9 0 -.85  0 0 0 0 1"/></filter></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" filter="url(#n)" opacity="${k}" style="mix-blend-mode:soft-light"/><rect width="${w}" height="${h}" fill="url(#s)"/></svg>`

const save = async (name, svg, q = 82) => { const f = join(OUT, `${name}.webp`); await sharp(Buffer.from(svg), { limitInputPixels: false }).webp({ quality: q, effort: 5 }).toFile(f); console.log(name, `${Math.round(statSync(f).size / 1024)} KB`) }
await Promise.all([
  save('board', board, 80),
  save('metal-dark', metal(1280, 784, '#626877', '#3d414d', '#23262f', { sheen: 0.2, k: 0.62 })),
  save('metal-blue', metal(1280, 784, '#b5d8ef', '#6ea6cb', '#386f98', { sheen: 0.34, k: 0.6 })),
  save('nickel', metal(640, 640, '#f4f5f8', '#c3c8d1', '#8b92a1', { sheen: 0.5, k: 0.46 })),
  save('graphite', metal(384, 384, '#3b3e4a', '#262933', '#15171e', { fx: 0.8, fy: 0.8, sheen: 0.1, k: 0.5 })),
])
