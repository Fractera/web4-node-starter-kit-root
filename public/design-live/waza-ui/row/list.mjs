// The one list of rows. Units: 1440 to the width of a computer window (d), 390 to the width of a phone (m). x and thickness run to the right,
// height goes up from the ground line; `g` lifts the ground of a plate (only the frame of a phone uses it).
// state: stands · leans (on the next plate) · lies (flat, the end of a run) · touches (the moment it meets a next plate that still stands)
//        · waits (stands, raspberry, asks for your yes) · pulled (lifted straight up out of its row, one note)
// run: plates that belong together; after a fallen plate of a run nothing stands unless it waits. w: the word on it, s its size, slot: longer words.
export const NEAR = 28
export const GROUND = '#5CCFC6', INK = '#17123A', MILK = '#FFFBF0', WAITS = '#B3124F'
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [393, 852], [412, 915], [430, 932], [600, 960], [700, 900], [820, 1180], [1000, 700], [1024, 768], [1089, 700], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]]
export const GO = 700, UP = 340, TIP = 2 // ms down, ms up, degrees the first plate tips under a mouse
export const REMINDERS = 5, NOTES = 47, PULLED = 9, NIGHT = 8

const p = (x, t, h, r, state, more = {}) => ({ x, t, h, r, state, ...more })
const chain = (list) => list.map(([x, t, h, r], i) => p(x, t, h, r, i === list.length - 1 ? 'lies' : 'leans', { run: 'a' }))
// one plate for a dated note: uneven thickness and height, but always the same ones
const wave = (i) => (Math.sin(i * 2.3) + Math.sin(i * 0.71 + 1)) / 2
const notes = (from, to, h, r, up) => { const step = (to - from) / NOTES; return Array.from({ length: NOTES }, (_, i) => p(+(from + i * step).toFixed(2), +(step * (i === PULLED ? 0.98 : 0.6 + 0.09 * wave(i + 5))).toFixed(2), Math.round(h * (0.84 + 0.16 * wave(i))), r, i === PULLED ? 'pulled' : 'stands', i === PULLED ? { up } : {})) }

export const ROWS = {
  // the first screen: your yes and five reminders. Drawn standing, gone over after «Yes»
  hero: {
    d: { W: 1440, H: 366, plates: [p(592, 156, 366, 7, 'waits', { button: true, s: 74 }), p(776, 98, 330, 6, 'stands'), p(898, 84, 338, 5, 'stands'), p(1006, 70, 326, 4, 'stands'), p(1102, 108, 340, 7, 'stands'), p(1236, 76, 332, 5, 'stands')] },
    m: { W: 390, H: 186, plates: [p(18, 90, 186, 5, 'waits', { button: true, s: 42 }), p(119, 38, 158, 3, 'stands'), p(168, 34, 163, 4, 'stands'), p(212, 28, 155, 2, 'stands'), p(250, 42, 164, 3, 'stands'), p(303, 28, 158, 2, 'stands')] },
  },
  // six jobs: four have your yes and have gone over, two wait
  jobs: {
    d: { W: 1440, H: 392, plates: [...chain([[48, 62, 384, 5], [232, 132, 252, 8], [450, 46, 330, 3], [612, 82, 236, 6]]), p(1000, 172, 392, 8, 'waits', { run: 'a', w: 'Post', s: 70 }), p(1226, 132, 374, 6, 'waits', { run: 'a', w: 'Pay', s: 60 })] },
  },
  done: { m: { W: 390, H: 152, plates: chain([[18, 26, 150, 3], [84, 50, 100, 5], [176, 20, 132, 2], [236, 34, 96, 4]]) } },
  wait: { m: { W: 390, H: 170, plates: [p(18, 104, 168, 5, 'waits', { w: 'Post', s: 42 }), p(204, 84, 158, 4, 'waits', { w: 'Pay', s: 36 })] } },
  // a long close row: one thin plate to a note, one pulled up
  memory: {
    d: { W: 1440, H: 400, plates: notes(20, 1430, 176, 3, 190) },
    m: { W: 390, H: 226, plates: notes(6, 387, 96, 1, 112) },
  },
  // what is yours stands in one low frame; what falls outside stops short of it
  home: {
    d: { W: 1440, H: 304, frame: [560, 0, 590, 302], rules: [[502, 96, 58, 0], [1150, 96, 58, 0]], plates: [...chain([[-26, 42, 196, 4], [70, 30, 158, 3], [148, 46, 104, 5]]),
      p(352, 150, 176, 5, 'stands', { w: 'Telegram', s: 33 }), p(584, 112, 226, 4, 'stands', { w: 'Files', s: 36, inside: true }), p(716, 150, 262, 7, 'stands', { w: 'Calendar', s: 33, inside: true }), p(886, 138, 206, 5, 'stands', { w: 'Memory', s: 34, inside: true }), p(1044, 82, 244, 4, 'stands', { w: 'Keys', s: 32, inside: true }),
      p(1208, 134, 152, 6, 'stands', { w: 'Claude', s: 34 })] },
    m: { W: 390, H: 316, frame: [18, 134, 354, 180], rules: [[108, 84, 0, 50], [282, 74, 0, 60]], plates: [
      p(56, 104, 84, 4, 'stands', { w: 'Telegram', s: 20 }), p(32, 66, 132, 3, 'stands', { w: 'Files', s: 20, g: 134, inside: true }), p(110, 88, 158, 5, 'stands', { w: 'Calendar', s: 19, g: 134, inside: true }), p(210, 82, 118, 4, 'stands', { w: 'Memory', s: 19, g: 134, inside: true }), p(304, 56, 144, 3, 'stands', { w: 'Keys', s: 19, g: 134, inside: true }),
      p(236, 92, 74, 5, 'stands', { w: 'Claude', s: 20 })] },
  },
  asks: {
    d: { W: 1440, H: 540, plates: [p(716, 154, 520, 6, 'waits', { w: 'Send', s: 58 }), p(930, 256, 536, 10, 'waits', { w: 'Post', s: 100 }), p(1246, 126, 506, 5, 'waits', { w: 'Pay', s: 58 })] },
    m: { W: 390, H: 212, plates: [p(18, 86, 202, 4, 'waits', { w: 'Send', s: 34 }), p(124, 156, 210, 6, 'waits', { w: 'Post', s: 58 }), p(300, 72, 196, 4, 'waits', { w: 'Pay', s: 32 })] },
  },
  // one night: a plate an hour from 23:40, three openings at seven
  hours: {
    d: { W: 1440, H: 344, plates: [...chain([[48, 30, 236, 3], [126, 38, 262, 4], [206, 28, 214, 3], [284, 42, 250, 5], [364, 32, 226, 3], [442, 36, 268, 4], [520, 30, 232, 3], [596, 42, 208, 5]]),
      p(904, 156, 262, 6, 'waits', { run: 'a', slot: 'o1' }), p(1076, 156, 342, 6, 'waits', { run: 'a', slot: 'o2' }), p(1248, 144, 296, 6, 'waits', { run: 'a', slot: 'o3' })] },
  },
  night: { m: { W: 390, H: 118, plates: chain([[18, 13, 100, 2], [51, 16, 112, 2], [86, 12, 92, 2], [119, 18, 106, 3], [154, 13, 96, 2], [187, 15, 114, 2], [221, 12, 100, 2], [253, 18, 88, 3]]) } },
  seven: { m: { W: 390, H: 186, plates: [p(18, 110, 146, 5, 'waits', { slot: 'o1' }), p(140, 110, 184, 5, 'waits', { slot: 'o2' }), p(262, 110, 162, 5, 'waits', { slot: 'o3' })] } },
  // set up, touched, gone over
  steps: {
    d: { W: 1440, H: 364, plates: [p(48, 62, 236, 5, 'stands', { run: 'a' }), p(172, 42, 180, 3, 'stands', { run: 'a' }), p(476, 74, 298, 6, 'touches', { run: 'b' }), p(640, 50, 228, 4, 'stands', { run: 'b', touched: true }), p(916, 88, 362, 7, 'leans', { run: 'c' }), p(1108, 58, 232, 5, 'lies', { run: 'c' })] },
  },
  step1: { m: { W: 390, H: 96, plates: [p(18, 24, 94, 2, 'stands', { run: 'a' }), p(66, 16, 72, 2, 'stands', { run: 'a' })] } },
  step2: { m: { W: 390, H: 112, plates: [p(18, 28, 110, 3, 'touches', { run: 'a' }), p(82, 18, 84, 2, 'stands', { run: 'a', touched: true })] } },
  step3: { m: { W: 390, H: 124, plates: [p(18, 30, 122, 3, 'leans', { run: 'a' }), p(76, 18, 62, 2, 'lies', { run: 'a' })] } },
  // the five questions of the skill, answered; on a narrow window page.css lays them one on another
  five: {
    d: { W: 1440, H: 470, plates: [p(48, 236, 446, 6, 'stands', { slot: 'q1' }), p(306, 306, 428, 8, 'stands', { slot: 'q2' }), p(640, 228, 468, 5, 'stands', { slot: 'q3' }), p(892, 284, 438, 7, 'stands', { slot: 'q4' }), p(1200, 192, 456, 5, 'stands', { slot: 'q5' })] },
  },
  // the first plate, seen from near
  last: {
    d: { W: 1440, H: 860, plates: [p(752, 520, 856, 20, 'waits', { slot: 'go' }), p(1384, 220, 700, 16, 'stands')] },
    m: { W: 390, H: 520, plates: [p(18, 312, 516, 12, 'waits', { slot: 'go' }), p(364, 130, 420, 10, 'stands')] },
  },
}
