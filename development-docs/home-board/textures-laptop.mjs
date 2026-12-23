// The metal of the laptop, drawn by code: `node textures-laptop.mjs` writes `alu.webp` (the case and the lid) and `deck.webp` (the top with the keys
// and the pad). Our own laptop: no foreign mark on it.
import { mkdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

let dir = dirname(fileURLToPath(import.meta.url))
while (!dir.endsWith('/app')) dir = dirname(dir)
const OUT = join(dirname(dir), 'public', 'home', 'board')
mkdirSync(OUT, { recursive: true })
const [W, H] = [1304, 1008]

const defs = `<linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f4"/><stop offset=".45" stop-color="#c6cad3"/><stop offset="1" stop-color="#959cab"/></linearGradient>
<radialGradient id="l" cx=".18" cy=".06" r="1.1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0a1020" stop-opacity=".22"/></radialGradient>
<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2e38"/><stop offset=".16" stop-color="#1a1c24"/><stop offset="1" stop-color="#101117"/></linearGradient>
<linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2e5eb"/><stop offset="1" stop-color="#b3b9c5"/></linearGradient>
<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values=".8 .8 .8 0 -.7  .8 .8 .8 0 -.7  .8 .8 .8 0 -.7  0 0 0 0 1"/></filter>`
const alu = `<rect width="${W}" height="${H}" fill="url(#a)"/><rect width="${W}" height="${H}" filter="url(#n)" opacity=".28" style="mix-blend-mode:soft-light"/><rect width="${W}" height="${H}" fill="url(#l)"/>`

// ── keys: five full rows under a low one, legends as on a real board
const X0 = 150; const X1 = W - 150; const GAP = 9; let y = 96; let keys = ''; let light = ''
const row = (h, list) => {
  const sum = list.reduce((s, k) => s + (k[1] ?? 1), 0); const unit = (X1 - X0 - GAP * (list.length - 1)) / sum; let x = X0
  for (const [t, w = 1] of list) {
    const kw = unit * w
    keys += `<rect x="${x.toFixed(1)}" y="${y + 1.6}" width="${kw.toFixed(1)}" height="${h}" rx="7" fill="#000" opacity=".5"/><rect x="${x.toFixed(1)}" y="${y}" width="${kw.toFixed(1)}" height="${h}" rx="7" fill="url(#k)" stroke="#3b3f4b" stroke-width=".8"/>`
    if (t) keys += `<text x="${(x + kw / 2).toFixed(1)}" y="${y + h / 2 + 7}" font-size="${t.length > 1 ? 13 : 20}" fill="#e6e9f0" text-anchor="middle" font-family="Liberation Sans, DejaVu Sans">${t}</text>`
    x += kw + GAP
  }
  y += h + GAP
}
const s = (str) => [...str].map((c) => [c])
row(34, [['esc', 1.2], ...Array.from({ length: 12 }, (_, i) => [`F${i + 1}`]), ['', 1]])
row(62, [...s('1234567890'), ['-'], ['='], ['', 1.5]])
row(62, [['', 1.5], ...s('QWERTYUIOP'), ['['], [']']])
row(62, [['', 1.8], ...s('ASDFGHJKL'), [';'], ['', 1.75]])
row(62, [['', 2.35], ...s('ZXCVBNM'), [','], ['.'], ['', 2.35]])
row(62, [['fn'], [''], [''], ['', 1.25], ['', 5.4], ['', 1.25], [''], [''], ['']])
const bottom = y
light = `<rect x="${X0 - 14}" y="82" width="${X1 - X0 + 28}" height="${bottom - 82}" rx="16" fill="#0b0c11"/>`
let grille = ''
for (let i = 0; i < 9; i++) for (let j = 0; j < 44; j++) for (const x of [40 + i * 9, W - 112 + i * 9]) grille += `<circle cx="${x}" cy="${110 + j * 9}" r="1.7" fill="#4a5060" opacity=".75"/>`
const pad = `<rect x="${W / 2 - 262}" y="${bottom + 26}" width="524" height="${H - bottom - 56}" rx="16" fill="url(#p)" stroke="#8d95a5" stroke-width="1.6"/><rect x="${W / 2 - 260}" y="${bottom + 28}" width="520" height="${H - bottom - 60}" rx="15" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/>`
const notch = `<rect x="${W / 2 - 90}" y="${H - 9}" width="180" height="14" rx="7" fill="#7b8394"/>`

const svg = (inner) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * 1.5}" height="${H * 1.5}" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${inner}</svg>`)
for (const [name, inner] of [['alu', alu], ['deck', alu + grille + light + keys + pad + notch]]) {
  const f = join(OUT, `${name}.webp`); await sharp(svg(inner)).webp({ quality: 80, effort: 5 }).toFile(f); console.log(name, `${Math.round(statSync(f).size / 1024)} KB`)
}
