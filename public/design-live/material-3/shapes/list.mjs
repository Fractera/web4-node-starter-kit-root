// The one list of the page: its seed, its tones and their roles, its times, and every shape with its form, size, place, number of waves, depth, tone and state.
// A form is ['o', x, y, r] a circle, ['b', x, y, w, h, c] a box or a pill with corners c, ['p', [[x, y] ...], c] corners rounded by c. d is the drawing for a
// computer (1440 units across the window), t for a tablet (820), m for a phone (390). waves is [number, height for d, t, m].
import { palette } from './colour.mjs'

export const SEEDS = [['orchid', 'Orchid', '#D6249F'], ['teal', 'Teal', '#00796B'], ['blue', 'Blue', '#2F5FD8']], SEED = SEEDS[0][2]
// the tones that are used, and nothing else: p is the row of the seed, t the row of the contrasting accent
export const TONES = { p: [6, 10, 20, 30, 40, 48, 60, 72, 80, 84, 88, 95, 98], t: [20, 40, 46, 76, 98] }
export const tones = (seed) => { const q = palette(seed), out = {}; for (const n of TONES.p) out[`p${n}`] = q.P(n); for (const n of TONES.t) out[`t${n}`] = q.T(n); return out }
export const C = tones(SEED)
// the roles, by the names of the system; night is the same roles in the dark scheme
export const ROLES = {
  day: { surface: 'p88', 'surface-bright': 'p95', 'on-surface': 'p10', 'on-surface-variant': 'p30', 'surface-container': 'p84', 'surface-container-highest': 'p72', 'outline-variant': 'p72', primary: 'p48', 'on-primary': 'p98', tertiary: 't46', 'on-tertiary': 't98', 'inverse-surface': 'p10', 'inverse-on-surface': 'p95' },
  night: { surface: 'p6', 'surface-bright': 'p10', 'on-surface': 'p95', 'on-surface-variant': 'p80', 'surface-container': 'p20', 'surface-container-highest': 'p30', 'outline-variant': 'p30', primary: 'p60', 'on-primary': 'p6', tertiary: 't76', 'on-tertiary': 't20', 'inverse-surface': 'p95', 'inverse-on-surface': 'p10' },
}
export const BANDS = [['p98', 'words on what is settled'], ['p95', 'the lighter ground'], ['p88', 'the ground'], ['p84', 'a hill on it'], ['p72', 'lines, shapes that rest'], ['p48', 'what is settled'], ['p30', 'second words'], ['p10', 'words, buttons to install'], ['p6', 'the night'], ['t98', 'words on what waits'], ['t46', 'what waits for you'], ['t76', 'what waits at night']]
// milliseconds: the whole answer, Undo, the fade of the words
export const TIME = { yes: 600, undo: 300, fade: 100 }
export const HERO = { r: 360, amp: 34, n: 12, box: 396 }

// a night of work, true to the clock: [clock, minutes after 23:40, how many things were finished, how far it is from settled]
export const NIGHT = [['23:40', 0, 1, 1], ['00:50', 70, 12, 0.8], ['02:10', 150, 9, 0.6], ['03:30', 230, 5, 0.4], ['05:00', 320, 24, 0.2], ['06:20', 400, 3, 0]]
const hour = ([clock, min, n, depth], i) => ({ id: `h${i}`, clock, n, depth, state: depth ? 'settling' : 'still', tone: 'p60', waves: [10, ...[20, 21, 15.5].map((k) => 0.2 * k * Math.sqrt(n))], d: ['o', 96 + min * 2.02, 190, 20 * Math.sqrt(n)], t: ['o', 130, 40 + min * 2.1, 21 * Math.sqrt(n)], m: ['o', 84, 34 + min * 2, 15.5 * Math.sqrt(n)] })

export const WAITS = { hero: 1, jobs: 2, asks: 1, night: 3, steps: 1, last: 1 } // what is promised to wait, and nothing else does
export const SCENES = {
  hills: { d: [1440, 900], t: [820, 1180], m: [390, 844], list: [
    { id: 'round', state: 'ground', tone: 'p84', d: ['o', 1050, 130, 320], t: ['o', 130, 760, 230], m: ['o', 50, 500, 110] },
    { id: 'square', state: 'ground', tone: 'p95', d: ['b', 640, 540, 620, 560, 180], t: ['b', -60, 800, 940, 600, 180], m: ['b', -40, 480, 470, 500, 90] },
    { id: 'pill', state: 'ground', tone: 'p84', d: ['b', 980, 700, 900, 300, 150], t: ['b', 560, 550, 500, 240, 120], m: ['b', 250, 370, 300, 150, 75] },
  ] },
  // the six lie against one another: each is pushed towards the ones before it until almost nothing is left between them (draw.mjs)
  jobs: { d: [1440, 660], t: [820, 1000], m: [390, 880], push: { d: 'x', t: 'y', m: 'y' }, gap: { d: 6, t: 5, m: 4 }, list: [
    { id: 'reminds', state: 'still', tone: 'p48', d: ['o', 236, 178, 172], t: ['o', 190, 170, 160], m: ['o', 106, 102, 97] },
    { id: 'builds', state: 'still', tone: 'p30', d: ['b', 24, 357, 500, 200, 100], t: ['b', 356, 80, 420, 180, 90], m: ['b', 208, 20, 166, 210, 80] },
    { id: 'writes', state: 'waits', tone: 't46', waves: [16, 24, 22, 13], d: ['b', 0, 34, 380, 330, 130], t: ['b', 390, 200, 370, 320, 125], m: ['b', 22, 240, 236, 226, 84] },
    { id: 'runs', state: 'still', tone: 'p40', d: ['b', 0, 418, 420, 190, 80], t: ['b', 46, 340, 300, 250, 100], m: ['b', 148, 480, 216, 124, 62] },
    { id: 'books', state: 'still', tone: 'p20', d: ['o', 0, 134, 124], t: ['o', 590, 700, 118], m: ['o', 86, 560, 72] },
    { id: 'shops', state: 'waits', tone: 't46', waves: [14, 24, 22, 13], d: ['o', 0, 452, 190], t: ['o', 260, 720, 186], m: ['o', 232, 720, 122] },
  ] },
  asks: { d: [1440, 840], t: [820, 480], m: [390, 290], list: [{ id: 'huge', state: 'waits', tone: 't46', waves: [22, 112, 90, 46], d: ['o', 2290, 420, 1500], t: ['o', 620, 1525, 1425], m: ['o', 297, 746, 690] }] },
  house: { d: [1440, 640], t: [820, 640], m: [390, 640], list: [
    { id: 'wall', state: 'ground', tone: 'p48', d: ['p', [[720, 110], [1010, 280], [1010, 550], [430, 550], [430, 280]], 70], t: ['p', [[410, 80], [550, 190], [550, 560], [270, 560], [270, 190]], 60], m: ['p', [[195, 60], [320, 130], [320, 390], [70, 390], [70, 130]], 46] },
    { id: 'room', state: 'ground', tone: 'p88', d: ['p', [[720, 110], [1010, 280], [1010, 550], [430, 550], [430, 280]], 48], t: ['p', [[410, 80], [550, 190], [550, 560], [270, 560], [270, 190]], 42], m: ['p', [[195, 60], [320, 130], [320, 390], [70, 390], [70, 130]], 34] },
    { id: 'files', state: 'ground', tone: 'p72', d: ['b', 410, 270, 270, 150, 52], t: ['b', 246, 192, 178, 120, 44], m: ['b', 56, 126, 148, 92, 32] },
    { id: 'calendar', state: 'ground', tone: 'p80', d: ['o', 796, 268, 104], t: ['o', 504, 236, 72], m: ['o', 268, 167, 61] },
    { id: 'memory', state: 'ground', tone: 'p80', d: ['b', 420, 436, 380, 136, 68], t: ['b', 246, 332, 290, 116, 58], m: ['b', 60, 236, 196, 86, 43] },
    { id: 'keys', state: 'ground', tone: 'p72', d: ['b', 854, 392, 170, 186, 78], t: ['b', 340, 466, 190, 106, 53], m: ['b', 150, 334, 176, 74, 37] },
    { id: 'telegram', state: 'ground', tone: 'p10', d: ['o', 232, 440, 128], t: ['o', 110, 400, 100], m: ['o', 100, 526, 90] },
    { id: 'claude', state: 'ground', tone: 'p10', d: ['b', 1080, 316, 270, 210, 84], t: ['b', 610, 324, 190, 192, 70], m: ['b', 206, 436, 164, 150, 60] },
    { id: 'inlet', cut: true, state: 'ground', tone: 'p88', d: ['b', 360, 414, 24, 52, 1], t: ['b', 210, 380, 20, 40, 1], m: ['b', 82, 422, 36, 14, 1] },
    { id: 'outlet', cut: true, state: 'ground', tone: 'p88', d: ['b', 1056, 394, 24, 52, 1], t: ['b', 590, 400, 20, 40, 1], m: ['b', 270, 422, 36, 14, 1] },
  ] },
  night: { d: [1440, 490], t: [820, 1200], m: [390, 1304], list: [
    ...NIGHT.map(hour),
    { id: 'mill', state: 'waits', tone: 't76', waves: [16, 14, 14, 11], d: ['b', 1056, 66, 330, 104, 52], t: ['b', 40, 1050, 300, 104, 52], m: ['b', 28, 980, 260, 82, 41] },
    { id: 'barn', state: 'waits', tone: 't76', waves: [14, 14, 14, 11], d: ['b', 1104, 204, 270, 116, 50], t: ['b', 366, 1036, 216, 132, 56], m: ['b', 96, 1090, 262, 86, 36] },
    { id: 'garden', state: 'waits', tone: 't76', waves: [12, 14, 14, 11], d: ['b', 1064, 354, 316, 112, 56], t: ['o', 698, 1100, 84], m: ['b', 36, 1204, 280, 82, 41] },
  ] },
  memory: { d: [800, 690], t: [820, 660], m: [390, 520], list: [
    { id: 'm1', state: 'ground', tone: 'p10', d: ['b', 330, 10, 700, 560, 96], t: ['b', 330, 10, 700, 560, 96], m: ['b', 128, 8, 400, 420, 60] },
    { id: 'm2', state: 'ground', tone: 'p30', d: ['b', 250, 94, 700, 520, 96], t: ['b', 250, 88, 700, 520, 96], m: ['b', 98, 66, 400, 390, 60] },
    { id: 'm3', state: 'ground', tone: 'p48', d: ['b', 170, 178, 700, 480, 96], t: ['b', 170, 166, 700, 480, 96], m: ['b', 68, 124, 400, 360, 60] },
    { id: 'm4', state: 'ground', tone: 'p72', d: ['b', 90, 262, 700, 420, 96], t: ['b', 90, 244, 700, 410, 96], m: ['b', 38, 182, 400, 332, 60] },
    { id: 'm5', state: 'ground', tone: 'p95', d: ['b', 10, 346, 660, 334, 96], t: ['b', 10, 322, 700, 328, 96], m: ['b', 8, 240, 360, 272, 60] },
  ] },
  steps: { d: [1440, 520], t: [820, 980], m: [390, 1180], list: [
    { id: 'one', state: 'settling', tone: 'p48', depth: 1, waves: [12, 34, 32, 24], d: ['o', 252, 262, 210], t: ['o', 230, 236, 200], m: ['o', 188, 196, 162] },
    { id: 'two', state: 'settling', tone: 'p48', depth: 0.35, waves: [12, 34, 32, 24], d: ['o', 730, 262, 210], t: ['o', 588, 490, 200], m: ['o', 202, 562, 162] },
    { id: 'three', state: 'still', tone: 'p48', d: ['o', 1172, 262, 210], t: ['o', 230, 742, 200], m: ['o', 188, 908, 162] },
    { id: 'first', state: 'waits', tone: 't46', waves: [12, 14, 14, 11], d: ['o', 1312, 428, 86], t: ['o', 434, 872, 92], m: ['o', 300, 1076, 76] },
  ] },
  last: { d: [1440, 560], t: [820, 490], m: [390, 330], list: [{ id: 'end', state: 'waits', tone: 't46', waves: [22, 40, 34, 20], d: ['b', -300, 36, 1300, 488, 200], t: ['b', -200, 34, 900, 420, 180], m: ['b', -90, 22, 440, 280, 116] }] },
}
// the windows that are looked at: phones, tablets, computers, on both sides of every width at which the page changes
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 812], [390, 844], [412, 915], [430, 932], [599, 900], [600, 960], [768, 1024], [820, 1180], [839, 1100], [840, 1100], [1024, 768], [1199, 820], [1200, 800], [1280, 720], [1366, 768], [1440, 900], [1599, 900], [1600, 900], [1920, 1080]]
