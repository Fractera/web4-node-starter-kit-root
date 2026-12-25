// The one list of parts: number, name, outline, the tree it was moulded in, the bridges that hold it. Everything drawn on the page comes from here.
// `solid` — outlines of plastic, `hole` — what is cut out of them; `size` — the box they lie in. `by` — bridges: the side of the place and
// where along the part they stand (0…1). `out` — broken out already: its place in the frame is empty and the part is used further down.
// `ink` — where the moulded number stands on the part when it is out.
import { box, disc, rp } from './geom.mjs'

const T = (...x) => x.map((v) => ['t', v])
const arrow = (cx, cy, s) => rp([[cx, cy - s, s * 0.1], [cx + s * 0.8, cy - s * 0.18, s * 0.12], [cx + s * 0.52, cy + s * 0.1, s * 0.1], [cx + s * 0.2, cy - s * 0.2, 0], [cx + s * 0.2, cy + s * 0.92, s * 0.12], [cx - s * 0.2, cy + s * 0.92, s * 0.12], [cx - s * 0.2, cy - s * 0.2, 0], [cx - s * 0.52, cy + s * 0.1, s * 0.1], [cx - s * 0.8, cy - s * 0.18, s * 0.12]])
const days = [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => [c, r])).filter(([c, r]) => !(c === 1 && r === 1)).map(([c, r]) => box(25 + c * 38, 76 + r * 32, 26, 20, 5))
const slots = (x, y, w, h, n, step, r = 4) => Array.from({ length: n }, (_, i) => box(x, y + i * step, w, h, r))

export const PARTS = [
  // The first frame: the controls of an assistant. The proportions are those of the shadcn parts (see PARTS-LIST.md).
  { n: 1, name: 'a switch, on', tree: 'kit', size: [226, 130], solid: [box(0, 0, 226, 130, 65)], hole: ['M64 20L152 20A46 46 0 0 0 152 110L64 110A45 45 0 0 1 64 20Z'], by: [...T(0.3, 0.7), ['r', 0.5]] },
  { n: 2, name: 'a round send button', tree: 'kit', size: [176, 176], solid: [disc(88, 88, 88)], hole: [arrow(88, 88, 46)], by: [...T(0.5), ['l', 0.5], ['r', 0.5]] },
  { n: 3, name: 'a speech bubble with a request in it', tree: 'kit', size: [430, 262], solid: [rp([[0, 0, 34], [430, 0, 34], [430, 226, 34], [118, 226, 6], [66, 262, 8], [70, 226, 6], [0, 226, 34]])], hole: [], face: [16, 16, 398, 194, 20], by: [...T(0.2, 0.8), ['r', 0.42]] },
  { n: 4, name: 'a calendar leaf with one day marked', tree: 'kit', size: [190, 214], solid: [box(0, 0, 190, 214, 20)], hole: [disc(56, 34, 11), disc(134, 34, 11), ...days], by: [...T(0.5), ['r', 0.6], ['l', 0.75]] },
  { n: 5, name: 'a slider', tree: 'kit', size: [230, 72], solid: [box(0, 22.5, 230, 27, 13.5), disc(152, 36, 36)], hole: [disc(152, 36, 20)], by: [...T(0.14, 0.66), ['r', 0.5]] },
  { n: 6, name: 'a key', tree: 'kit', size: [244, 112], solid: [disc(56, 56, 56), box(98, 43, 146, 26, 8), box(178, 60, 22, 40, 6), box(216, 60, 22, 30, 6)], hole: [disc(52, 56, 25)], by: [...T(0.23, 0.8), ['r', 0.5]] },
  { n: 7, name: 'a microphone', tree: 'kit', size: [112, 176], solid: [box(30, 0, 52, 104, 26), 'M0 62L16 62A40 40 0 0 0 96 62L112 62A56 56 0 0 1 0 62Z', box(48, 100, 16, 66, 0), box(20, 160, 72, 16, 8)], hole: [], by: [...T(0.5), ['l', 0.4], ['r', 0.4]] },
  { n: 8, name: 'the button Yes', tree: 'kit', size: [340, 130], solid: [box(0, 0, 340, 130, 28)], hole: [], by: T(0.18, 0.82), waits: true },

  // Six jobs, sixteen parts
  { n: 9, name: 'a map pin', tree: 'jobs', out: true, size: [104, 136], solid: ['M10.5 78A52 52 0 1 1 93.5 78L58 131A7.5 7.5 0 0 1 46 131Z'], hole: [disc(52, 50, 22)], by: [...T(0.5), ['l', 0.38]], ink: [52, 100] },
  { n: 10, name: 'a round foot', tree: 'jobs', out: true, size: [150, 34], solid: [box(0, 0, 150, 34, 17)], hole: [], by: T(0.2, 0.8), ink: [30, 23] },
  { n: 11, name: 'a window', tree: 'jobs', out: true, size: [212, 156], solid: [box(0, 0, 212, 156, 14)], hole: [box(14, 40, 184, 102, 6), disc(24, 20, 6), disc(44, 20, 6)], by: [...T(0.25, 0.75), ['r', 0.6]], ink: [186, 26] },
  { n: 12, name: 'an awning', tree: 'jobs', out: true, size: [156, 48], solid: ['M8 0L148 0L156 26A13 13 0 0 1 130 28A13 13 0 0 1 104 28A13 13 0 0 1 78 28A13 13 0 0 1 52 28A13 13 0 0 1 26 28A13 13 0 0 1 0 26Z'], hole: [], by: T(0.3, 0.7), ink: [78, 21] },
  { n: 13, name: 'a door', tree: 'jobs', out: true, size: [48, 60], solid: [box(0, 0, 48, 60, 8)], hole: [disc(37, 34, 4)], by: [...T(0.5), ['l', 0.5]], ink: [18, 27] },
  { n: 14, name: 'a written sheet', tree: 'jobs', out: true, size: [128, 164], solid: [rp([[0, 0, 12], [94, 0, 8], [128, 34, 8], [128, 164, 12], [0, 164, 12]])], hole: slots(20, 44, 88, 11, 3, 24).concat(box(20, 116, 50, 11, 4)), by: [...T(0.3), ['l', 0.3], ['r', 0.6]], ink: [32, 28] },
  { n: 15, name: 'a pencil', tree: 'jobs', out: true, size: [156, 30], solid: [rp([[0, 0, 8], [122, 0, 2], [156, 15, 5], [122, 30, 2], [0, 30, 8]])], hole: [box(20, 0, 5, 30, 0)], by: T(0.3, 0.7), ink: [62, 21] },
  { n: 16, name: 'three bars', tree: 'jobs', out: true, size: [112, 92], solid: [box(0, 74, 112, 18, 6), box(8, 42, 24, 40, 4), box(44, 22, 24, 60, 4), box(80, 0, 24, 82, 4)], hole: [], by: [...T(0.5, 0.82), ['l', 0.9]], ink: [56, 60] },
  { n: 17, name: 'a list on a board', tree: 'jobs', out: true, size: [142, 176], solid: [box(0, 14, 142, 162, 14), box(42, 0, 58, 32, 9)], hole: [1, 2, 3].flatMap((i) => [box(20, 16 + i * 36, 18, 18, 5), box(50, 20 + i * 36, i === 2 ? 50 : 70, 10, 4)]), by: [...T(0.5), ['l', 0.6], ['r', 0.6]], ink: [71, 23] },
  { n: 18, name: 'a tick', tree: 'jobs', out: true, size: [104, 80], solid: [rp([[0, 42, 8], [18, 24, 8], [40, 46, 3], [86, 0, 8], [104, 18, 8], [40, 80, 8]])], hole: [], by: [...T(0.17, 0.83), ['r', 0.24]], ink: [40, 65] },
  { n: 19, name: 'the left half of a book', tree: 'jobs', out: true, size: [112, 120], solid: [rp([[0, 0, 10], [112, 16, 4], [112, 120, 4], [0, 104, 10]])], hole: [rp([[18, 28, 4], [92, 38, 4], [92, 48, 4], [18, 38, 4]]), rp([[18, 50, 4], [92, 60, 4], [92, 70, 4], [18, 60, 4]])], by: [...T(0.3, 0.7), ['l', 0.5]], ink: [30, 90] },
  { n: 20, name: 'the right half of a book', tree: 'jobs', out: true, size: [112, 120], solid: [rp([[0, 16, 4], [112, 0, 10], [112, 104, 10], [0, 120, 4]])], hole: [rp([[20, 38, 4], [94, 28, 4], [94, 38, 4], [20, 48, 4]]), rp([[20, 60, 4], [94, 50, 4], [94, 60, 4], [20, 70, 4]])], by: [...T(0.3, 0.7), ['r', 0.5]], ink: [82, 90] },
  { n: 21, name: 'three stairs', tree: 'jobs', out: true, size: [132, 84], solid: [rp([[0, 56, 5], [44, 56, 2], [44, 28, 5], [88, 28, 2], [88, 0, 5], [132, 0, 5], [132, 84, 6], [0, 84, 6]])], hole: [], by: [...T(0.5, 0.85), ['r', 0.5]], ink: [110, 66] },
  { n: 22, name: 'a basket', tree: 'jobs', out: true, size: [184, 102], solid: [rp([[0, 0, 9], [184, 0, 9], [160, 102, 16], [24, 102, 16]])], hole: [box(42, 38, 14, 44, 6), box(72, 38, 14, 44, 6), box(102, 38, 14, 44, 6), box(132, 38, 14, 44, 6)], by: T(0.25, 0.75), ink: [92, 26] },
  { n: 23, name: 'its handle', tree: 'jobs', out: true, size: [136, 76], solid: ['M0 76L0 68A68 68 0 0 1 136 68L136 76L118 76L118 68A50 50 0 0 0 18 68L18 76Z'], hole: [], by: [...T(0.5), ['l', 0.8], ['r', 0.8]], ink: null },
  { n: 24, name: 'the button Pay, which waits for you', tree: 'jobs', out: true, size: [104, 48], solid: [box(0, 0, 104, 48, 10)], hole: [], by: T(0.25, 0.75), waits: true, ink: null },

  // Memory: one part, out since May
  { n: 25, name: 'a light bulb', tree: 'memory', out: true, size: [150, 226], solid: ['M32 137A75 75 0 1 1 118 137L108 162L42 162Z', box(42, 168, 66, 58, 14), box(46, 156, 58, 20, 0)], hole: [box(42, 182, 66, 6, 0), box(42, 198, 66, 6, 0)], by: [...T(0.5), ['l', 0.33], ['r', 0.33]], ink: [75, 84] },

  // The house: six plates
  { n: 26, name: 'the left half of the roof', tree: 'house', out: true, size: [240, 118], solid: [rp([[0, 118, 6], [240, 0, 4], [240, 118, 4]])], hole: [], by: [['t', 0.9], ['r', 0.6], ['l', 0.93]], word: 'Memory', at: [152, 98], ink: [214, 58] },
  { n: 27, name: 'the right half of the roof', tree: 'house', out: true, size: [240, 118], solid: [rp([[0, 0, 4], [240, 118, 6], [0, 118, 4]])], hole: [], by: [['t', 0.1], ['l', 0.6], ['r', 0.93]], word: 'Files', at: [80, 98], ink: [26, 58] },
  { n: 28, name: 'a wall plate', tree: 'house', out: true, size: [214, 104], solid: [box(0, 0, 214, 104, 6)], hole: [], by: T(0.2, 0.8), word: 'Notes', at: [107, 68], ink: [26, 32] },
  { n: 29, name: 'a wall plate', tree: 'house', out: true, size: [214, 104], solid: [box(0, 0, 214, 104, 6)], hole: [], by: T(0.2, 0.8), word: 'Tasks', at: [107, 68], ink: [26, 32] },
  { n: 30, name: 'a wall plate', tree: 'house', out: true, size: [214, 104], solid: [box(0, 0, 214, 104, 6)], hole: [], by: T(0.2, 0.8), word: 'Passwords', at: [107, 68], ink: [26, 32] },
  { n: 31, name: 'a wall plate', tree: 'house', out: true, size: [214, 104], solid: [box(0, 0, 214, 104, 6)], hole: [], by: T(0.2, 0.8), word: 'Reminders', at: [107, 68], ink: [26, 32] },

  // Said at night, one thing in the morning: a cake in four parts
  { n: 32, name: 'a cake stand', tree: 'night', out: true, size: [270, 66], solid: [box(0, 0, 270, 24, 12), rp([[112, 14, 0], [158, 14, 0], [178, 66, 8], [92, 66, 8]])], hole: [], by: T(0.2, 0.8), ink: [135, 44] },
  { n: 33, name: 'the lower layer', tree: 'night', out: true, size: [216, 84], solid: [box(0, 0, 216, 84, 14)], hole: [24, 58, 92, 126, 160].map((x) => disc(x + 16, 60, 9)), by: T(0.2, 0.8), ink: [108, 32] },
  { n: 34, name: 'the upper layer', tree: 'night', out: true, size: [142, 70], solid: [box(0, 0, 142, 70, 14)], hole: [], by: T(0.25, 0.75), ink: [71, 42] },
  { n: 35, name: 'a candle', tree: 'night', out: true, size: [26, 84], solid: [box(2, 34, 22, 50, 4), 'M13 0L22 15A10.6 10.6 0 1 1 4 15Z', box(11, 22, 4, 16, 0)], hole: [], by: [...T(0.5), ['l', 0.8]], ink: null },

  // Three that never come out by themselves
  { n: 36, name: 'a coin: nothing is paid', tree: 'asks', size: [190, 190], solid: [disc(95, 95, 95)], hole: ['M95 23A72 72 0 0 1 167 95L159 95A64 64 0 0 0 95 31Z', 'M95 167A72 72 0 0 1 23 95L31 95A64 64 0 0 0 95 159Z', box(86, 54, 18, 82, 5)], by: [...T(0.5), ['l', 0.5], ['r', 0.5]] },
  { n: 37, name: 'a megaphone: nothing is posted', tree: 'asks', size: [250, 184], solid: [rp([[0, 56, 16], [82, 56, 2], [200, 0, 10], [200, 158, 10], [82, 104, 2], [0, 104, 16]]), rp([[34, 96, 0], [80, 96, 0], [100, 184, 10], [56, 184, 10]]), box(192, 52, 58, 52, 22)], hole: [box(66, 68, 8, 24, 3)], by: [...T(0.72), ['l', 0.43], ['r', 0.43]] },
  { n: 38, name: 'an envelope: nothing is sent', tree: 'asks', size: [262, 174], solid: [box(0, 0, 262, 174, 18)], hole: [rp([[22, 30, 4], [131, 104, 10], [240, 30, 4], [240, 46, 4], [131, 121, 12], [22, 46, 4]])], by: [...T(0.2, 0.8), ['r', 0.6]] },
]
export const part = (n) => PARTS.find((p) => p.n === n)
