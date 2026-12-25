// The one list of lamps. Units: 1440 to the width of a computer window (d), 390 to the width of a phone (m).
// stand: hung (a cable from above) · floor (a stem on a foot) · arm (a foot, a stem, an arm; a shade hangs from it) · edge (an arm from the edge
// of the window) · bent (two straight pieces and a tilted shade) · none (the shade alone).
// shade: kind and its measures; rt and r are half widths at the top and at the rim, h the height.
// state: lit (a yes has been given) · asks (dark, waits for a yes, its cord hangs free) · rest (dark, nobody is asked).
// cord: dx from the middle of the shade, len, from the rim or from the arm; end: yes (the button) · knob (hangs free) · call (the last button).
// field: how wide the light is where it ends (half width). to: where it ends; «fit»: under the picture, behind words.
export const NEAR = 28
export const INK = '#0A2A26', GROUND = '#7FC8A0', MILK = '#FFF9EC', LIGHT = '#FFE98A'
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [393, 852], [412, 915], [430, 932], [600, 960], [768, 1024], [820, 1180], [1000, 700], [1024, 768], [1089, 700], [1280, 720], [1440, 900], [1728, 1117], [1920, 1080]]

// ---- the first screen: one foot, one stem, one arm, one cord; three shades with their rims on one height
const D = { W: 640, H: 900, stand: 'arm', cx: 260, stem: 600, arm: 92, round: 56, top: 150, foot: 960 }
const M = { W: 390, H: 306, stand: 'arm', cx: 148, stem: 372, arm: 12, round: 22, top: 32, foot: 300, base: 62 }
const cordD = { at: 530, from: 'arm', len: 506, end: 'yes', knob: 44 }, cordM = { at: 317, from: 'arm', len: 138, end: 'yes', knob: 35 }
export const VARIANTS = [
  { id: 'note', name: 'Note', position: 'One line: the words and the question run together', right: 'The same kind of request comes every day and you know it by heart', costs: 'Nothing in it stands out; where it goes is said only after the yes',
    d: { shade: { kind: 'saucer', neck: 15, nh: 204, r: 205, h: 86 }, field: 240 }, m: { shade: { kind: 'saucer', neck: 7, nh: 42, r: 122, h: 36 }, field: 134 } },
  { id: 'poster', name: 'Poster', position: 'One large sentence, the question apart under it', right: 'One request matters and has to be read from across the room', costs: 'Only a short request fits; where it goes is said only after the yes',
    d: { shade: { kind: 'cone', rt: 46, r: 190, h: 290 }, field: 234 }, m: { shade: { kind: 'cone', rt: 26, r: 116, h: 78 }, field: 132 } },
  { id: 'list', name: 'List', position: 'Three short lines: what, where, when', right: 'The yes reaches other people, and the place or the time could be wrong', costs: 'Three things to read before one yes',
    d: { shade: { kind: 'drum', r: 160, h: 290 }, field: 160 }, m: { shade: { kind: 'drum', r: 104, h: 78 }, field: 104 } },
].map((v) => ({ ...v, d: { ...D, ...v.d, to: 900, cord: cordD }, m: { ...M, ...v.m, to: 250, cord: cordM } }))

// the first screen opens with this one: chosen by the main agent of the node in the place of a person, 2026-12-25
export const CHOSEN = 'poster'

// ---- every other lamp of the page
export const LAMPS = {
  // the six jobs
  remind: { state: 'lit', d: { W: 170, H: 214, stand: 'floor', cx: 85, top: 24, shade: { kind: 'cone', rt: 24, r: 56, h: 62 }, field: 74, to: 208, foot: 208, base: 30 }, k: 0.72 },
  sites: { state: 'lit', d: { W: 500, H: 420, stand: 'hung', cx: 250, top: 270, shade: { kind: 'dome', r: 150, h: 150 }, field: 236, to: 'fit' }, m: { W: 390, H: 260, stand: 'hung', cx: 195, top: 150, shade: { kind: 'dome', r: 110, h: 110 }, field: 176, to: 'fit' } },
  posts: { state: 'asks', d: { W: 800, H: 470, stand: 'arm', cx: 662, stem: 74, arm: 26, round: 44, top: 84, shade: { kind: 'cone', rt: 28, r: 118, h: 136 }, foot: 464, base: 74, cord: { dx: 78, len: 104, end: 'knob', knob: 13 } }, m: { W: 350, H: 236, stand: 'arm', cx: 256, stem: 48, arm: 14, round: 22, top: 46, shade: { kind: 'cone', rt: 18, r: 74, h: 84 }, foot: 231, base: 46, cord: { dx: 48, len: 56, end: 'knob', knob: 9 } } },
  projects: { state: 'lit', d: { W: 520, H: 250, stand: 'floor', cx: 260, top: 24, shade: { kind: 'dome', rt: 40, r: 214, h: 78 }, field: 252, to: 244, foot: 244, base: 62 }, k: 0.67 },
  courses: { state: 'lit', d: { W: 400, H: 430, stand: 'floor', cx: 104, top: 24, shade: { kind: 'drum', r: 62, h: 112 }, field: 86, to: 424, foot: 424, base: 44 }, also: { stand: 'floor', cx: 296, top: 206, shade: { kind: 'bell', rt: 18, r: 78, h: 92 }, field: 94, to: 424, foot: 424, base: 36 }, k: 0.44 },
  shops: { state: 'asks', d: { W: 300, H: 1150, stand: 'floor', cx: 150, top: 24, shade: { kind: 'bell', rt: 30, r: 136, h: 210 }, foot: 1144, base: 92, cord: { dx: 98, len: 440, end: 'knob', knob: 15 } }, k: 0.42 },
  // it asks first: a table lamp cut by the edge of the window
  asks: { state: 'asks', d: { W: 900, H: 900, stand: 'floor', cx: 470, top: 24, shade: { kind: 'cone', rt: 130, r: 420, h: 430 }, foot: 894, base: 210, cord: { dx: -330, len: 250, end: 'knob', knob: 24 } }, k: 0.46 },
  // at home: a straight fall of light holds what is yours
  home: { state: 'lit', d: { W: 520, H: 260, stand: 'hung', cx: 260, top: 100, shade: { kind: 'drum', r: 236, h: 160 }, field: 236, to: 'fit' }, m: { W: 290, H: 160, stand: 'hung', cx: 145, top: 70, shade: { kind: 'drum', r: 126, h: 90 }, field: 126, to: 'fit' } },
  // memory: a long arm from the edge of the window, one low shade over the note that was asked for
  memory: { state: 'lit', d: { W: 1440, H: 190, stand: 'edge', cx: 720, arm: 24, round: 44, top: 96, shade: { kind: 'dome', rt: 60, r: 268, h: 94 }, field: 288, to: 'fit' }, m: { W: 390, H: 130, stand: 'edge', cx: 195, arm: 12, round: 24, top: 62, shade: { kind: 'dome', rt: 40, r: 162, h: 68 }, field: 177, to: 'fit' } },
  // seven in the morning: three openings wait
  open1: { state: 'asks', night: true, d: { W: 220, H: 270, stand: 'rule', cx: 96, top: 64, shade: { kind: 'cone', rt: 20, r: 84, h: 104 }, cord: { dx: 58, len: 76, end: 'knob', knob: 11 } }, k: 0.5 },
  open2: { state: 'asks', night: true, d: { W: 260, H: 360, stand: 'rule', cx: 118, top: 146, shade: { kind: 'dome', r: 108, h: 108 }, cord: { dx: 72, len: 80, end: 'knob', knob: 11 } }, k: 0.42 },
  open3: { state: 'asks', night: true, d: { W: 200, H: 310, stand: 'rule', cx: 74, top: 90, shade: { kind: 'drum', r: 58, h: 126 }, cord: { dx: 36, len: 70, end: 'knob', knob: 11 } }, k: 0.5 },
  // three steps: the foot, the shade, the light
  foot: { state: 'rest', bare: true, d: { W: 330, H: 440, stand: 'floor', cx: 165, top: 26, shade: { kind: 'bell', rt: 34, r: 124, h: 150 }, foot: 434, base: 76 }, k: 0.42 },
  shade: { state: 'asks', d: { W: 330, H: 440, stand: 'floor', cx: 165, top: 26, shade: { kind: 'bell', rt: 34, r: 124, h: 150 }, foot: 434, base: 76, cord: { dx: 84, len: 96, end: 'knob', knob: 12 } }, k: 0.42 },
  light: { state: 'lit', d: { W: 330, H: 440, stand: 'floor', cx: 165, top: 26, shade: { kind: 'bell', rt: 34, r: 124, h: 150 }, field: 156, to: 434, foot: 434, base: 76 }, k: 0.42 },
  // beside the table and beside the questions: nobody is asked anything here
  table: { state: 'rest', d: { W: 340, H: 300, stand: 'floor', cx: 170, top: 24, shade: { kind: 'drum', r: 150, h: 72 }, foot: 294, base: 70 }, k: 0.62 },
  bent: { state: 'rest', d: { W: 380, H: 400, stand: 'bent', foot: 394, base: 66, at: [96, 394], knee: [44, 214], neck: [214, 74], turn: -38, shade: { kind: 'cone', rt: 26, r: 84, h: 96 } }, k: 0.5 },
  // the last one: the shade alone, as wide as the window
  last: { state: 'lit', d: { W: 1440, H: 300, stand: 'hung', cx: 720, top: 40, shade: { kind: 'dome', rt: 200, r: 700, h: 260 }, field: 719, to: 'fit', cord: { dx: 470, len: 210, end: 'call', knob: 130 } }, m: { W: 390, H: 130, stand: 'hung', cx: 195, top: 34, shade: { kind: 'dome', rt: 64, r: 186, h: 96 }, field: 194, to: 'fit', cord: { dx: 92, len: 74, end: 'call', knob: 80 } } },
}

// the night: eight windows, one light that moves pane by pane; at seven it is out, because the rest is up to you
export const HOURS = ['23:40', '00:40', '01:40', '02:40', '03:40', '04:40', '05:40', '06:40', '07:00']
export const NOTES = [
  ['3 March', 'The boiler was serviced.', 'a photo of the receipt'],
  ['22 May', 'Leo is allergic to nuts.', 'your message'],
  ['14 October', 'The spare key is with Olga, flat 12.', 'your voice note'],
  ['9 November', 'The passport runs out in June.', 'a PDF'],
  ['30 November', 'Mum wants the blue one.', 'your message'],
]
export const OPENED = 2
