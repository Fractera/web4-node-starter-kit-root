// The ten lands behind the glass. Each is flat layers in a 1600 x 900 field, drawn from the four colours of its theme and nothing else:
// a, b, c, d are the colours in the order of the theme's own file. Layers: sky, far, mid, near. The house and its road stand at the
// same place in every land (the door at x 900): the thing stays, the theme changes.
const r = (n) => Math.round(n * 10) / 10
const seeded = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647)

/** A soft ridge through the points, closed to the bottom of the field. */
export const hill = (pts, fill, floor = 900) => {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]]
    d += `C${r(p1[0] + (p2[0] - p0[0]) / 6)} ${r(p1[1] + (p2[1] - p0[1]) / 6)} ${r(p2[0] - (p3[0] - p1[0]) / 6)} ${r(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`
  }
  return `<path fill="${fill}" d="${d}V${floor}H${pts[0][0]}z"/>`
}
const poly = (pts, fill) => `<path fill="${fill}" d="M${pts.map((p) => p.map(r).join(' ')).join('L')}z"/>`
const rect = (x, y, w, h, fill, rx) => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"${rx ? ` rx="${rx}"` : ''} fill="${fill}"/>`
const dot = (x, y, q, fill) => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(q)}" fill="${fill}"/>`
const line = (d, stroke, w) => `<path fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')

/** The road: wide at the glass, narrow at the door (900, y). */
const road = (y, fill) => {
  const h = 900 - y
  return `<path fill="${fill}" d="M400 900C520 ${r(y + h * 0.62)} 1180 ${r(y + h * 0.66)} 1090 ${r(y + h * 0.36)}C1040 ${r(y + h * 0.2)} 905 ${r(y + h * 0.2)} 908 ${y - 2}H936C940 ${r(y + h * 0.13)} 1130 ${r(y + h * 0.14)} 1200 ${r(y + h * 0.36)}C1290 ${r(y + h * 0.68)} 860 ${r(y + h * 0.7)} 800 900z"/>`
}
/** The house: the same in every land. Its feet stand at y, its door at x 922. */
const house = (y, wall, roof, light, door = roof) =>
  rect(925, y - 196, 24, 60, roof) + rect(812, y - 104, 156, 106, wall) + poly([[790, y - 98], [890, y - 184], [990, y - 98]], roof) +
  rect(834, y - 78, 46, 44, light, 3) + rect(906, y - 68, 32, 70, door)

const fir = (x, y, h, fill) => {
  const w = h * 0.4
  return poly([[x, y - h], [x + w * 0.3, y - h * 0.62], [x + w * 0.17, y - h * 0.62], [x + w * 0.42, y - h * 0.32], [x + w * 0.25, y - h * 0.32], [x + w * 0.56, y], [x - w * 0.56, y], [x - w * 0.25, y - h * 0.32], [x - w * 0.42, y - h * 0.32], [x - w * 0.17, y - h * 0.62], [x - w * 0.3, y - h * 0.62]], fill)
}
const palm = (x, y, h, lean, fill) => {
  const tx = x + lean, ty = y - h, l = h * 0.34
  return line(`M${x} ${y}Q${r(x + lean * 0.2)} ${r(y - h * 0.6)} ${tx} ${ty}`, fill, r(h * 0.036)) +
    [[-1, 0.5], [-0.92, -0.12], [-0.45, -0.55], [0.35, -0.6], [0.92, -0.16], [1, 0.45]].map(([a, b]) =>
      `<path fill="${fill}" d="M${tx} ${ty}Q${r(tx + a * l * 0.5)} ${r(ty + b * l * 0.5 - l * 0.42)} ${r(tx + a * l)} ${r(ty + b * l)}Q${r(tx + a * l * 0.5)} ${r(ty + b * l * 0.5 - l * 0.14)} ${tx} ${ty}z"/>`).join('')
}
const cactus = (x, y, h, fill) => {
  const w = r(h * 0.15)
  return line(`M${x} ${y}V${y - h}`, fill, w) + line(`M${x} ${r(y - h * 0.36)}H${r(x - h * 0.24)}V${r(y - h * 0.68)}`, fill, r(w * 0.8)) + line(`M${x} ${r(y - h * 0.5)}H${r(x + h * 0.22)}V${r(y - h * 0.84)}`, fill, r(w * 0.8))
}
const mill = (x, y, h, turn, fill) => rect(x - 4, y - h, 8, h, fill) + many(3, (i) => {
  const a = ((turn + i * 120) * Math.PI) / 180, l = h * 0.52, X = Math.cos(a), Y = Math.sin(a)
  return poly([[x, y - h], [x + X * l * 0.24 - Y * 8, y - h + Y * l * 0.24 + X * 8], [x + X * l, y - h + Y * l]], fill)
}) + dot(x, y - h, 8, fill)

const sky = (c) => rect(0, 0, 1600, 900, c)

export const LANDS = {
  // A coast: a headland, the open sea, a cliff with the house on it.
  'Ocean Depths': ([navy, teal, foam, cream]) => ({
    sky: sky(foam),
    far: hill([[0, 330], [140, 262], [330, 292], [520, 380], [700, 432]], navy, 440) + hill([[1290, 432], [1420, 372], [1600, 346]], navy, 440) + rect(0, 430, 1600, 470, teal),
    mid: [[90, 500, 190], [420, 474, 130], [640, 540, 230], [1180, 486, 170], [1390, 560, 190], [250, 610, 260]].map(([x, y, w]) => line(`M${x} ${y}h${w}`, cream, 9)).join('') +
      poly([[356, 452], [440, 452], [424, 474], [372, 474]], navy) + poly([[396, 444], [396, 350], [446, 444]], cream) + poly([[388, 444], [388, 372], [352, 444]], cream),
    near: hill([[330, 900], [430, 800], [560, 700], [660, 628], [800, 606], [980, 604], [1180, 640], [1380, 604], [1600, 560]], navy) + road(606, foam) + house(608, navy, cream, cream, foam),
  }),
  // A boulevard of palms under warm mesas. No sun: the light is the ground.
  'Sunset Boulevard': ([orange, coral, sand, deep]) => ({
    sky: sky(coral),
    far: hill([[0, 430], [180, 372], [380, 398], [600, 320], [820, 352], [1040, 296], [1290, 370], [1600, 316]], orange),
    mid: hill([[0, 560], [400, 520], [860, 548], [1240, 508], [1600, 540]], deep, 640) + many(9, (i) => palm(60 + i * 186, 560, 130 + ((i * 53) % 60), i % 2 ? 12 : -10, deep)),
    near: hill([[0, 640], [420, 606], [900, 600], [1300, 612], [1600, 590]], sand) + road(604, deep) + house(604, orange, deep, sand) + palm(300, 860, 560, 54, deep) + palm(1420, 830, 500, -46, deep),
  }),
  // Firs behind firs, and a clearing.
  'Forest Canopy': ([green, sage, olive, ivory]) => {
    const n = seeded(11), m = seeded(5)
    return {
      sky: sky(ivory),
      far: many(27, (i) => fir(i * 62 - 6, 470, 190 + n() * 130, olive)) + rect(0, 460, 1600, 440, olive),
      mid: many(19, (i) => fir(i * 90 + 10, 600, 200 + m() * 150 - (Math.abs(i * 90 - 890) < 170 ? 90 : 0), sage)) + rect(0, 590, 1600, 310, sage),
      near: hill([[0, 690], [360, 640], [880, 622], [1300, 640], [1600, 680]], olive) + road(626, ivory) + house(626, green, green, ivory, sage) +
        [[70, 850, 600], [236, 900, 480], [390, 820, 330], [1330, 800, 400], [1470, 900, 640], [1596, 880, 480]].map(([x, y, h]) => fir(x, y, h, green)).join(''),
    }
  },
  // One hill, one straight line, nothing to spare.
  'Modern Minimalist': ([coal, slate, light, white]) => ({
    sky: sky(white),
    far: poly([[-40, 620], [640, 250], [1500, 620]], light),
    mid: rect(0, 600, 1600, 300, slate) + many(6, (i) => rect(120 + i * 300, 420, 8, 190, coal) + rect(92 + i * 300, 440, 64, 7, coal)) + line('M0 436' + many(6, (i) => `Q${i * 300 - 28} 470 ${124 + i * 300} 440`) + 'Q1560 466 1600 452', coal, 3),
    near: poly([[500, 900], [908, 612], [936, 612], [1000, 900]], white) + house(614, coal, coal, white, slate),
  }),
  // Harvest: round hills, bales, furrows running to the house.
  'Golden Hour': ([mustard, terra, beige, brown]) => ({
    sky: sky(beige),
    far: hill([[0, 420], [220, 330], [470, 376], [720, 290], [980, 350], [1260, 270], [1600, 360]], terra),
    mid: hill([[0, 500], [340, 520], [700, 470], [1100, 510], [1600, 450]], brown, 700) + [[180, 512, 62], [286, 520, 44], [1180, 506, 56], [1296, 494, 78], [1420, 484, 50]].map(([x, y, q]) => dot(x, y - q * 0.8, q, brown)).join(''),
    near: hill([[0, 640], [380, 590], [900, 604], [1260, 620], [1600, 570]], mustard) +
      [[-300, 0], [-80, 120], [140, 260], [1500, 1300], [1800, 1420], [2150, 1540]].map(([x, t]) => line(`M${x} 900Q${r((x + t) / 2 + 60)} 730 ${t + 160} 640`, terra, 10)).join('') +
      road(606, beige) + house(606, beige, mustard, mustard, brown) +
      [[330, 800, 74], [500, 700, 44], [1390, 770, 84]].map(([x, y, q]) => dot(x, y, q, brown) + dot(x, y, q * 0.62, beige) + dot(x, y, q * 0.26, brown)).join(''),
  }),
  // Ice: sharp peaks with snow on them, a frozen lake, floes.
  'Arctic Frost': ([ice, steel, silver, white]) => {
    const peak = (x, y, w, h) => poly([[x - w, y], [x, y - h], [x + w, y]], steel) + poly([[x, y - h], [x + w * 0.36, y - h * 0.64], [x + w * 0.16, y - h * 0.7], [x + w * 0.02, y - h * 0.54], [x - w * 0.14, y - h * 0.7], [x - w * 0.34, y - h * 0.66]], white)
    return {
      sky: sky(ice),
      far: peak(170, 520, 300, 330) + peak(620, 520, 340, 250) + peak(1360, 520, 380, 400) + peak(1030, 520, 280, 200),
      mid: rect(0, 500, 1600, 400, silver) + poly([[0, 560], [240, 540], [380, 580], [180, 612], [0, 606]], white) + poly([[1180, 548], [1400, 530], [1600, 552], [1600, 590], [1330, 596]], white) + poly([[470, 552], [600, 540], [690, 566], [560, 584]], white),
      near: poly([[0, 720], [210, 660], [430, 690], [640, 620], [980, 606], [1240, 640], [1430, 616], [1600, 660], [1600, 900], [0, 900]], white) + poly([[0, 800], [250, 742], [420, 900], [0, 900]], ice) + poly([[1340, 900], [1470, 720], [1600, 760], [1600, 900]], ice) + road(610, silver) + house(610, steel, white, white, silver) +
        poly([[790, 512], [890, 426], [990, 512], [962, 512], [890, 450], [818, 512]], steel),
    }
  },
  // Mesas, an arch, cactus.
  'Desert Rose': ([rose, clay, sand, burgundy]) => ({
    sky: sky(sand),
    far: `<path fill="${rose}" d="M0 640V360L60 300H300L340 372H420L470 640zM560 640L610 420 640 400 670 250H1010L1040 330 1090 350 1130 640zM1260 640V330L1300 280H1600V640z"/>`,
    mid: `<path fill="${clay}" d="M0 900V560L120 520 170 400 210 384H330Q430 390 450 500L470 560H1210L1240 400 1290 340H1470L1500 420V600H1600V900z"/><path fill="${rose}" d="M240 560V500Q280 420 330 470Q356 500 360 560z"/>`,
    near: hill([[0, 660], [360, 612], [900, 604], [1300, 630], [1600, 590]], rose) + hill([[0, 800], [230, 760], [470, 830], [640, 900]], clay) + hill([[1160, 900], [1340, 800], [1600, 740]], clay) + road(606, sand) + house(606, burgundy, burgundy, sand, clay) +
      cactus(300, 800, 280, burgundy) + cactus(1420, 800, 340, burgundy) + cactus(620, 660, 90, burgundy),
  }),
  // A dark plain that makes light: windmills, rows of panels.
  'Tech Innovation': ([blue, cyan, dark, white]) => ({
    sky: sky(dark),
    far: poly([[0, 470], [200, 470], [320, 360], [560, 360], [660, 440], [860, 440], [1000, 330], [1240, 330], [1340, 420], [1600, 420], [1600, 900], [0, 900]], blue),
    mid: mill(190, 560, 330, 20, white) + mill(560, 560, 260, 62, white) + mill(1240, 560, 390, 96, white) + mill(1490, 560, 280, 40, white) + rect(0, 556, 1600, 344, dark),
    near: rect(0, 612, 1600, 288, dark) + [[650, 34], [708, 50], [786, 72]].map(([y, h]) => many(10, (i) => {
      const k = (y - 520) / 130, at = (u) => 922 + (u - 922) * k
      const x = i * 190 - 80
      return Math.abs(x + 80 - 922) < 270 && y < 700 ? '' : (x > 330 && x < 1190 ? '' : poly([[at(x), y + h], [at(x + 26), y], [at(x + 150), y], [at(x + 124), y + h]], blue))
    })).join('') + road(612, cyan) + house(612, white, cyan, cyan, dark),
  }),
  // Beds of marigold between hedges.
  'Botanical Garden': ([fern, gold, terra, cream]) => ({
    sky: sky(cream),
    far: many(12, (i) => dot(40 + i * 140, 452 - ((i * 47) % 60), 92 + ((i * 31) % 36), fern)) + rect(0, 450, 1600, 450, fern),
    mid: hill([[0, 540], [500, 510], [1000, 530], [1600, 500]], gold, 700) + many(14, (i) => dot(20 + i * 120, 566 + ((i * 7) % 3) * 8, 34, fern)) + rect(0, 580, 1600, 320, fern),
    near: hill([[0, 640], [420, 606], [900, 606], [1300, 612], [1600, 636]], fern) + road(608, cream) + house(608, terra, terra, gold, cream) +
      many(3, (k) => many(7, (i) => {
        const y = 690 + k * 84, q = 20 + k * 13, x = 24 + i * (64 + k * 26)
        return x > 520 - k * 120 ? '' : line(`M${x} ${y + q * 2}V${y}`, cream, 5) + dot(x, y, q, i % 3 === 1 ? terra : gold) + dot(x, y, q * 0.36, cream)
      })) +
      many(3, (k) => many(7, (i) => {
        const y = 676 + k * 88, q = 20 + k * 13, x = 1584 - i * (64 + k * 26)
        return x < 1270 - k * 10 ? '' : line(`M${x} ${y + q * 2}V${y}`, cream, 5) + dot(x, y, q, i % 3 === 0 ? terra : gold) + dot(x, y, q * 0.36, cream)
      })),
  }),
  // A plain at night, more sky than land.
  'Midnight Galaxy': ([deep, cosmic, lavender, silver]) => {
    const n = seeded(29)
    return {
      sky: sky(deep) + many(64, () => { const x = n() * 1600, y = n() * n() * 440; return dot(x, y + 14, n() > 0.86 ? 6 : 3, silver) }) + `<path fill="${silver}" d="M1240 96A72 72 0 1 0 1316 196A58 58 0 1 1 1240 96z"/>`,
      far: hill([[0, 520], [260, 470], [520, 500], [760, 452], [1080, 492], [1360, 440], [1600, 480]], cosmic),
      mid: hill([[0, 590], [420, 560], [900, 576], [1300, 548], [1600, 580]], lavender, 700),
      near: hill([[0, 660], [420, 610], [900, 604], [1260, 622], [1600, 600]], cosmic) + hill([[0, 800], [260, 748], [480, 820], [620, 900]], deep) + hill([[1180, 900], [1380, 790], [1600, 760]], deep) + road(606, lavender) + house(606, deep, deep, silver, lavender),
    }
  },
}
