// The one list of boards. Units: 1440 to the width of a computer window (d), 390 to the width of a phone (m).
// plate: [x, y, w, h] of the board itself; a side that lies outside the picture is cut by the window on purpose. Several plates: `plates`.
// piece: kind, at [x, y, w, h] of its HOLE; state: in (seated, milk) · up (lifted by `up` units, vermilion, waits for you) · none (an empty hole;
// `told` says where the page speaks of it) · out (no hole on this board; `why` says so, drawn dark).
// t: the word on it, s its size. Longer words come from page.html by {{slot}} and are placed by `box` [x, y, w] inside the hole.
export const NEAR = 28, EDGE = 12
export const GROUND = '#D3DB8E', INK = '#2B1426', BOARD = '#8C9440', WALL = '#565C22', MILK = '#FFFBEA', WAITS = '#D4371A'
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [393, 852], [412, 915], [430, 932], [600, 960], [700, 900], [820, 1180], [1000, 700], [1024, 768], [1089, 700], [1280, 720], [1440, 900], [1728, 1117], [1920, 1080]]
export const DIALS = { energy: 3, rhythm: 3, motion: 1 }

const p = (id, kind, at, state, more = {}) => ({ id, kind, at, state, ...more })

export const BOARDS = {
  // ---- the first screen: three words of a prepared post are in, the last hole is your yes
  hero: {
    d: { W: 700, H: 900, free: [298, 790], plates: [[0, 72, 760, 890]], pieces: [
      p('what', 'bar', [40, 322, 372, 112], 'in', { t: 'Flea market', s: 50 }),
      p('when', 'half', [72, 462, 312, 156], 'in', { t: 'Saturday', s: 47 }),
      p('where', 'wedge', [40, 646, 372, 124], 'in', { t: 'Old harbour', s: 47 }),
      p('yes', 'drop', [440, 480, 232, 272], 'up', { up: 156, button: true })] },
    m: { W: 390, H: 446, free: [156, 374], plates: [[14, 0, 420, 446]], pieces: [
      p('what', 'bar', [34, 196, 190, 58], 'in', { t: 'Flea market', s: 27 }),
      p('when', 'half', [36, 278, 164, 82], 'in', { t: 'Saturday', s: 25 }),
      p('where', 'wedge', [222, 280, 152, 80], 'in', { t: 'Old harbour', s: 23 }),
      p('yes', 'drop', [244, 104, 128, 150.07], 'up', { up: 86, button: true })] },
  },
  // ---- six jobs on one long board that runs through the window
  jobs: {
    d: { W: 1440, H: 440, plates: [[-40, 140, 1520, 300]], pieces: [
      p('remind', 'half', [48, 316, 196, 98], 'in', { t: 'Remind', s: 34 }),
      p('sites', 'bridge', [276, 196, 276, 218], 'in', { t: 'Build', s: 62 }),
      p('posts', 'drop', [584, 214, 172, 200], 'up', { up: 146, t: 'Post', s: 46 }),
      p('projects', 'stair', [788, 226, 200, 188], 'in', { t: 'Run', s: 46 }),
      p('courses', 'sail', [1020, 270, 156, 144], 'in', { t: 'Teach', s: 34 }),
      p('shops', 'notch', [1208, 200, 204, 214], 'up', { up: 140, t: 'Pay', s: 46 })] },
  },
  // the same six on a phone: one slice of the board to a job, the strip of wood is drawn by page.css
  remind: { m: { W: 116, H: 132, strip: true, pieces: [p('remind', 'half', [14, 42, 88, 44], 'in', { t: 'Remind', s: 17 })] } },
  sites: { m: { W: 116, H: 132, strip: true, pieces: [p('sites', 'bridge', [14, 26, 88, 80], 'in', { t: 'Build', s: 23 })] } },
  posts: { m: { W: 116, H: 142, strip: true, pieces: [p('posts', 'drop', [18, 40, 80, 93], 'up', { up: 32, t: 'Post', s: 22 })] } },
  projects: { m: { W: 116, H: 132, strip: true, pieces: [p('projects', 'stair', [14, 24, 88, 82], 'in', { t: 'Run', s: 20 })] } },
  courses: { m: { W: 116, H: 132, strip: true, pieces: [p('courses', 'sail', [16, 26, 86, 80], 'in', { t: 'Teach', s: 18 })] } },
  shops: { m: { W: 116, H: 142, strip: true, pieces: [p('shops', 'notch', [14, 42, 88, 88], 'up', { up: 32, t: 'Pay', s: 20 })] } },
  // ---- it asks first: the section itself is the board
  asks: {
    d: { W: 680, H: 660, strip: true, pieces: [
      p('send', 'bar', [292, 150, 340, 140], 'up', { up: 92, t: 'Send', s: 64 }),
      p('post', 'drop', [28, 270, 224, 262], 'up', { up: 150, t: 'Post', s: 62 }),
      p('pay', 'notch', [330, 420, 232, 212], 'up', { up: 104, t: 'Pay', s: 56 })] },
    m: { W: 390, H: 336, strip: true, pieces: [
      p('send', 'bar', [164, 74, 196, 74], 'up', { up: 46, t: 'Send', s: 34 }),
      p('post', 'drop', [20, 114, 122, 143], 'up', { up: 84, t: 'Post', s: 34 }),
      p('pay', 'notch', [184, 214, 130, 110], 'up', { up: 52, t: 'Pay', s: 30 })] },
  },
  // ---- one hole to a note, one note set large
  memory: {
    d: { W: 1440, H: 368, plates: [[-40, 0, 1520, 368]], pieces: [
      p('n0', 'tab', [40, 108, 206, 224], 'in', { box: [22, 48, 170] }),
      p('n1', 'wedge', [274, 40, 216, 292], 'in', { box: [22, 118, 180] }),
      p('n2', 'bar', [518, 36, 470, 296], 'in', { box: [40, 40, 370] }),
      p('n3', 'notch', [1016, 66, 192, 266], 'in', { box: [22, 80, 160] }),
      p('n4', 'leaf', [1236, 70, 172, 262], 'in', { box: [24, 56, 138] })] },
    m: { W: 390, H: 524, plates: [[-40, 0, 470, 524]], pieces: [
      p('n2', 'bar', [20, 20, 350, 154], 'in', { box: [20, 18, 262] }),
      p('n0', 'tab', [20, 192, 156, 140], 'in', { box: [14, 26, 132] }),
      p('n1', 'wedge', [194, 178, 176, 154], 'in', { box: [14, 63, 150] }),
      p('n3', 'notch', [20, 350, 190, 154], 'in', { box: [14, 50, 164] }),
      p('n4', 'leaf', [228, 350, 142, 154], 'in', { box: [18, 28, 110] })] },
  },
  // ---- what is yours lies in one board; Telegram and Claude lie outside its edge, each on one thin rule
  home: {
    d: { W: 1440, H: 480, plates: [[392, 0, 656, 480]], rules: [[298, 240, 392, 240], [1048, 240, 1142, 240]], pieces: [
      p('files', 'bridge', [424, 32, 280, 196], 'in', { t: 'Files', s: 66 }),
      p('calendar', 'tab', [732, 32, 284, 178], 'in', { t: 'Calendar', s: 52 }),
      p('memory', 'half', [424, 268, 350, 175], 'in', { t: 'Memory', s: 66 }),
      p('keys', 'cross', [802, 238, 214, 208], 'in', { t: 'Keys', s: 52 }),
      p('telegram', 'leaf', [48, 165, 250, 150], 'out', { t: 'Telegram', s: 46, why: 'it gets what you send in the chat' }),
      p('claude', 'sail', [1142, 165, 250, 150], 'out', { t: 'Claude', s: 50, why: 'it receives what a task needs' })] },
    m: { W: 390, H: 560, plates: [[20, 122, 350, 316]], rules: [[195, 88, 195, 122], [195, 438, 195, 472]], pieces: [
      p('files', 'bridge', [38, 140, 156, 130], 'in', { t: 'Files', s: 37 }),
      p('calendar', 'tab', [212, 140, 140, 116], 'in', { t: 'Calendar', s: 26 }),
      p('memory', 'half', [38, 326, 188, 94], 'in', { t: 'Memory', s: 35 }),
      p('keys', 'cross', [240, 290, 112, 124], 'in', { t: 'Keys', s: 28 }),
      p('telegram', 'leaf', [105, 8, 180, 80], 'out', { t: 'Telegram', s: 31, why: 'it gets what you send in the chat' }),
      p('claude', 'sail', [115, 472, 160, 80], 'out', { t: 'Claude', s: 32, why: 'it receives what a task needs' })] },
  },
  // ---- one night: a hole is filled every hour
  hours: {
    d: { W: 1440, H: 236, plates: [[-40, 0, 1520, 236]], pieces: [
      p('h0', 'half', [30, 116, 176, 88], 'in', { t: '23:40', s: 38 }), p('h1', 'stair', [234, 40, 162, 164], 'in', { t: '00:00', s: 34 }), p('h2', 'bar', [424, 108, 176, 96], 'in', { t: '01:00', s: 38 }), p('h3', 'drop', [628, 36, 143, 168], 'in', { t: '02:00', s: 36 }),
      p('h4', 'wedge', [799, 72, 160, 132], 'in', { t: '03:00', s: 38 }), p('h5', 'bridge', [987, 60, 148, 144], 'in', { t: '04:00', s: 38 }), p('h6', 'tab', [1163, 92, 120, 112], 'in', { t: '05:00', s: 34 }), p('h7', 'leaf', [1311, 56, 104, 148], 'in', { t: '06:00', s: 32 })] },
    m: { W: 390, H: 224, plates: [[-40, 0, 470, 224]], pieces: [
      p('h0', 'half', [16, 53, 90, 45], 'in', { t: '23:40', s: 20 }), p('h1', 'stair', [122, 16, 80, 82], 'in', { t: '00:00', s: 18 }), p('h2', 'bar', [218, 44, 82, 54], 'in', { t: '01:00', s: 20 }), p('h3', 'drop', [316, 28, 60, 70], 'in', { t: '02:00', s: 17 }),
      p('h4', 'wedge', [16, 134, 92, 74], 'in', { t: '03:00', s: 21 }), p('h5', 'bridge', [124, 126, 84, 82], 'in', { t: '04:00', s: 21 }), p('h6', 'tab', [224, 146, 66, 62], 'in', { t: '05:00', s: 18 }), p('h7', 'leaf', [306, 118, 68, 90], 'in', { t: '06:00', s: 19 })] },
  },
  // and at seven three openings wait
  seven: {
    d: { W: 1440, H: 420, plates: [[-40, 96, 1520, 324]], words: [{ t: '07:00', x: 48, y: 300, s: 100 }], pieces: [
      p('o1', 'bar', [330, 200, 344, 176], 'up', { up: 128, box: [26, 32, 250] }),
      p('o2', 'leaf', [708, 200, 330, 176], 'up', { up: 128, box: [44, 34, 262] }),
      p('o3', 'wedge', [1072, 176, 336, 200], 'up', { up: 128, box: [28, 94, 290] })] },
    m: { W: 390, H: 528, plates: [[-40, 0, 470, 528]], words: [{ t: '07:00', x: 20, y: 44, s: 48 }], pieces: [
      p('o1', 'bar', [20, 122, 330, 96], 'up', { up: 34, box: [18, 24, 262] }),
      p('o2', 'leaf', [52, 272, 318, 92], 'up', { up: 34, box: [28, 22, 262] }),
      p('o3', 'wedge', [20, 408, 330, 104], 'up', { up: 30, box: [18, 50, 296] })] },
  },
  // ---- one hole three times: the board, the piece above it, the piece in it
  ...Object.fromEntries([['step1', 'none'], ['step2', 'up'], ['step3', 'in']].map(([id, state]) => [id, { d: { W: 420, H: 350, plates: [[0, 86, 420, 264]], pieces: [p('step', 'stair', [78, 124, 264, 188], state, { up: 104, told: 'the heading «Install.» under it' })] } }])),
  // ---- the comparison: yours has a hole here, theirs lies on another board
  versus: {
    d: { W: 520, H: 236, plates: [[0, 0, 292, 236]], pieces: [
      p('yours', 'leaf', [34, 36, 224, 164], 'in', { t: 'Yours', s: 58 }),
      p('theirs', 'half', [324, 136, 196, 98], 'out', { t: 'Theirs', s: 40, why: 'its hole is in the cloud of a company' })] },
  },
  // ---- the dials of the skill: three boards of three holes, as many filled as were declared
  dials: {
    d: { W: 620, H: 520, plates: [[0, 0, 620, 156], [0, 182, 620, 156], [0, 364, 620, 156]], words: [{ t: 'Energy', x: 28, y: 78, s: 44 }, { t: 'Rhythm', x: 28, y: 260, s: 44 }, { t: 'Motion', x: 28, y: 442, s: 44 }], pieces: [
      ...row('energy', 0, ['half', 'cross', 'tab']), ...row('rhythm', 182, ['bridge', 'drop', 'stair']), ...row('motion', 364, ['wedge', 'leaf', 'sail'])] },
  },
  // ---- pieces that were thrown out of this page
  thrown1: { d: { W: 250, H: 130, pieces: [p('t1', 'tab', [0, 8, 240, 118], 'out', { t: '9:00', s: 54, why: 'thrown out' })] } },
  thrown2: { d: { W: 250, H: 130, pieces: [p('t2', 'bar', [0, 18, 244, 98], 'out', { t: 'Labels', s: 46, why: 'thrown out' })] } },
  thrown3: { d: { W: 250, H: 130, pieces: [p('t3', 'wedge', [0, 0, 226, 126], 'out', { t: 'Arrows', s: 44, why: 'thrown out' })] } },
  // ---- a question: its hole is empty while it is shut and filled when it is open
  shut: { d: { W: 88, H: 54, px: 1, plates: [[0, 0, 88, 54]], pieces: [p('q', 'bar', [15, 13, 58, 28], 'none', { told: 'the question beside it' })] } },
  answered: { d: { W: 88, H: 54, px: 1, plates: [[0, 0, 88, 54]], pieces: [p('q', 'bar', [15, 13, 58, 28], 'in')] } },
  // ---- the last hole, seen from near
  last: {
    d: { W: 1440, H: 1010, plates: [[-40, 316, 1520, 694]], pieces: [p('go', 'bar', [48, 400, 1344, 250], 'up', { up: 214, button: true })] },
    m: { W: 390, H: 448, plates: [[-40, 128, 470, 320]], pieces: [p('go', 'bar', [18, 168, 354, 65.85], 'up', { up: 62, button: true })] },
  },
}
function row(name, y, kinds) { return kinds.map((kind, i) => { const w = [100, 100, 100][i], h = kind === 'half' ? 50 : 100; return p(`${name}${i}`, kind, [238 + i * 126, y + (156 - h) / 2, w, h], i < DIALS[name] ? 'in' : 'none', { told: `«${name}» with its number beside the board` }) }) }
