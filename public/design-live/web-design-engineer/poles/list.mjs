// The one list of everything that is drawn: every barrier, post, road and thing of the page. poles.mjs draws it and refuses a wrong one.
// A barrier: at [x, y] its pivot, ground the foot of the post, len the long arm, tail the short one, t the thickness, a the angle of the long
// arm over the level (minus: it dips), n the red stripes, dir 1 the arm goes right, -1 left, weight [along, across, distance from the pivot],
// up true or false (false: it waits), behind what stands on the road behind it.
export const DAY = { year: 2026, month: 11, day: 12 }
export const NIGHT = { from: 23 + 40 / 60 - 24, to: 7 }

const B = (at, ground, len, tail, t, a, n, dir, weight, up, behind, more = {}) => ({ at, ground, len, tail, t, a, n, dir, weight, up, behind, ...more })

export const LIST = {
  hero: {
    d: {
      size: [1440, 900], open: 78,
      roads: [[[60, 900], [740, 650], [1040, 650], [1075, 900]]], lane: [1025, 545, 567, 900, [[690, 726], [762, 808]]],
      things: [['sheet', 905, 800, 260, 372, 0.72, [0.548, 0.204]]],
      barriers: [B([1170, 625], 872, 2600, 280, 96, -2, 21, -1, [214, 178, 146], false, 'a post', { big: true })],
    },
    m: {
      size: [390, 304], open: 78,
      roads: [[[-16, 304], [58, 206], [238, 206], [256, 304]]],       things: [['sheet', 112, 268, 164, 200, 0.76, [0.425, 0.14]]],
      barriers: [B([284, 184], 298, 420, 110, 40, -2.5, 9, -1, [86, 82, 60], false, 'a post', { big: true })],
    },
  },
  // six barriers on one road; one cell each, the road runs through all of them
  jobs: {
    height: 470, road: [402, 470], widths: [236, 288, 284, 200, 202, 230],
    cells: [
      { x: 130, things: [['clock', 146, 402, 132, 132]], b: B([44, 322], 432, 268, 34, 24, 79, 7, 1, [44, 48, 32], true, 'a clock') },
      { x: 164, things: [['site', 172, 402, 196, 176]], b: B([42, 300], 440, 350, 40, 34, 62, 8, 1, [50, 60, 38], true, 'a site') },
      { x: 138, things: [['sheet', 88, 402, 112, 168, 1], ['bars', 200, 402, 92, 120]], b: B([250, 300], 446, 268, 44, 40, -3, 7, -1, [52, 66, 40], false, 'a post') },
      { x: 112, things: [['board', 118, 402, 112, 148]], b: B([40, 326], 430, 214, 30, 20, 70, 7, 1, [36, 42, 28], true, 'a list') },
      { x: 100, things: [['book', 86, 402, 128, 92]], b: B([176, 316], 436, 246, 36, 28, 55, 7, -1, [44, 52, 34], true, 'a book') },
      { x: 118, things: [['bag', 104, 402, 124, 142]], b: B([194, 326], 444, 192, 46, 46, 3, 5, -1, [46, 74, 42], false, 'a bag') },
    ],
  },
  memory: {
    d: { size: [1440, 300], band: [262, 300], days: [55, 1385, 16, 66, 34, 232], words: { day: ['12 November', 40, 0, 62, 'l'] } },
    m: { size: [390, 220], band: [192, 220], days: [23, 367, 6, 44, 16, 164], words: { day: ['12 November', 24, 0, 46, 'l'] } },
  },
  home: {
    d: {
      size: [930, 580], band: [512, 580], from: -512, iron: 'w',
      house: [462, 512, 256, 330],
      fence: { y: 512, h: 92, w: 16, step: 34, spans: [[-492, 86], [316, 608], [838, 912]] },
      barriers: [B([112, 446], 526, 186, 26, 24, 0, 6, 1, [34, 44, 24], false, 'the house'), B([812, 440], 526, 190, 28, 28, 4, 6, -1, [36, 50, 26], false, 'the house')],
      words: { telegram: ['Telegram', 32, 194, 372, 'm'], claude: ['Claude', 32, 716, 356, 'm'] },
    },
    m: {
      size: [390, 330], band: [292, 330], iron: 'w',
      house: [195, 292, 128, 200],
      fence: { y: 292, h: 50, w: 8, step: 17, spans: [[5, 14], [131, 262], [376, 384]] },
      barriers: [B([30, 256], 300, 90, 13, 14, 0, 5, 1, [18, 26, 13], false, 'the house'), B([360, 252], 300, 88, 14, 16, 4, 5, -1, [18, 28, 13], false, 'the house')],
      words: { telegram: ['Telegram', 18, 61, 206, 'm'], claude: ['Claude', 18, 324, 200, 'm'] },
    },
  },
  night: {
    d: { size: [1440, 330], band: [262, 330], iron: 'w', x: [96, 1256], post: [14, 96], stages: [[0.5, 1], [2.5, 2], [4.5, 3]], paper: [62, 84], done: 3, b: B([1382, 196], 296, 262, 40, 36, 3, 6, -1, [44, 62, 34], false, 'three openings') },
    m: { size: [390, 210], band: [168, 210], iron: 'w', x: [26, 304], post: [6, 54], stages: [[0.5, 1], [2.5, 2], [4.5, 3]], paper: [27, 38], done: 3, b: B([357, 126], 190, 104, 22, 18, 3, 5, -1, [22, 32, 19], false, 'three openings') },
  },
  asks: {
    d: {
      size: [1440, 540], band: [452, 540],
      things: [['bill', 236, 470, 230, 410], ['sheet', 560, 470, 270, 430, 0, [0.77, 0.3]], ['letter', 906, 470, 310, 440]],
      barriers: [B([1218, 306], 514, 1500, 250, 124, -4, 11, -1, [190, 214, 122], false, 'what is paid, posted and sent')],
      words: { paid: ['paid', 46, 236, 112, 'm'], posted: ['posted', 46, 560, 92, 'm'], sent: ['sent', 46, 906, 94, 'm'] },
    },
    m: {
      size: [390, 262], band: [214, 262],
      things: [['bill', 58, 226, 82, 206], ['sheet', 154, 226, 88, 216, 0, [0.74, 0.24]], ['letter', 252, 226, 88, 210]],
      barriers: [B([330, 146], 250, 420, 74, 46, -4, 8, -1, [54, 78, 37], false, 'what is paid, posted and sent')],
      words: { paid: ['paid', 19, 58, 58, 'm'], posted: ['posted', 19, 154, 48, 'm'], sent: ['sent', 19, 252, 54, 'm'] },
    },
  },
  versus: {
    d: { size: [520, 210], barriers: [B([92, 150], 206, 620, 52, 38, 15, 12, 1, [48, 64, 42], true, 'nothing')] },
    m: { size: [390, 132], barriers: [B([66, 94], 130, 420, 34, 24, 14, 10, 1, [32, 44, 28], true, 'nothing')] },
  },
  // the barrier being built: without its weight the pole lies with its end on the road
  step1: {
    d: { size: [400, 330], band: [300, 330], barriers: [B([116, 176], 312, 0, 0, 30, 0, 0, 1, null, null, 'nothing', { only: 'post' })] },
    m: { size: [400, 190], band: [160, 190], barriers: [B([116, 36], 172, 0, 0, 30, 0, 0, 1, null, null, 'nothing', { only: 'post' })] },
  },
  step2: { d: { size: [400, 330], band: [300, 330], barriers: [B([116, 176], 312, 262, 78, 30, -24.9, 8, 1, null, null, 'nothing', { rests: 300 })] } },
  step3: { d: { size: [400, 330], band: [300, 330], barriers: [B([116, 176], 312, 262, 78, 30, 36, 8, 1, [62, 82, 52], true, 'nothing')] } },
  // five dials: the angle is nine degrees for each point
  dials: { size: [270, 262], ground: 250, sizes: [[208, 40, 34], [178, 34, 24], [196, 38, 40], [186, 30, 20], [170, 36, 28]], at: [[62, 214], [58, 196], [64, 200], [60, 204], [66, 206]] },
  // beside the questions, on a wide window only
  tower: { d: { size: [460, 470], barriers: [B([104, 384], 466, 430, 62, 54, 66, 8, 1, [76, 104, 58], true, 'nothing')] } },
  sign: { open: 52, d: { size: [44, 44], barriers: [B([12, 30], 42, 30, 9, 9, 0, 3, 1, [10, 15, 7], false, 'the answer')] } },
  last: {
    d: { size: [1440, 610], iron: '', band: [562, 610], barriers: [B([486, 366], 584, 1120, 560, 112, 14, 11, 1, [380, 150, 250], true, 'nothing', { hang: true, big: true })] },
    m: { size: [390, 262], band: [232, 262], barriers: [B([262, 122], 246, 190, 300, 44, 13, 8, 1, [220, 82, 132], true, 'nothing', { hang: true, big: true })] },
  },
}
