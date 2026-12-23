// The other laptops of the film: our own laptop as one picture, seen by the same camera, with different work on the screen. `node textures-field.mjs`
// writes `lap-<work>.webp`; the metal and the keys are `deck.webp` of `textures-laptop.mjs`. Places come from `geometry.ts`.
import { statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { H, HERO, W, project } from './geometry.ts'

let dir = dirname(fileURLToPath(import.meta.url))
while (!dir.endsWith('/app')) dir = dirname(dir)
const OUT = join(dirname(dir), 'public', 'home', 'board')
const LAP = { mx: 52, my: 44, base: -20, deck: 36, lid: 38, open: 106 }
const [TW, TH] = [W + 2 * LAP.mx, H + 2 * LAP.my]
/** The box of a picture at k = 0.3; the middle of the board stands in it at (330, 420): `world.tsx` puts the picture by these numbers. */
const BOX = { w: 660, h: 660, x: 330, y: 420 }
const v = { ...HERO, cx: 0, cy: 0, ox: 0, oy: 0, k: 0.3, p: 60000 }
const rad = (LAP.open * Math.PI) / 180
const lid = (x, d, out = 0) => [x, -LAP.my + d * Math.cos(rad) - out * Math.sin(rad), LAP.lid + d * Math.sin(rad) + out * Math.cos(rad)]
const [x0, x1, y0, y1] = [-LAP.mx, W + LAP.mx, -LAP.my, H + LAP.my]
const pt = (p) => project(v, ...p)
const poly = (pts, fill, extra = '') => `<path d="M${pts.map((p) => pt(p).map((n) => n.toFixed(1)).join(' ')).join('L')}Z" fill="${fill}" ${extra}/>`
const face = (o, a, b, inner) => { const [O, A, B] = [pt(o), pt(a), pt(b)]; return `<g transform="matrix(${[(A[0] - O[0]) / TW, (A[1] - O[1]) / TW, (B[0] - O[0]) / TH, (B[1] - O[1]) / TH, O[0], O[1]].map((n) => n.toFixed(5)).join(' ')})">${inner}</g>` }
const deckPng = `data:image/png;base64,${(await sharp(join(OUT, 'deck.webp')).resize(TW).png().toBuffer()).toString('base64')}`

const bar = `<rect width="${TW}" height="58" fill="#050716" opacity=".42"/>`
const WORK = {
  chat: ['#2a6bff', '#5b2a86', `<g><rect x="70" y="130" width="560" height="150" rx="40" fill="#f4f1ff"/><rect x="250" y="320" width="560" height="150" rx="40" fill="#dff6c8"/><rect x="70" y="510" width="700" height="190" rx="40" fill="#f4f1ff"/><rect x="430" y="740" width="380" height="120" rx="40" fill="#dff6c8"/><rect x="880" y="130" width="350" height="730" rx="40" fill="#0d1140" opacity=".7"/></g>`],
  table: ['#0f7f6b', '#143b6b', `<rect x="70" y="120" width="1164" height="780" rx="36" fill="#f7f9ff"/>${Array.from({ length: 8 }, (_, i) => `<rect x="110" y="${168 + i * 88}" width="240" height="40" rx="12" fill="${i ? '#b9c4dd' : '#33415f'}"/><rect x="400" y="${168 + i * 88}" width="430" height="40" rx="12" fill="${i ? '#d3dbec' : '#33415f'}"/><rect x="890" y="${168 + i * 88}" width="${i ? 130 + ((i * 53) % 170) : 200}" height="40" rx="12" fill="${i ? ['#58c99a', '#ffb45c', '#58c99a'][i % 3] : '#33415f'}"/>`).join('')}`],
  chart: ['#33207a', '#a83a6b', `<rect x="70" y="120" width="1164" height="780" rx="36" fill="#0d1034"/>${[300, 420, 360, 520, 460, 610, 560, 690].map((h, i) => `<rect x="${130 + i * 136}" y="${850 - h}" width="86" height="${h}" rx="16" fill="${i % 2 ? '#b58cff' : '#5cc8ff'}"/>`).join('')}<path d="M150 640L300 560L440 600L580 430L720 470L860 330L1000 370L1150 210" fill="none" stroke="#ffd9a4" stroke-width="20" stroke-linecap="round"/>`],
  shop: ['#ffab66', '#c94a6b', Array.from({ length: 6 }, (_, i) => `<g transform="translate(${80 + (i % 3) * 392} ${130 + Math.floor(i / 3) * 390})"><rect width="360" height="350" rx="34" fill="#fffaf0"/><circle cx="180" cy="150" r="104" fill="${['#3d78c9', '#7fb7e8', '#2f5da0', '#e08aa0', '#5aa88a', '#d8a24a'][i]}"/><circle cx="180" cy="150" r="70" fill="#fff" opacity=".35"/><rect x="60" y="282" width="150" height="30" rx="12" fill="#4b2a30" opacity=".7"/><rect x="236" y="276" width="70" height="42" rx="16" fill="#d1203a"/></g>`).join('')],
  video: ['#1d1660', '#5cc8ff', `<rect x="70" y="120" width="1164" height="520" rx="36" fill="#0a0c18"/><path d="M70 604L420 330L640 470L860 300L1234 560V604A36 36 0 0 1 1198 640H106A36 36 0 0 1 70 604Z" fill="#3c8f63"/><circle cx="1010" cy="240" r="60" fill="#ffd46b"/><circle cx="652" cy="380" r="86" fill="#fff" opacity=".92"/><path d="M626 330L710 380L626 430Z" fill="#d1203a"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${70 + i * 130}" y="690" width="120" height="96" rx="14" fill="${['#7a4bd0', '#5cc8ff', '#ff8fd0'][i % 3]}"/>`).join('')}<rect x="70" y="816" width="860" height="44" rx="22" fill="#58e6b0"/>`],
}
const defs = `<linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0f5"/><stop offset="1" stop-color="#7d8596"/></linearGradient><linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".34" stop-color="#fff" stop-opacity=".05"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="shadow"><stop offset="0" stop-color="#02030c" stop-opacity=".75"/><stop offset="1" stop-color="#02030c" stop-opacity="0"/></radialGradient>`

for (const [name, [a, b, inner]] of Object.entries(WORK)) {
  const paper = `<linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><clipPath id="c"><rect x="24" y="24" width="${TW - 48}" height="${TH - 72}" rx="20"/></clipPath>`
  const screen = `<rect width="${TW}" height="${TH}" rx="34" fill="#07080d"/><g clip-path="url(#c)"><rect width="${TW}" height="${TH}" fill="url(#w)"/>${bar}${inner}<rect width="${TW}" height="${TH}" fill="url(#gloss)"/></g>`
  const body = [
    `<ellipse cx="${pt([W / 2, H / 2, -40])[0].toFixed(1)}" cy="${(pt([W / 2, H / 2, -40])[1] + 26).toFixed(1)}" rx="280" ry="132" fill="url(#shadow)"/>`,
    poly([[x0, y0, LAP.deck], [x0, y1, LAP.deck], [x0, y1, LAP.base - 15], [x0, y0, LAP.base - 15]], '#c3c9d5'),
    poly([[x0, y1, LAP.deck], [x1, y1, LAP.deck], [x1, y1, LAP.base - 15], [x0, y1, LAP.base - 15]], 'url(#near)'),
    face([x0, y0, LAP.deck], [x1, y0, LAP.deck], [x0, y1, LAP.deck], `<image href="${deckPng}" width="${TW}" height="${TH}"/><rect width="${TW}" height="${TH * 0.5}" fill="${a}" opacity=".16"/>`),
    poly([lid(x0, 0, 14), lid(x0, TH, 14), lid(x0, TH, 0), lid(x0, 0, 0)], '#e9ecf2'),
    poly([lid(x0, TH, 14), lid(x1, TH, 14), lid(x1, TH, 0), lid(x0, TH, 0)], '#d9dde6'),
    face(lid(x0, TH), lid(x1, TH), lid(x0, 0), screen),
  ].join('')
  const f = join(OUT, `lap-${name}.webp`)
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${BOX.w}" height="${BOX.h}" viewBox="${-BOX.x} ${-BOX.y} ${BOX.w} ${BOX.h}"><defs>${defs}${paper}</defs>${body}</svg>`)).resize(400).webp({ quality: 78, effort: 5 }).toFile(f)
  console.log(name, `${Math.round(statSync(f).size / 1024)} KB`)
}
// the same shape in the colour of the night: laid over a far laptop it makes it paler without letting its neighbours through
const { data, info } = await sharp(join(OUT, 'lap-chat.webp')).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true })
await sharp({ create: { width: info.width, height: info.height, channels: 3, background: '#1b1660' } }).joinChannel(data, { raw: { width: info.width, height: info.height, channels: 1 } }).webp({ quality: 60 }).toFile(join(OUT, 'lap-night.webp'))
console.log('night', `${Math.round(statSync(join(OUT, 'lap-night.webp')).size / 1024)} KB`)
