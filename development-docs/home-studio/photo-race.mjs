// photo-race.mjs — Roma's three squares (Telegram 1302–1304, 1280 × 1280, src/): the start, the water, the fortieth kilometre. They are the
// row of the top layer (more-1..3) and, with the finish (1295), the twelve frames of the tape: one race as an editor cuts it. Runs after
// photo.mjs (which makes photo, player and pose; its strip is replaced here). node photo-race.mjs
import { createRequire } from 'node:module'
import { statSync } from 'node:fs'
const sharp = createRequire(import.meta.url)('sharp')
const here = new URL('.', import.meta.url).pathname, out = here + '../../public/home/studio/', src = here + 'src/'
const START = src + 'start-roma-1302.jpg', WATER = src + 'water-roma-1303.jpg', KM40 = src + 'km40-roma-1304.jpg', FINISH = src + 'runner-roma-1295.jpg'
const kb = (f) => console.log(f, (statSync(out + f).size / 1024).toFixed(1), 'KB')
// the start ends half behind the layer's edge, so its runner stands in the left half of the crop
for (const [n, f, left, top, cw] of [[1, START, 420, 180, 760], [2, WATER, 230, 90, 800], [3, KM40, 300, 80, 760]]) {
  await sharp(f).extract({ left, top, width: cw, height: cw }).resize(240, 240).webp({ quality: 80, effort: 6 }).toFile(`${out}more-${n}.webp`); kb(`more-${n}.webp`)
}
// frame 9 is the finish that stands alone as the tape's first clip
const F = [[START, 640, 560, 1200], [START, 640, 500, 620], [START, 620, 1070, 460], [WATER, 430, 440, 640], [WATER, 330, 510, 330], [WATER, 640, 600, 900], [KM40, 560, 330, 560], [KM40, 600, 960, 700], [KM40, 680, 330, 440], [FINISH, 360, 330, 720], [FINISH, 392, 330, 230], [FINISH, 360, 560, 720]]
const w = 240, h = 150
const tiles = await Promise.all(F.map(async ([f, cx, cy, cw], i) => {
  const m = await sharp(f).metadata(), ch = Math.round(cw * h / w)
  const left = Math.max(0, Math.min(m.width - cw, Math.round(cx - cw / 2))), top = Math.max(0, Math.min(m.height - ch, Math.round(cy - ch / 2)))
  return { input: await sharp(f).extract({ left, top, width: cw, height: ch }).resize(w, h).toBuffer(), left: i * w, top: 0 }
}))
await sharp({ create: { width: w * F.length, height: h, channels: 3, background: '#000' } }).composite(tiles).webp({ quality: 76, effort: 6 }).toFile(out + 'strip.webp'); kb('strip.webp')
