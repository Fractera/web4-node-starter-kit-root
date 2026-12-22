// photo.mjs — every picture of the scene from Roma's photo (Telegram 1295, src/runner-roma-1295.jpg, 720 × 1280): the photo layer, the
// player's frame, the twelve frames of the tape, and studio's pose — the outline and the joints traced on the photo by hand. node photo.mjs
import { createRequire } from 'node:module'
import { copyFileSync, statSync, writeFileSync } from 'node:fs'
const sharp = createRequire(import.meta.url)('sharp')
const here = new URL('.', import.meta.url).pathname, out = here + '../../public/home/studio/', src = here + 'src/runner-roma-1295.jpg'
const X0 = 105, CW = 581, CH = 1280, K = 520 / CH
const kb = (f) => console.log(f, (statSync(out + f).size / 1024).toFixed(1), 'KB')
await sharp(src).extract({ left: X0, top: 0, width: CW, height: CH }).webp({ quality: 82, effort: 6 }).toFile(out + 'photo.webp'); kb('photo.webp')
await sharp(src).extract({ left: 0, top: 104, width: 720, height: 405 }).resize(640, 360).webp({ quality: 80, effort: 6 }).toFile(out + 'player.webp'); kb('player.webp')
// one race as an editor cuts it: the shoes, the legs, up to the tape and the number, the hands, the face, the finish
const F = [[490, 1130, 300], [330, 1050, 460], [365, 930, 560], [365, 800, 660], [390, 590, 420], [585, 580, 268], [165, 215, 300], [610, 260, 220], [400, 330, 300], [360, 330, 720], [392, 330, 210], [360, 560, 720]]
const w = 240, h = 150, tiles = await Promise.all(F.map(async ([cx, cy, cw], i) => { const ch = Math.round(cw * h / w); const left = Math.max(0, Math.min(720 - cw, Math.round(cx - cw / 2))), top = Math.max(0, Math.min(1280 - ch, Math.round(cy - ch / 2))); return { input: await sharp(src).extract({ left, top, width: cw, height: ch }).resize(w, h).toBuffer(), left: i * w, top: 0 } }))
await sharp({ create: { width: w * F.length, height: h, channels: 3, background: '#000' } }).composite(tiles).webp({ quality: 76, effort: 6 }).toFile(out + 'strip.webp'); kb('strip.webp')
const OUT = '114,159 127,140 145,122 155,122 165,122 175,137 176,165 170,190 182,230 202,267 217,300 227,325 255,342 280,370 310,382 332,392 352,387 357,372 355,355 342,342 340,325 332,302 337,275 360,252 400,242 430,255 438,280 440,310 442,335 435,370 420,400 440,390 480,382 510,365 535,347 560,315 590,282 622,242 625,205 632,185 647,174 665,182 676,202 672,222 650,250 632,295 610,335 575,377 535,410 490,435 467,450 460,475 457,530 450,600 445,630 447,675 453,705 465,740 480,777 487,805 495,855 498,890 496,920 500,960 498,1005 492,1060 486,1112 515,1145 540,1157 554,1172 550,1190 510,1195 470,1195 432,1190 436,1170 442,1132 446,1120 444,1070 440,1030 431,1000 435,960 440,930 427,895 400,850 372,807 362,810 357,825 330,827 315,870 300,900 280,937 255,944 220,952 190,970 180,990 172,1020 165,1060 155,1076 137,1070 120,1045 116,1020 126,985 130,955 142,936 162,940 175,920 195,900 235,886 242,855 245,805 247,755 260,705 275,660 280,620 280,570 276,512 271,480 272,445 235,410 210,380 185,347 165,310 150,265 137,215 130,192 117,175'
const p = OUT.split(' ').map((s) => s.split(',').map(Number)).map(([x, y]) => [(x - X0) * K, y * K]), N = p.length, q = (i) => p[(i + N) % N], f = (v) => +v.toFixed(1)
let self = `M${f(p[0][0])} ${f(p[0][1])}`
for (let i = 0; i < N; i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)], k = 1 / 6; self += `C${f(b[0] + (c[0] - a[0]) * k)} ${f(b[1] + (c[1] - a[1]) * k)} ${f(c[0] - (e[0] - b[0]) * k)} ${f(c[1] - (e[1] - b[1]) * k)} ${f(c[0])} ${f(c[1])}` }
self += 'Z'
const J = { head: [388, 300], neck: [392, 405], rs: [310, 420], re: [203, 333], rw: [153, 207], rf: [147, 155], ls: [455, 420], le: [560, 347], lw: [634, 240], lf: [650, 205], chest: [375, 540], hip: [360, 715], rh: [300, 740], rk: [284, 905], ra: [172, 958], rt: [146, 1045], lh: [425, 750], lk: [470, 893], la: [465, 1108], lt: [525, 1168] }
const joints = Object.fromEntries(Object.entries(J).map(([k, [x, y]]) => [k, [f((x - X0) * K), f(y * K)]]))
writeFileSync(here + '../../app/[lang]/(publicLayer)/_widgets/static/widget-static-fractera-home/studio-pose.json', JSON.stringify({ joints, self }))
if (process.argv[2]) { const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="581" height="1280" viewBox="0 0 236 520"><path d="${self}" fill="rgb(120 80 255/.25)" stroke="#0ff" stroke-width=".9"/>${Object.values(joints).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#ff0"/>`).join('')}</svg>`; await sharp(await sharp(src).extract({ left: X0, top: 0, width: CW, height: CH }).toBuffer()).composite([{ input: Buffer.from(svg) }]).png().toFile(process.argv[2]) }
