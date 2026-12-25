// Compares each drawing with its description: the words of code.json are turned into a colour for every point, the drawing is rendered
// by sharp, and the two are laid over each other pixel by pixel. Points within 2 units of a border between colours are left out.
import sharp from 'sharp'
import { INK, PATTERN, CLOTH, box, cloth, isPennant } from './flags.mjs'

const list = (s) => s.split(',').map((x) => x.trim().match(/^(\w+)(?: (\d+))?$/)).map((m) => [m[1], +(m[2] ?? 1)])
const pick = (parts, t) => { const sum = parts.reduce((n, [, w]) => n + w, 0); let a = 0; for (const [c, w] of parts) { a += w / sum; if (t < a) return c } return parts.at(-1)[0] }

/** The words of one description → (x, y) → the name of a colour. x and y run over the flag's own field. */
export function reader(words) {
  const pennant = words.startsWith('pennant, ')
  const s = words.replace(/^pennant, /, '').replace(/; swallowtail$/, '')
  const W = pennant ? 250 : 125, H = pennant ? 80 : 100
  let m
  if ((m = s.match(/^columns: (.+)$/))) { const l = list(m[1]); return (x) => pick(l, x / W) }
  if ((m = s.match(/^rows: (.+)$/))) { const l = list(m[1]); return (x, y) => pick(l, y / H) }
  if ((m = s.match(/^checks (\d) by \d: (\w+) first, (\w+)$/))) return (x, y) => ((Math.floor((x / W) * m[1]) + Math.floor((y / H) * m[1])) % 2 ? m[3] : m[2])
  if ((m = s.match(/^falling diagonal: (\w+) above, (\w+) below$/))) return (x, y) => (y / H < x / W ? m[1] : m[2])
  if ((m = s.match(/^stripes rising to the right, (\d+): (\w+) first at the upper left, (\w+) last/))) return (x, y) => (Math.floor(((x + y) / (W + H)) * m[1]) % 2 ? m[3] : m[2])
  if ((m = s.match(/^four triangles meeting in the middle: (\w+) above, (\w+) at the free edge, (\w+) below, (\w+) at the line$/))) return (x, y) => { const u = x / W, v = y / H; return v < u ? (v < 1 - u ? m[1] : m[2]) : (v < 1 - u ? m[4] : m[3]) }
  if ((m = s.match(/^field (\w+), (.+)$/))) {
    const marks = m[2].split(', ').map((t) => {
      let q
      if ((q = t.match(/^diamond (\w+) to the four edges$/))) return (x, y) => Math.abs(x / W - .5) + Math.abs(y / H - .5) < .5 && q[1]
      if ((q = t.match(/^saltire (\w+) (\d+)$/))) return (x, y) => [H * x - W * y, H * x + W * y - W * H].some((d) => Math.abs(d) / Math.hypot(W, H) < q[2] / 2) && q[1]
      if ((q = t.match(/^cross (\w+) (\d+)$/))) return (x, y) => (Math.abs(x - W / 2) < q[2] / 2 || Math.abs(y - H / 2) < q[2] / 2) && q[1]
      if ((q = t.match(/^rectangle (\w+) (\d+) by (\d+)$/))) return (x, y) => Math.abs(x / W - .5) < q[2] / 200 && Math.abs(y / H - .5) < q[3] / 200 && q[1]
      if ((q = t.match(/^disc (\w+) at (\d+) of the length$/))) return (x, y) => Math.hypot(x - (q[2] / 100) * W, y - H / 2) < 25 && q[1]
      throw new Error(`not understood: «${t}»`)
    })
    return (x, y) => marks.reduce((c, f) => f(x, y) || c, m[1])
  }
  throw new Error(`not understood: «${words}»`)
}

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
export async function compare(letter, words) {
  const [W, H] = box(letter), Z = 2
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * Z}" height="${H * Z}" viewBox="0 0 ${W} ${H}">${PATTERN[letter]}</svg>`
  const { data, info } = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const want = reader(words)
  let seen = 0, wrong = 0
  for (let j = 0; j < info.height; j++) for (let i = 0; i < info.width; i++) {
    const x = (i + .5) / Z, y = (j + .5) / Z, c = want(x, y)
    if ([[2, 0], [-2, 0], [0, 2], [0, -2]].some(([a, b]) => want(Math.min(W - .1, Math.max(.1, x + a)), Math.min(H - .1, Math.max(.1, y + b))) !== c)) continue
    seen++
    const o = (j * info.width + i) * info.channels
    if (rgb(INK[c]).some((v, k) => Math.abs(v - data[o + k]) > 6)) wrong++
  }
  const no = []
  if (wrong) no.push(`flag ${letter}: ${wrong} of ${seen} points are not «${words}»`)
  if (words.endsWith('swallowtail') !== (cloth(letter) === 'tail')) no.push(`flag ${letter}: the free edge is not as described`)
  if (words.startsWith('pennant') !== isPennant(letter)) no.push(`flag ${letter}: a pennant or not`)
  if (!CLOTH[cloth(letter)]) no.push(`flag ${letter}: no outline`)
  return { seen, no }
}
