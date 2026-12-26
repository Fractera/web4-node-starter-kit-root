// The one list of the page: every colour, every size, every paper. papers.mjs draws it and refuses what breaks the rule of the page:
// what waits for a yes has a coral line and nothing written on it; what is signed has a quiet line with handwriting on it; nothing else is coral.
export const C = {
  ground: '#2C2272', night: '#140F38', // what the papers lie on
  milk: '#FBF6EA', milk2: '#F0E7D0', milk3: '#DDD0B0', // the papers, and the turned part of the page
  print: '#1F1850', second: '#5A5488', // on paper
  pale: '#C9C2EE', // second words on the ground
  wait: '#D63A1E', deep: '#A92A12', // waits, on paper; under a mouse
  glow: '#FF8A6B', // waits, on the ground
  white: '#FFFFFF', // on coral only
}
// The sizes of the text, a step of 4 : 3 each, and the headline above them.
export const TYPE = [15, 20, 27, 36, 48, 64, 85]
export const H1 = { d: 116, t: 90, m: 52, s: 43 } // units on a computer, px on a tablet, a phone and a small phone
export const MEASURE = 27.5 // em, the widest running text; counted in letters by measure.mjs
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932], [600, 960], [640, 360], [768, 1024], [820, 1180], [844, 390], [999, 760], [1000, 700], [1089, 800], [1280, 720], [1440, 900], [1920, 1080]]
// The pen: each stroke of the word, the way it goes, how long it takes and how long it rests before the next one, in ms. A little uneven, as a hand is.
export const PEN = [
  { on: 'Y', way: 'M0 -528C70 -452 160 -380 300 -296', wide: 140, ms: 84, rest: 26, part: 'M-60 -760H200L264 -372L258 -250L200 -200H-60Z' },
  { on: 'Y', way: 'M362 -700L254 74', wide: 184, ms: 104, rest: 30, part: 'M300 -760H460V100H160L252 -270L260 -374Z' },
  { on: 'e', way: 'M-4 -214C70 -214 110 -226 190 -292C250 -334 262 -350 246 -378C222 -420 178 -434 146 -390C104 -330 76 -220 74 -110C76 -30 126 -24 196 -76C262 -126 330 -206 440 -318', wide: 124, ms: 176, rest: 22 },
  { on: 's', way: 'M376 -408C250 -420 140 -340 66 -246C40 -196 100 -196 160 -206C230 -218 330 -254 328 -206C318 -156 250 -80 186 10', wide: 134, ms: 98, rest: 0 },
]
export const BACK = 0.45 // «Undo» takes this share of the time

// A paper: tone, state (blank · printed · waits · signed), its one edge (plain · torn · zig · fold), what is written on its line, and for a computer (d),
// a tablet (t) and a phone (m): [x, y, width, height, turn in degrees, size of its words, size of its writing].
const paper = (id, tone, state, edge, d, t, m, more = {}) => ({ id, tone, state, edge, d, t, m, ...more })

export const SCENES = {
  hero: {
    waits: 1, alone: true, frame: { d: [1440, 900], t: [820, 640], m: [390, 470] },
    list: [paper('sheet', 'milk', 'waits', 'plain', [884, 92, 720, 960, -2.5, 64, 270], [70, 44, 860, 760, -2, 62, 210], [16, 22, 430, 560, -2, 40, 170], { min: 20 })],
  },
  jobs: {
    waits: 2, frame: { d: [1440, 930], t: [820, 1350], m: [390, 1782] },
    list: [
      paper('j2', 'milk', 'signed', 'plain', [48, 36, 664, 316, -2, 60, 150], [24, 30, 520, 290, -2, 47, 120], [10, 18, 340, 214, -2, 31, 76], { hand: 'Yes', from: 0.67 }),
      paper('j3', 'milk2', 'signed', 'torn', [780, 12, 262, 460, 2.5, 30, 104], [548, 262, 250, 440, 3, 28, 100], [192, 214, 188, 344, 3, 22, 64], { hand: 'Yes', from: 0.38 }),
      paper('j4', 'milk', 'signed', 'fold', [1056, 60, 336, 530, -2.5, 38, 124], [40, 336, 380, 460, 2, 38, 124], [12, 552, 236, 352, -2.5, 26, 88], { hand: 'Yes', from: 0.4 }),
      paper('j6', 'milk2', 'waits', 'zig', [522, 406, 250, 500, -3, 28, 0], [36, 816, 270, 490, -2, 29, 0], [20, 940, 208, 450, 2, 22, 0]),
      paper('j5', 'milk', 'waits', 'plain', [52, 398, 466, 440, 2, 39, 0], [336, 812, 450, 430, 2, 37, 0], [32, 1422, 344, 326, -2, 29, 0]),
      paper('j1', 'milk3', 'signed', 'fold', [880, 630, 440, 268, 3, 37, 124], [560, 24, 236, 210, 4, 23, 70], [232, 1142, 156, 230, 4, 18.5, 74], { hand: 'OK', from: 0.4 }),
    ],
  },
  house: {
    waits: 0, frame: { d: [1440, 590], t: [820, 560], m: [390, 560] },
    list: [
      paper('calendar', 'milk2', 'printed', 'torn', [846, 296, 168, 180, 3, 24, 0], [472, 270, 150, 150, 3, 20, 0], [246, 252, 116, 112, 4, 17, 0]),
      paper('files', 'milk', 'printed', 'fold', [424, 244, 200, 264, -3, 30, 0], [214, 236, 170, 220, -3, 26, 0], [34, 208, 118, 160, -3, 20, 0]),
      paper('memory', 'milk', 'printed', 'plain', [648, 150, 178, 236, 2, 28, 0], [334, 132, 146, 190, 2, 23, 0], [140, 118, 108, 140, 2, 17.5, 0]),
      paper('keys', 'milk3', 'printed', 'plain', [668, 424, 130, 76, -5, 24, 0], [380, 392, 110, 62, -5, 20, 0], [156, 306, 84, 56, -5, 17, 0]),
    ],
    walls: { d: [380, 1060, 560, 206, 14], t: [180, 640, 500, 196, 14], m: [16, 374, 410, 168, 12] }, // left, right, floor, eaves, top of the roof
    doors: { d: [['left', 452, 30], ['right', 510, 30]], t: [['left', 440, 28], ['right', 440, 28]], m: [['floor', 62, 26], ['floor', 296, 26]] },
    rules: { d: [[300, 467, 110], [1036, 525, 104]], t: [[136, 454, 70], [612, 454, 70]], m: [[75, 384, 62], [309, 384, 62]] }, // x, y, length: along the wall's normal
  },
  // the pile of the night: how far a sheet stands under the one before it is the time between them, step units a minute
  pile: {
    waits: 3, frame: { d: [700, 836], t: [740, 836], m: [390, 906] }, step: { d: 0.98, t: 0.98, m: 0.98 }, first: 24,
    list: [
      paper('n1', 'milk3', 'printed', 'plain', [40, 0, 520, 200, -1, 23, 0], [60, 0, 520, 200, -1, 23, 0], [14, 0, 330, 200, -1, 17, 0], { clock: '23:40' }),
      paper('n2', 'milk', 'printed', 'plain', [84, 0, 540, 200, 0.8, 23, 0], [130, 0, 540, 200, 0.8, 23, 0], [34, 0, 340, 200, 0.8, 17, 0], { clock: '00:35' }),
      paper('n3', 'milk2', 'printed', 'plain', [28, 0, 566, 200, -0.6, 23, 0], [48, 0, 566, 200, -0.6, 23, 0], [10, 0, 350, 200, -0.6, 17, 0], { clock: '01:50' }),
      paper('n4', 'milk3', 'printed', 'plain', [96, 0, 510, 200, 1.2, 23, 0], [160, 0, 510, 200, 1.2, 23, 0], [42, 0, 326, 200, 1, 17, 0], { clock: '03:15' }),
      paper('n5', 'milk', 'printed', 'plain', [52, 0, 590, 200, -0.8, 23, 0], [80, 0, 590, 200, -0.8, 23, 0], [16, 0, 356, 200, -0.8, 17, 0], { clock: '04:30' }),
      paper('n6', 'milk2', 'printed', 'plain', [78, 0, 550, 200, 0.7, 23, 0], [120, 0, 550, 200, 0.7, 23, 0], [30, 0, 338, 200, 0.7, 17, 0], { clock: '05:50' }),
      paper('n7', 'milk', 'waits', 'plain', [20, 0, 640, 366, -1, 32, 0], [36, 0, 660, 366, -1, 32, 0], [8, 0, 372, 424, -1, 20, 0], { clock: '07:00' }),
    ],
  },
  step1: { waits: 0, alone: true, frame: { d: [360, 590], t: [230, 420], m: [390, 230] }, list: [paper('s1', 'milk2', 'blank', 'plain', [64, 262, 250, 310, -3, 0, 0], [32, 190, 160, 210, -3, 0, 0], [24, 26, 140, 180, -3, 0, 0])] },
  step2: { waits: 0, alone: true, frame: { d: [430, 590], t: [250, 420], m: [390, 300] }, list: [paper('s2', 'milk2', 'printed', 'plain', [32, 160, 330, 410, 2, 40, 0], [16, 124, 210, 276, 2, 27, 0], [34, 16, 210, 262, 2, 27, 0])] },
  step3: { waits: 1, alone: true, frame: { d: [560, 590], t: [340, 420], m: [390, 430] }, list: [paper('s3', 'milk2', 'waits', 'plain', [32, 38, 430, 530, -2, 52, 0], [16, 34, 286, 370, -2, 34, 0], [30, 26, 310, 384, -2, 38, 0])] },
}

// The page of the notebook: what a person said, by hand, with its date and its source in print. The large one is near.
export const NOTES = [
  ['3 Nov', 'chat', 'Dad: no nuts in the cake'],
  ['18 Nov', 'voice note', 'Boiler man: Tuesday'],
  ['12 December', 'from your voice note', 'Spare key: Nina', true],
  ['15 Dec', 'chat', 'Anna has the blue folder'],
  ['21 Dec', 'e-mail', 'Tomas starts on the 4th'],
]
