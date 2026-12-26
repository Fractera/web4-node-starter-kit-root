// The one list of the page: colours, times and every string. strings.mjs draws it and refuses what breaks the rule of the page:
// yellow-green is a string that is pulled aside and waits for a yes, with its peg and its button; everything that is done is straight and quiet.
export const C = {
  ground: '#5C0F2E', night: '#2E0716', // what the strings are stretched over
  words: '#FBEFE6', second: '#E6B9C4', quiet: '#C98A9B', // words, second words, strings that rest
  waits: '#DDF247', press: '#B9CC2B', dark: '#2E0716', // waits for a yes; the same under a finger; the words on it
  soft: '#7A3049', // second words on the pale part
}
// One press, in milliseconds. The string starts when the request is gone, and each swing has the same share of the one before it.
export const TIME = { fade: 70, half: 140, share: 0.3, halves: 4.5, clear: 50, pull: 230 }
export const TOTAL = TIME.fade + TIME.half * TIME.halves, BACK = TIME.clear + TIME.pull
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932], [600, 960], [640, 360], [768, 1024], [820, 1180], [844, 390], [999, 760], [1000, 700], [1089, 800], [1280, 720], [1440, 900], [1920, 1080]]

// A string: its state (still · held · swing · loose · thin), its thickness and its place for a computer (d), a tablet (t) and a phone (m):
// from [x, y] to [x, y], and for a held one the peg [x, y]. A swing has its shape [peg x, share of the pull, roundness, whole pull].
const string = (id, state, w, d, t, m, more = {}) => ({ id, state, w: Array.isArray(w) ? w : [w, w, w], d, t, m, ...more })
const across = (y, W) => [-40, y, W + 40, y]
const D = (y) => across(y, 1440), T = (y) => across(y, 820), M = (y) => across(y, 390)

export const SCENES = {
  // stretched to the window in both directions, so its units are shares and not pixels
  hero: { waits: 1, row: true, frame: { d: [1440, 520], t: [820, 460], m: [390, 340] }, list: [
    string('h1', 'still', [3, 3, 2], D(28), T(6), M(5)),
    string('h2', 'still', [7, 6, 4], D(42), T(20), M(14)),
    string('h3', 'still', [2, 2, 1.5], D(63), T(43), M(28)),
    string('h4', 'still', [5, 4, 3], D(74), T(54), M(35)),
    string('h5', 'still', [9, 8, 5], D(98), T(80), M(49)),
    string('live', 'held', [15, 13, 10], [...D(131), 835, 398], [...T(112), 410, 446], [...M(70), 195, 328]),
  ] },
  jobs: { waits: 2, row: true, frame: { d: [1440, 1090], t: [820, 960], m: [390, 1000] }, list: [
    string('j1', 'still', [4, 4, 3], D(96), T(74), M(74)),
    string('j2', 'still', [24, 20, 15], D(206), T(162), M(172)),
    string('j3', 'still', [9, 8, 6], D(300), T(240), M(246)),
    string('j5', 'held', [15, 13, 10], [...D(378), 930, 690], [...T(312), 520, 556], [...M(330), 218, 556]),
    string('j4', 'still', [6, 5, 4], [-40, 640, 560, 640], [-40, 572, 430, 572], M(652)),
    string('j6', 'held', [32, 26, 20], [...D(768), 500, 992], [...T(656), 330, 860], [...M(716), 160, 930]),
  ] },
  asks: { waits: 1, alone: true, frame: { d: [1440, 860], t: [820, 540], m: [390, 330] }, list: [
    string('hand', 'held', [112, 96, 60], [1560, 0, 1560, 860, 760, 430], [-80, 20, 900, 20, 500, 440], [-60, 20, 450, 20, 205, 250]),
  ] },
  house: { waits: 0, row: true, frame: { d: [1440, 660], t: [820, 620], m: [390, 590] }, list: [
    string('files', 'still', [13, 11, 9], [420, 268, 1060, 268], [210, 236, 610, 236], [28, 190, 362, 190]),
    string('calendar', 'still', [5, 5, 4], [420, 344, 1060, 344], [210, 306, 610, 306], [28, 250, 362, 250]),
    string('memory', 'still', [22, 18, 15], [420, 470, 1060, 470], [210, 424, 610, 424], [28, 330, 362, 330]),
    string('keys', 'still', [8, 7, 6], [420, 551, 1060, 551], [210, 497, 610, 497], [28, 396, 362, 396]),
    string('telegram', 'thin', 3, [64, 384, 450, 384], [24, 342, 236, 342], [84, 444, 84, 516], { apart: true }),
    string('claude', 'thin', 2, [1030, 592, 1376, 592], [584, 535, 796, 535], [286, 444, 286, 516], { apart: true }),
  ],
    walls: { d: [420, 1060, 626, 204, 20], t: [210, 610, 572, 176, 18], m: [28, 362, 474, 128, 12] }, // left, right, floor, eaves, top of the roof
    doors: { d: [['left', 368, 32], ['right', 576, 32]], t: [['left', 326, 32], ['right', 519, 32]], m: [['floor', 70, 28], ['floor', 272, 28]] },
  },
  // the night: a place on the string is the clock, the height of a swing is the number of things done by that hour
  night: { waits: 3, alone: true, frame: { d: [1440, 660], t: [820, 750], m: [390, 1210] }, unit: { d: 5.2, t: 4.6, m: 3.7 }, list: [
    string('long', 'still', [7, 7, 6], [48, 330, 940, 330], [70, 22, 70, 706], [40, 22, 40, 734]),
    string('c1', 'held', 3, [1010, 118, 1480, 118, 1160, 176], [420, 118, 860, 118, 560, 176], [36, 890, 430, 890, 130, 944]),
    string('c2', 'held', 3, [1010, 306, 1480, 306, 1290, 396], [420, 320, 860, 320, 690, 412], [36, 1004, 430, 1004, 270, 1076]),
    string('c3', 'held', 3, [1010, 524, 1480, 524, 1230, 568], [420, 566, 860, 566, 620, 610], [36, 1134, 430, 1134, 190, 1172]),
  ],
    hours: [ // clock, how many things, the side it swings to on a computer
      ['23:40', 0, 1], ['00:35', 5, -1], ['01:50', 31, 1], ['03:15', 19, -1], ['04:30', 12, 1], ['05:50', 3, -1],
    ] },
  memory: { waits: 0, alone: true, frame: { d: [760, 960], t: [820, 900], m: [390, 800] }, list: [
    string('told', 'still', [9, 8, 7], [300, -20, 300, 926], [330, 14, 330, 880], [180, 12, 180, 780]),
  ], knots: { d: [[96, 15], [196, 22], [468, 210], [746, 12], [856, 26]], t: [[80, 14], [176, 20], [438, 196], [704, 11], [812, 24]], m: [[60, 10], [142, 15], [368, 150], [608, 8], [706, 17]] } }, // where on the string, how large
  step1: { waits: 0, alone: true, frame: { d: [380, 330], t: [230, 250], m: [390, 220] }, list: [string('s1', 'loose', [12, 10, 9], [56, 44, 336, 246], [40, 40, 206, 188], [30, 34, 330, 176], { sag: { d: 206, t: 150, m: 140 } })] },
  step2: { waits: 0, alone: true, frame: { d: [440, 330], t: [250, 250], m: [390, 110] }, list: [string('s2', 'still', [12, 10, 9], [24, 44, 410, 44], [14, 40, 232, 40], [20, 34, 352, 34])] },
  step3: { waits: 1, alone: true, frame: { d: [620, 330], t: [340, 250], m: [390, 270] }, list: [string('s3', 'held', [12, 10, 9], [24, 44, 660, 44, 300, 296], [14, 40, 360, 40, 170, 220], [20, 34, 430, 34, 190, 240])] },
  press: { waits: 1, alone: true, frame: { d: [1440, 400], t: [820, 300], m: [390, 760] }, list: [], moments: [0, 112, 210, 350, 490, TOTAL], scale: { d: 1.5, t: 0.92, m: 0.96 }, high: { d: 190, t: 120, m: 74 } },
  cannot: { waits: 1, alone: true, frame: { d: [1312, 300], t: [740, 250], m: [350, 560] }, list: [
    string('slow', 'swing', [8, 7, 6], [10, 40, 380, 40], [8, 30, 220, 30], [8, 24, 240, 24], { shape: [0.5, 0.42, 1, { d: 110, t: 80, m: 70 }] }),
    string('refused', 'held', [8, 7, 6], [470, 40, 840, 40, 700, 134], [264, 30, 476, 30, 400, 96], [8, 196, 240, 196, 160, 250]),
    string('silent', 'cut', [8, 7, 6], [930, 40, 1300, 40], [520, 30, 732, 30], [8, 392, 240, 392], { cut: { d: [1090, 1170], t: [612, 660], m: [106, 156] } }),
  ] },
  last: { waits: 1, alone: true, frame: { d: [1440, 560], t: [820, 500], m: [390, 400] }, list: [string('end', 'held', [44, 36, 24], [40, -30, 1480, -30, 1060, 440], [-60, -30, 880, -30, 500, 390], [-60, -30, 450, -30, 195, 290])] },
}
