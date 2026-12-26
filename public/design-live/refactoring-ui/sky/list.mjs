// The one list of the page: every colour, every step of the scales, every balloon. balloons.mjs draws it and refuses what breaks the rule of the page:
// what waits for a yes is held and carries the colour; what has gone is grey; nothing else has a colour.
import { greyOf } from './colour.mjs'

// false: the page as it was in greys. true: with its one colour. Nothing else changes between the two.
export const COLOUR = true

export const GREY = { 50: '#F1F3F5', 100: '#E1E4E8', 200: '#C3C9D0', 300: '#B3BAC3', 400: '#A3ABB5', 500: '#6B7480', 600: '#4B5563', 700: '#2B333D', 900: '#161B21' }
export const RED = { 100: '#FFE1E4', 300: '#FF6B78', 500: '#C8102E', 700: '#950A21', 900: '#4B0512' }
const greys = Object.values(GREY)
export const PALE = Object.fromEntries(Object.entries(RED).map(([k, v]) => [k, greyOf(v, greys)]))
export const WAIT = COLOUR ? RED : PALE

export const SPACE = [4, 8, 16, 24, 32, 48, 64] // the skill's spacing scale
export const EDGE = 20 // the side margin of a phone, the one exception
export const TYPE = [14, 16, 18, 20, 24, 30, 36, 43, 52, 62, 75, 90, 108, 130] // the skill's sizes from 14 to 36, and the same step of about 1.2 above them
export const NEAR = 20 // px, a word on a balloon to its outline
export const CLEAR = 16 // px, a word on the ground to a balloon or a cord that is not its own
export const RING = 16
export const FADE = 120, RISE = 450, SINK = 300, PULL = 6 // ms: the request goes, the balloon goes, it comes back; units: the pull under a mouse
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932], [600, 960], [640, 360], [768, 1024], [820, 1180], [844, 390], [999, 760], [1000, 700], [1089, 800], [1280, 720], [1440, 900], [1920, 1080]]

// A scene: the width and the height of its frame, where its ground lies, and its balloons for a computer (d), a tablet (t) and a phone (m).
// A balloon that is up: [x, y, width, length of its loose cord, size of its words]. One that is held: [x, width, length of its cord, size of its words];
// how high it stands follows from the ground, the ring and the cord. tone is one of the greys. bend: to which side the loose cord hangs.
const up = (id, tone, d, t, m, more = {}) => ({ id, state: 'up', tone, d, t, m, ...more })
const held = (id, d, t, m, more = {}) => ({ id, state: 'held', d, t, m, ...more })

export const SCENES = {
  hero: {
    held: 1, frame: { d: [1440, 900, 820], t: [390, 516, 456], m: [390, 516, 456] }, layers: true,
    list: [
      up('g1', 400, [1292, -70, 300, 90], [292, -74, 150, 40], [292, -74, 150, 40], { bend: -1 }),
      up('g2', 300, [890, -118, 156, 70], [-36, -62, 120, 36], [-36, -62, 120, 36]),
      up('g3', 200, [1370, 452, 108, 70], [334, 318, 52, 26], [334, 318, 52, 26], { bend: -1 }),
      up('g4', 200, [806, 30, 70, 44], [10, 300, 34, 20], [10, 300, 34, 20], { bend: -1 }),
      held('hero', [902, 520, 132, 64], [23.5, 343, 20, 38], [23.5, 343, 20, 38]),
    ],
    rise: { d: 484, t: 318, m: 318 },
  },
  jobs: {
    held: 2, frame: { d: [1440, 832, 800], t: [820, 1072, 1040], m: [390, 1112, 1080] },
    list: [
      up('j1', 300, [64, 210, 250, 110, 24], [566, 96, 240, 70, 22], [186, 240, 190, 26, 18]),
      up('j2', 200, [286, 8, 330, 84, 30], [20, 8, 300, 70, 28], [10, 4, 212, 22, 20], { bend: -1 }),
      up('j3', 400, [474, 420, 215, 90, 22], [334, 322, 204, 60, 20], [12, 296, 164, 16, 17]),
      up('j4', 300, [626, 92, 180, 80, 21], [360, 10, 172, 40, 20], [230, 8, 150, 20, 17]),
      held('j5', [812, 368, 250, 30], [48, 330, 120, 28], [10, 252, 244, 21]),
      held('j6', [1144, 282, 70, 24], [496, 270, 50, 24], [166, 216, 36, 19]),
    ],
  },
  house: {
    held: 0, frame: { d: [1440, 656, 640], t: [820, 616, 600], m: [390, 580, 470] },
    list: [
      up('keys', 400, [424, 252, 112, 60, 22], [336, 306, 110, 50, 20], [132, 268, 98, 40, 18]),
      up('files', 200, [532, 164, 152, 90, 26], [210, 180, 124, 60, 20], [26, 140, 106, 40, 18]),
      up('memory', 300, [690, 116, 186, 90, 30], [332, 66, 160, 40, 22], [127, 48, 126, 26, 18]),
      up('calendar', 200, [860, 266, 172, 80, 24], [466, 210, 146, 60, 20], [230, 166, 136, 40, 18], { bend: -1 }),
    ],
    walls: { d: [400, 1040, 278, 12], t: [200, 620, 206, 10], m: [18, 372, 158, 8] }, // left, right, eaves, top of the roof
    doors: { d: [['left', 470, 30], ['right', 546, 30]], t: [['left', 440, 28], ['right', 500, 28]], m: [['floor', 62, 24], ['floor', 300, 24]] },
    rules: { d: [[288, 485, 124], [1028, 561, 116]], t: [[158, 454, 52], [610, 514, 52]], m: [[74, 458, 52], [312, 458, 52]] },
  },
  hours: {
    held: 3, frame: { d: [1440, 1022, 902], t: [820, 1010, 900], m: [390, 1350, 1220] },
    // minutes in the air by 07:00; the height of the knot over the ground is off + min x step
    climb: { d: [44, 1.5], t: [40, 1.5], m: [142, 2.1] },
    list: [
      up('n1', 700, [40, 0, 204, 70, 19], [8, 0, 174, 50, 17.5], [8, 0, 160, 30, 16], { clock: '00:20' }),
      up('n2', 600, [224, 0, 220, 70, 21], [160, 0, 186, 50, 18], [204, 0, 172, 30, 17], { clock: '01:45', bend: -1 }),
      up('n3', 700, [438, 0, 196, 70, 19], [332, 0, 170, 50, 18], [18, 0, 154, 30, 17], { clock: '02:40' }),
      up('n4', 600, [594, 0, 220, 70, 20], [478, 0, 192, 40, 18], [200, 0, 172, 30, 17], { clock: '04:35' }),
      up('n5', 700, [764, 0, 176, 40, 19], [150, 0, 150, 30, 18], [24, 0, 150, 24, 17], { clock: '06:10' }),
      held('o1', [958, 190, 176, 32], [330, 162, 70, 26], [4, 126, 26, 18]),
      held('o2', [1096, 140, 48, 28], [500, 128, 26, 22], [134, 114, 66, 17]),
      held('o3', [1222, 206, 112, 32], [640, 170, 110, 26], [254, 132, 22, 18]),
    ],
  },
  asks: { held: 1, frame: { d: [1440, 900, 852], t: [820, 640, 600], m: [390, 432, 400] }, list: [held('send', [660, 1240, 48, 160], [130, 900, 40, 130], [-30, 560, 24, 90])] },
  step1: { held: 0, frame: { d: [430, 484, 482], t: [260, 384, 382], m: [390, 64, 62] }, list: [{ id: 's1', state: 'empty', tone: 200, d: [64, 0, 250], t: [32, 0, 170], m: [20, 0, 210] }] },
  step2: { held: 0, frame: { d: [430, 484, 482], t: [220, 384, 382], m: [390, 190, 188] }, list: [{ id: 's2', state: 'filling', tone: 300, d: [32, 0, 190], t: [16, 0, 130], m: [20, 0, 140] }] },
  step3: { held: 1, frame: { d: [580, 484, 482], t: [340, 384, 382], m: [390, 404, 402] }, list: [held('s3', [32, 350, 40, 32], [16, 284, 20, 25], [20, 300, 24, 27])] },
  last: { held: 1, frame: { d: [1440, 920, 816], t: [820, 830, 730], m: [390, 560, 468] }, list: [held('last', [700, 960, 56, 80], [250, 760, 48, 60], [40, 420, 32, 38])] },
}
// The memory: one level cord, and a tag for each thing that has gone. [day, month]; the large one stands at the place it is given.
export const TAGS = {
  older: [['3', 'Nov'], ['12', 'Nov'], ['23', 'Nov'], ['30', 'Nov'], ['4', 'Dec'], ['9', 'Dec']], newer: [['14', 'Dec'], ['16', 'Dec'], ['17', 'Dec'], ['19', 'Dec'], ['20', 'Dec'], ['22', 'Dec'], ['23', 'Dec'], ['24', 'Dec'], ['25', 'Dec']], // before and after the 12 December of the large one
  d: { W: 1440, H: 312, cord: 16, small: 14, before: 5, big: [430, 240, 48], w: [54, 68], h: [76, 120], gap: 8 },
  t: { W: 820, H: 300, cord: 14, small: 6, before: 2, big: [372, 236, 44], w: [50, 60], h: [76, 112], gap: 8 },
  m: { W: 390, H: 382, cord: 12, small: 3, before: 1, big: [202, 330, 32], w: [46, 50], h: [80, 104], gap: 8 },
}
