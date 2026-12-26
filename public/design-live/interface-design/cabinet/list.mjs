// The one list of cabinets. Units: 1440 to the width of a computer window (d), 390 to the width of a phone (m); height has a unit of its own, because
// a flat rectangle may be stretched both ways apart. y goes down from the top of the cabinet.
// F: the front line all shut drawers end on. L: the length of a drawer, from its front to its back. side: 'l' opens to the left, 'r' to the right.
// outs: how many drawers are promised to stand out. empty: only the frame.
// drawer: h height · tone one of four browns · reach how far it stands out · state: shut | waits · in: the words on it, tx from its left edge, tw their width
export const NEAR = 28, HOLD = 5, APART = 0.08 // px between a word and a strange drawer · a drawer keeps 1/HOLD of its length inside · neighbours differ in height by this share
export const CARCASE = '#4A2417', INSIDE = '#241009', LABEL = '#F7E9BF', WORN = '#DCC59A', SEAM = '#A9835C', WAITING = '#FF8A3D'
export const FRONTS = { a: '#5B3121', b: '#3E1C11', c: '#663A28', d: '#512A1B' }
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [393, 852], [412, 915], [430, 932], [600, 960], [700, 900], [820, 1180], [1000, 700], [1024, 768], [1089, 700], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]]
export const FADE = 80, HOME = 270, OUT = 200, GIVE = 10, LINE = 250 // ms the words fade, ms the drawer goes home, ms it comes out, units it gives under a mouse, ms until the next line comes
export const NOTES = 58, LIFTED = 27

const s = (h, tone, more = {}) => ({ h, tone, state: 'shut', reach: 0, ...more })
const w = (h, reach, more = {}) => ({ h, reach, state: 'waits', ...more })
// the hours of the night: a drawer is as high as the minutes it took
export const NIGHT = [['00:20', 40, 'n1'], ['01:45', 85, 'n2'], ['02:40', 55, 'n3'], ['04:35', 115, 'n4'], ['06:10', 95, 'n5'], ['07:00', 50, 'n6']]
const tones = ['a', 'b', 'd', 'c', 'b', 'a']
const night = (k, tx, tw) => NIGHT.map(([, m, slot], i) => s(Math.round(m * k), tones[i], { in: slot, tx, tw }))

export const CABINETS = {
  // the first screen
  hero: {
    d: { F: 1064, L: 1280, drawers: [s(122, 'a'), s(258, 'b'), s(72, 'c'), s(152, 'd'), w(188, 1016), s(68, 'b'), s(40, 'a')] },
    m: { F: 354, L: 430, drawers: [s(34, 'a'), w(126, 336), s(58, 'b'), s(26, 'c')] },
  },
  // six jobs, six heights; four have your yes, two wait
  jobs: {
    outs: 2,
    d: { F: 580, L: 920, drawers: [s(104, 'a', { in: 'j1', tx: 28, tw: 800 }), s(158, 'b', { in: 'j2', tx: 28, tw: 800 }), s(88, 'd', { in: 'j3', tx: 28, tw: 800 }), s(182, 'c', { in: 'j4', tx: 28, tw: 800 }), w(226, 532, { in: 'j5', tx: 32, tw: 860 }), w(142, 310, { in: 'j6', tx: 32, tw: 860 })] },
    m: { F: 64, L: 400, drawers: [s(130, 'a', { in: 'j1', tx: 14, tw: 298 }), s(146, 'b', { in: 'j2', tx: 14, tw: 298 }), s(120, 'd', { in: 'j3', tx: 14, tw: 298 }), s(98, 'c', { in: 'j4', tx: 14, tw: 298 }), w(164, 46, { in: 'j5', tx: 14, tw: 330 }), w(138, 26, { in: 'j6', tx: 14, tw: 312 })] },
  },
  // what is yours, inside the outline of a house
  house: {
    outs: 0,
    d: { F: 530, L: 380, y0: 196, drawers: [s(84, 'a', { in: 'files', tx: 28, tw: 320 }), s(142, 'b', { in: 'calendar', tx: 28, tw: 320 }), s(62, 'c', { in: 'memory', tx: 28, tw: 320 }), s(108, 'd', { in: 'keys', tx: 28, tw: 320 })], wall: { x: 440, w: 560, eaves: 168, floor: 624, gaps: [['left', 316, 26], ['right', 470, 26]] } },
    m: { F: 74, L: 242, y0: 88, drawers: [s(50, 'a', { in: 'files', tx: 16, tw: 200 }), s(82, 'b', { in: 'calendar', tx: 16, tw: 200 }), s(42, 'c', { in: 'memory', tx: 16, tw: 200 }), s(62, 'd', { in: 'keys', tx: 16, tw: 200 })], wall: { x: 18, w: 354, eaves: 74, floor: 346, gaps: [['floor', 60, 16], ['floor', 300, 16]] } },
  },
  // it asks first: opens to the right, its back leaves the window at the left
  asks: {
    d: { side: 'r', F: 380, L: 560, drawers: [s(66, 'a'), s(148, 'c'), s(56, 'b'), w(204, 420, { in: 'send', tx: 132, tw: 400 }), s(92, 'd'), s(42, 'b')] },
    m: { side: 'r', F: 66, L: 350, drawers: [s(24, 'a'), s(50, 'c'), s(20, 'b'), w(100, 276, { in: 'send', tx: 66, tw: 270 }), s(36, 'd'), s(18, 'b')] },
  },
  // one long shallow drawer of dated cards on top of two others
  memory: {
    outs: 0,
    d: { F: 48, L: 1520, y0: 92, cards: { from: 20, to: 1390, h: 92 }, drawers: [s(64, 'a'), s(136, 'b'), s(48, 'd')] },
    m: { F: 18, L: 420, y0: 46, cards: { from: 8, to: 372, h: 46 }, drawers: [s(30, 'a'), s(66, 'b'), s(22, 'd')] },
  },
  // one night
  hours: {
    outs: 3,
    d: { F: 800, L: 960, drawers: [...night(1.25, 28, 580), w(110, 500, { in: 'o1', tx: 32, tw: 860 }), w(154, 752, { in: 'o2', tx: 32, tw: 860 }), w(92, 610, { in: 'o3', tx: 32, tw: 860 })] },
    m: { F: 92, L: 420, drawers: [...night(0.96, 12, 270), w(86, 74, { in: 'o1', tx: 14, tw: 330 }), w(112, 52, { in: 'o2', tx: 14, tw: 318 }), w(78, 64, { in: 'o3', tx: 14, tw: 330 })] },
  },
  // three states of one cabinet
  step1: { outs: 0, empty: true, d: { F: 0, L: 320, drawers: [s(64, 'a'), s(118, 'b'), s(46, 'c'), s(82, 'd')] }, m: { F: 0, L: 200, drawers: [s(32, 'a'), s(64, 'b'), s(24, 'c'), s(42, 'd')] } },
  step2: { outs: 0, d: { F: 0, L: 320, drawers: [s(64, 'a'), s(118, 'b'), s(46, 'c'), s(82, 'd')] }, m: { F: 0, L: 200, drawers: [s(32, 'a'), s(64, 'b'), s(24, 'c'), s(42, 'd')] } },
  step3: { d: { F: 250, L: 320, drawers: [s(64, 'a'), w(118, 250, { in: 'first', tx: 22, tw: 280 }), s(46, 'c'), s(82, 'd')] }, m: { F: 154, L: 200, drawers: [s(32, 'a'), w(64, 154, { in: 'first', tx: 12, tw: 180 }), s(24, 'c'), s(42, 'd')] } },
  // the four outputs of the skill
  four: {
    outs: 0,
    d: { F: 620, L: 900, drawers: [s(150, 'b', { in: 'f1', tx: 28, tw: 744 }), s(208, 'a', { in: 'f2', tx: 28, tw: 744 }), s(126, 'd', { in: 'f3', tx: 28, tw: 744 }), s(178, 'c', { in: 'f4', tx: 28, tw: 744 })] },
    m: { F: 18, L: 420, drawers: [s(134, 'b', { in: 'f1', tx: 16, tw: 338 }), s(158, 'a', { in: 'f2', tx: 16, tw: 338 }), s(112, 'd', { in: 'f3', tx: 16, tw: 338 }), s(140, 'c', { in: 'f4', tx: 16, tw: 338 })] },
  },
  // the last one
  last: {
    d: { F: 1316, L: 1600, drawers: [s(96, 'a'), w(330, 1268, { in: 'last', tx: 32, tw: 1200 }), s(262, 'c'), s(54, 'b')] },
    m: { F: 354, L: 430, drawers: [s(28, 'a'), w(206, 336, { in: 'last', tx: 14, tw: 308 }), s(122, 'c'), s(44, 'b')] },
  },
}
