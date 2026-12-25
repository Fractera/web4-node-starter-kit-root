// Every seat of the page, one line each, and the three competing first screens. seats.mjs draws them and refuses a wrong one.
// seat: [build, x of its middle, width, height, state, options]; state: milk waits, red is yes or runs by itself, open is an outline
// word: [text, size, x, y, held at l m r, the seat or thing it belongs to]     box: [x, y, w, h], room that words of the page take
// d - a computer, 1440 wide; m - a phone, 390 wide

// ---- the first screen, three times. y - the floor; pick - where each chair stands when 1, 2 or 3 is taken: [x, scale, y if not the floor]
// card: [width, height, how far from the middle, size of its words]
export const HEROES = {
  a: {
    name: 'a row on one floor',
    d: { h1: 118, lines: 2, floor: 846, line: true, ask: [1078, 214, 314], text: 560,
      seats: [['wood', 777, 206, 596], ['shell', 1040, 286, 452], ['arm', 1424, 452, 372]], cards: [[146, 128, 0, 21], [176, 122, 0, 22], [150, 128, -66, 21]],
      pick: { 1: [[888, 1.02], [1170, 0.68], [1436, 0.68]], 2: [[1132, 0.64], [872, 1.2], [1392, 0.7]], 3: [[1236, 0.64], [1418, 0.7], [902, 1.1]] } },
    m: { h1: 56, floor: 400, line: true, ask: [20, 0, 350], height: 424,
      seats: [['wood', 14, 158, 278], ['shell', 195, 236, 280], ['arm', 392, 288, 236]], cards: [[118, 88, 0, 18], [150, 88, 0, 18], [150, 88, 0, 18]], front: 2,
      row: [[6, 0.86], [195, 1], [392, 0.8]],
      pick: { 1: [[195, 1], [4, 0.72], [392, 0.8]], 2: [[6, 0.86], [195, 1], [392, 0.8]], 3: [[2, 0.8], [392, 0.72], [195, 1]] } },
  },
  b: {
    name: 'one large chair, two small ones behind it',
    d: { h1: 108, lines: 3, floor: 846, line: true, ask: [48, 690, 560], text: 560,
      seats: [['wood', 1076, 318, 688], ['shell', 1076, 470, 676], ['arm', 1076, 600, 500]], cards: [[214, 176, 0, 30], [280, 176, 0, 32], [280, 176, 0, 32]],
      row: [[742, 0.3], [1076, 1], [1400, 0.32]],
      pick: { 1: [[1076, 1], [742, 0.3], [1400, 0.32]], 2: [[742, 0.3], [1076, 1], [1400, 0.32]], 3: [[720, 0.28], [1424, 0.28], [1076, 1]] } },
    m: { h1: 56, floor: 446, line: true, ask: [20, 0, 350], height: 470,
      seats: [['wood', 195, 190, 330], ['shell', 195, 286, 330], ['arm', 195, 300, 260]], cards: [[140, 108, 0, 21], [190, 100, 0, 22], [170, 100, 0, 21]], front: 2,
      row: [[36, 0.28], [195, 1], [352, 0.26]],
      pick: { 1: [[195, 1], [36, 0.26], [352, 0.26]], 2: [[36, 0.28], [195, 1], [352, 0.26]], 3: [[24, 0.24], [366, 0.24], [195, 1]] } },
  },
  c: {
    name: 'three plans, seen from straight above',
    d: { h1: 108, lines: 3, floor: 846, line: false, ask: [800, 104, 520], text: 560,
      seats: [['plan1', 858, 264, 276, 508], ['plan2', 1052, 336, 336, 862], ['plan3', 1402, 390, 306, 566]], cards: [[176, 120, 0, 23], [196, 120, 0, 23], [176, 124, -74, 23]],
      pick: { 1: [[1060, 1.5, 800], [780, 0.5, 838], [1394, 0.55, 838]], 2: [[780, 0.5, 838], [1070, 1.35, 822], [1400, 0.5, 838]], 3: [[770, 0.46, 838], [1400, 0.46, 838], [1070, 1.3, 800]] } },
    m: { h1: 56, floor: 400, line: false, ask: [20, 0, 350], height: 424,
      seats: [['plan1', 195, 214, 228, 372], ['plan2', 195, 250, 250, 372], ['plan3', 195, 270, 220, 366]], cards: [[150, 92, 0, 19], [168, 92, 0, 19], [150, 92, 0, 19]], front: 2,
      row: [[6, 0.5, 350], [195, 1, 372], [388, 0.5, 350]],
      pick: { 1: [[195, 1, 372], [4, 0.5, 350], [388, 0.5, 350]], 2: [[6, 0.5, 350], [195, 1, 372], [388, 0.5, 350]], 3: [[4, 0.5, 350], [388, 0.46, 350], [195, 1, 366]] } },
  },
}
export const KEPT = 'a'

export const LIST = {
  // six jobs on one floor line that runs through the section: red runs by itself, milk waits for a yes
  jobs: { d: { size: [1440, 420], floor: 396, line: true, w: [248, 296, 236, 246, 190, 224],
    seats: [['stool', 122, 132, 190, 'red', { on: 'clock', job: 1 }], ['bench', 392, 226, 128, 'red', { on: 'shop', job: 2 }], ['swing', 660, 212, 372, 'milk', { on: 'post', job: 3 }], ['deck', 898, 220, 226, 'red', { on: 'board', job: 4, dx: 4, u: 0.86 }], ['saddle', 1106, 150, 232, 'red', { on: 'book', job: 5, dx: 18 }], ['bar', 1314, 142, 300, 'milk', { on: 'bag', job: 6 }]] } },

  // a long bench with a thing for every day
  month: {
    d: { size: [1440, 400], floor: 376, line: false, seats: [['bench', 720, 1560, 118, 'milk', { legs: 7, t: 24, out: true }]], days: { from: 62, to: 1378, first: 1, last: 30, u: 1.34, big: 1.14, room: 190 }, word: ['17 November', 40] },
    m: { size: [390, 290], floor: 270, line: false, seats: [['bench', 195, 470, 86, 'milk', { legs: 4, t: 18, out: true }]], days: { from: 30, to: 360, first: 14, last: 20, u: 1, big: 0.86, room: 128 }, word: ['17 November', 19] },
  },

  // a room at night: a chair, a table, a computer under one lamp, two lines that leave
  room: {
    d: { size: [930, 640], floor: 596, line: true, seats: [['arm', 214, 330, 290, 'milk', {}]], lamp: [540, 60, 176], table: [540, 1.12], lines: [[660, 430, 736, 218], [660, 470, 736, 298]],
      words: { telegram: ['Telegram', 30, 754, 210, 'l', 'line'], claude: ['Claude', 30, 754, 290, 'l', 'line'] } },
    m: { size: [390, 372], floor: 350, line: true, seats: [['arm', 82, 146, 134, 'milk', {}]], lamp: [214, 30, 74], table: [214, 0.5], lines: [[254, 250, 288, 116], [254, 262, 286, 172]],
      words: { telegram: ['Telegram', 16, 302, 100, 'l', 'line'], claude: ['Claude', 16, 302, 160, 'l', 'line'] } },
  },

  // one night: the chair is empty at 23:40 and holds three drafts at 07:00; the light goes over the floor
  night: {
    d: { size: [1440, 460], floor: 330, line: true, seats: [['arm', 230, 340, 292, 'open', {}], ['arm', 1210, 340, 292, 'milk', { on: 'sheets', u: 1.35 }]], hours: { from: 230, to: 1210, start: '23:40', end: '07:00', w: 58, drop: 84 } },
    m: { size: [390, 260], floor: 172, line: true, seats: [['arm', 82, 150, 136, 'open', {}], ['arm', 306, 150, 136, 'milk', { on: 'sheets', u: 0.66 }]], hours: { from: 82, to: 306, start: '23:40', end: '07:00', w: 15, drop: 50 } },
  },

  // four places are taken by what it knows, the fifth is kept free for your yes
  sofa: {
    d: { size: [1440, 520], floor: 496, line: true, seats: [['sofa', 770, 1500, 440, 'milk', { n: 5, free: 1, out: true }]], words: { a: ['habits', 34, 0, 156, 'm', 'seat'], b: ['people', 34, 1, 156, 'm', 'seat'], c: ['priorities', 34, 2, 156, 'm', 'seat'], d: ['context', 34, 3, 156, 'm', 'seat'], yes: ['your yes', 40, 4, 156, 'm', 'seat'] } },
    m: { size: [390, 262], floor: 244, line: true, seats: [['sofa', 218, 480, 214, 'milk', { n: 3, free: 1, out: true }]], words: { a: ['habits', 19, 0, 78, 'm', 'seat'], b: ['people', 19, 1, 78, 'm', 'seat'], yes: ['your yes', 21, 2, 78, 'm', 'seat'] } },
  },

  // beside the table: the three chairs from straight above, taken from draft C
  above: { d: { size: [600, 230], floor: 220, line: false, seats: [['plan1', 90, 150, 158, 'milk', {}], ['plan2', 288, 180, 180, 'milk', {}], ['plan3', 488, 212, 166, 'milk', {}]] } },

  step1: { d: { size: [300, 380], floor: 360, line: true, seats: [['kit', 150, 220, 340, 'milk', { done: 1 }]] } },
  step2: { d: { size: [300, 380], floor: 360, line: true, seats: [['kit', 150, 220, 340, 'milk', { done: 2 }]] } },
  step3: { d: { size: [300, 380], floor: 360, line: true, seats: [['kit', 150, 220, 340, 'red', { done: 3 }]] } },

  stack: { d: { size: [420, 480], floor: 460, line: true, seats: [['stack', 210, 210, 440, 'milk', {}]] } },

  // the sign of a question: an outline waits, an open answer is a full seat
  sign: { d: { size: [40, 40], floor: 38, line: false, seats: [['stool', 20, 34, 30, 'sign', {}]] } },

  last: {
    d: { size: [1440, 640], floor: 616, line: true, seats: [['arm', 720, 1420, 590, 'red', {}]], button: [720, 0, 420, 92] },
    m: { size: [390, 330], floor: 312, line: true, seats: [['arm', 195, 382, 280, 'red', {}]], button: [195, 0, 214, 56] },
  },
}

// the day the memory remembers
export const DAY = { day: 17, month: 11, year: 2026 }
