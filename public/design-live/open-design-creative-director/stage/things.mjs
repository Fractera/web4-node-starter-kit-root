// What stands on the stages. Every thing is drawn from its own left edge (x = 0) and its own floor (y = 0, up).
// k: near-black, w: white, r: coral, only on what waits for the person, n: a line without a fill.
const INK = 'k', PAPER = 'w', WAITS = 'r'
const O = (s = 5) => ({ s })

export const THINGS = {
  // ---- the first screen
  lamp(p) {
    p.rect(0, 0, 92, 13, INK).rect(42, 13, 8, 232, INK).poly([[6, 245], [86, 245], [68, 322], [24, 322]], PAPER, O())
  },
  shopPage(p) {
    p.rect(38, 0, 16, 28, INK).rect(246, 0, 16, 28, INK).rect(2.5, 26, 295, 340, PAPER, O()).rect(0, 26, 300, 18, INK).rect(0, 312, 300, 56, INK)
    p.say(18, 332, 'Pine Street Bakery', 25, PAPER, { max: 266 })
    p.say(18, 262, 'New hours', 42, INK, { max: 266 }).say(18, 230, 'from Monday', 23, INK, { max: 266 }).rect(18, 208, 264, 5, INK)
    for (const [i, [a, b]] of [['Mon to Fri', '8:00–18:00'], ['Saturday', '9:00–14:00'], ['Sunday', '9:00–12:00']].entries()) p.say(18, 168 - i * 40, a, 23, INK, { max: 130 }).say(282, 168 - i * 40, b, 23, INK, { a: 'e', max: 134 })
  },
  shopPageSmall(p) {
    p.rect(30, 0, 13, 22, INK).rect(193, 0, 13, 22, INK).rect(2.5, 20, 231, 180, PAPER, O()).rect(0, 20, 236, 13, INK).rect(0, 160, 236, 42, INK)
    p.say(12, 174, 'Pine Street Bakery', 21, PAPER, { max: 214 }).say(12, 129, 'New hours', 30, INK, { max: 214 })
    for (const [i, [a, b]] of [['Mon to Fri', '8:00–18:00'], ['Saturday', '9:00–14:00'], ['Sunday', '9:00–12:00']].entries()) p.say(12, 102 - i * 22, a, 18.5, INK, { max: 100 }).say(224, 102 - i * 22, b, 18.5, INK, { a: 'e', max: 108 })
  },
  bread(p) {
    p.rect(12, 0, 11, 116, INK).rect(125, 0, 11, 116, INK).rect(18, 40, 112, 7, INK).rect(0, 116, 148, 14, INK)
    p.poly([...p.arc(74, 132, 58, 52, 0, 180)], PAPER, O())
    for (const x of [48, 74, 100]) p.line(x - 9, 150, x + 7, 170, 6)
  },
  // ---- the six jobs
  clock(p) {
    p.line(38, 34, 22, 2, 11).line(112, 34, 128, 2, 11).poly(p.arc(36, 160, 25, 22, 20, 200), INK).poly(p.arc(114, 160, 25, 22, -20, 160), INK)
    p.disc(75, 98, 69, PAPER, O(9)).line(75, 98, 75, 143, 8).line(75, 98, 106, 84, 8).disc(75, 98, 7, INK).rect(68, 172, 14, 16, INK)
    for (const a of [0, 90, 180, 270]) { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); p.line(75 + 50 * c, 98 + 50 * s, 75 + 60 * c, 98 + 60 * s, 5) }
  },
  signpost(p) {
    p.rect(52, 0, 56, 11, INK).rect(75, 11, 10, 214, INK).poly([[2, 160], [150, 160], [184, 186], [150, 212], [2, 212]], PAPER, O()).say(14, 178, 'Pharmacy', 25, INK, { max: 136 })
  },
  shop(p) {
    p.rect(3, 0, 344, 214, PAPER, O(6)).rect(24, 30, 180, 104, PAPER, O()).rect(236, 0, 84, 134, INK).rect(248, 58, 60, 64, PAPER).disc(306, 44, 5, PAPER)
    // jugs in the window
    for (const [x, h] of [[42, 46], [94, 64], [150, 38]]) p.poly([[x, 33], [x + 34, 33], [x + 38, 33 + h * 0.6], [x + 26, 33 + h], [x + 8, 33 + h], [x - 4, 33 + h * 0.6]], INK)
    const w = 350 / 10
    for (let i = 0; i < 10; i++) p.poly([[i * w, 196], [i * w, 150], ...p.arc(i * w + w / 2, 150, w / 2, 14, 180, 360, 8), [(i + 1) * w, 196]], i % 2 ? PAPER : INK, i % 2 ? O(3) : {})
    p.rect(0, 194, 350, 48, INK).say(175, 209, 'Blue Jug Ceramics', 28, PAPER, { a: 'm', max: 330 })
  },
  typewriter(p) {
    p.rect(14, 0, 11, 84, INK).rect(165, 0, 11, 84, INK).rect(0, 84, 190, 13, INK)
    p.poly([[16, 97], [174, 97], [160, 148], [30, 148]], INK).rect(20, 146, 150, 20, INK).rect(8, 150, 16, 12, INK).rect(166, 150, 16, 12, INK)
    p.rect(54, 162, 82, 74, PAPER, O(4))
    for (const [i, w] of [54, 46, 52, 30].entries()) p.rect(66, 216 - i * 14, w, 5, INK)
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) p.disc(43 + i * 17 + r * 3, 111 + r * 17, 5, PAPER)
  },
  chart(p) {
    p.line(26, 60, 8, 2, 8).line(124, 60, 142, 2, 8).rect(3, 58, 144, 150, PAPER, O(6)).rect(68, 208, 14, 14, INK)
    for (const [i, h] of [34, 58, 46, 92].entries()) p.rect(22 + i * 28, 76, 20, h, INK)
    p.rect(16, 70, 118, 6, INK)
  },
  todo(p) {
    for (const x of [34, 246]) p.disc(x, 9, 9, INK).rect(x - 4, 14, 8, 30, INK)
    p.rect(3, 42, 274, 178, PAPER, O(6)).rect(92, 42, 5, 178, INK).rect(184, 42, 5, 178, INK)
    const card = (x, y, done) => { p.rect(x, y, 60, 40, done ? INK : PAPER, done ? {} : O(4)); if (done) p.poly([[x + 16, y + 21], [x + 26, y + 11], [x + 45, y + 30]], 'v', { s: 6, open: true }); else p.rect(x + 11, y + 23, 38, 5, INK).rect(x + 11, y + 12, 24, 5, INK) }
    card(17, 164); card(17, 112); card(17, 60); card(110, 164); card(110, 112); card(203, 164, 1); card(203, 112, 1); card(203, 60, 1)
  },
  lesson(p) {
    p.line(30, 60, 14, 2, 9).line(170, 60, 186, 2, 9).rect(0, 56, 200, 160, INK).rect(9, 65, 182, 142, 'n', { s: 3 })
    p.say(100, 168, 'Lesson 1', 32, PAPER, { a: 'm', max: 170 }).poly([[52, 84], [148, 84], [100, 146]], 'v', O(5))
  },
  books(p) {
    for (const [x, y, w, h, c] of [[0, 0, 128, 28, INK], [10, 28, 108, 24, PAPER], [2, 52, 118, 28, INK], [16, 80, 96, 22, PAPER]]) { if (c === PAPER) p.rect(x + 2, y + 2, w - 4, h - 2, c, O(4)); else p.rect(x, y, w, h, c).rect(x + 14, y + 8, 8, h - 16, PAPER) }
  },
  cart(p) {
    p.disc(60, 12, 11, PAPER, O(6)).disc(152, 12, 11, PAPER, O(6)).poly([[18, 196], [38, 196], [66, 46], [172, 46]], 'n', { s: 8, open: true })
    // the goods, then the basket before them
    p.rect(74, 120, 30, 62, INK).poly([[116, 120], [142, 120], [142, 170], [134, 184], [134, 206], [124, 206], [124, 184], [116, 170]], PAPER, O()).poly([[152, 120], [168, 120], [196, 196], [182, 202]], INK)
    p.poly([[42, 152], [196, 152], [178, 70], [58, 70]], PAPER, O(6))
    for (const x of [76, 102, 128, 154]) p.line(x + (x - 118) * 0.16, 150, x, 72, 4)
    p.line(50, 112, 187, 112, 4)
  },
  pay(p) {
    p.rect(8, 0, 74, 12, INK).rect(37, 12, 16, 92, INK).rect(3, 102, 84, 58, PAPER, O(6)).say(45, 121, 'Pay', 30, INK, { a: 'm', max: 74 }).poly(p.arc(45, 163, 25, 26, 0, 180), WAITS, O())
  },
  // ---- memory
  tree(p) {
    p.rect(50, 0, 16, 34, INK).poly([[0, 32], [116, 32], [58, 120]], INK).poly([[12, 92], [104, 92], [58, 174]], INK).poly([[26, 148], [90, 148], [58, 218]], INK)
  },
  tent(p) {
    p.poly([[4, 3], [330, 3], [250, 176], [92, 176]], PAPER, O(6)).poly([[4, 3], [92, 176], [180, 3]], PAPER, O(6)).poly([[62, 3], [92, 118], [122, 3]], INK).line(92, 174, 92, 196, 6).line(250, 174, 250, 196, 6)
  },
  placard(p) {
    p.rect(20, 0, 160, 10, INK).rect(95, 10, 10, 40, INK).rect(3, 48, 194, 96, PAPER, O(6)).say(100, 110, 'last on stage', 23, INK, { a: 'm', max: 176 }).say(100, 68, '12 August', 33, INK, { a: 'm', max: 176 })
  },
  // ---- the room
  house(p, s) {
    const { l, r, wall, peak, eave: e } = s.house, m = (l + r) / 2
    p.poly([[l - e, wall - 6], [m, peak], [r + e, wall - 6], [r + e, wall + 12], [m, peak + 20], [l - e, wall + 12]], INK).rect(l, 0, 10, wall, INK).rect(r - 10, 0, 10, wall, INK).rect(l, wall - 6, r - l, 8, INK)
  },
  door(p, t) {
    p.rect(0, 0, 112, 196, INK).poly([[10, 0], [10, 186], [60, 170], [60, 0]], PAPER, {}).disc(48, 88, 5, INK).rect(-12, 208, 136, 38, PAPER, O()).say(56, 219, t.name, 24, INK, { a: 'm', max: 124 })
  },
  drawers(p) {
    p.rect(3, 2, 114, 200, PAPER, O(6))
    for (const y of [4, 70, 136]) p.rect(0, y + 62, 120, 5, INK).rect(42, y + 28, 36, 9, INK)
  },
  desk(p) {
    p.rect(12, 0, 12, 84, INK).rect(176, 0, 12, 84, INK).rect(0, 84, 200, 13, INK).rect(70, 97, 60, 8, INK).rect(93, 104, 14, 18, INK).rect(33, 122, 134, 82, PAPER, O(7))
    p.rect(48, 172, 60, 16, INK, { r: 8 }).rect(92, 142, 60, 16, 'w', { s: 4, r: 8 })
  },
  // ---- the night and the morning
  request(p) {
    p.rect(66, 0, 14, 26, INK).rect(340, 0, 14, 26, INK).rect(3, 24, 414, 128, PAPER, O(6)).say(24, 104, '“Turn my notes into', 34, INK, { max: 374 }).say(24, 60, 'the talk for 9 o’clock.”', 34, INK, { max: 374 })
  },
  lectern(p) {
    p.rect(20, 0, 130, 13, INK).poly([[46, 13], [124, 13], [134, 186], [36, 186]], INK).poly([[0, 184], [170, 184], [156, 236], [14, 236]], PAPER, O(6))
    for (const [i, w] of [104, 92, 64].entries()) p.rect(34, 220 - i * 13, w, 5, INK)
    p.poly([[132, 236], [146, 272], [128, 296]], 'n', { s: 5, open: true }).disc(124, 300, 9, INK)
    p.rect(58, 84, 54, 54, PAPER).poly([[70, 110], [82, 98], [102, 124]], 'n', { s: 7, open: true })
  },
  // ---- the three steps: one desk, three times
  computer(p) {
    p.rect(16, 0, 14, 130, INK).rect(230, 0, 14, 130, INK).rect(0, 130, 260, 15, INK).rect(24, 145, 88, 9, INK).rect(152, 145, 74, 9, INK).rect(181, 153, 16, 24, INK)
    p.rect(114, 175, 146 - 4, 116, PAPER, O(8)).rect(130, 252, 76, 20, INK, { r: 10 }).rect(166, 222, 74, 20, PAPER, { s: 5, r: 10 }).rect(130, 192, 58, 20, INK, { r: 10 })
    p.rect(36, 154, 40, 44, PAPER, O(5)).poly(p.arc(76, 176, 13, 12, -90, 90), 'n', { s: 5, open: true })
  },
  // ---- it asks first
  postbox(p) {
    p.rect(8, 0, 104, 14, INK).rect(3, 14, 114, 196, PAPER, O(6)).poly(p.arc(60, 208, 60, 34, 0, 180), INK).rect(24, 168, 72, 12, INK).rect(34, 74, 52, 62, INK).rect(42, 82, 36, 46, PAPER)
  },
  parcel(p) {
    p.rect(3, 3, 144, 104, PAPER, O(6)).rect(64, 3, 22, 104, INK).poly([[75, 108], [46, 134], [38, 118]], PAPER, O()).poly([[75, 108], [104, 134], [112, 118]], PAPER, O())
  },
  cord(p, t) {
    p.rect(17, 62, 6, t.len, INK).rect(2.5, 2.5, 35, 62, WAITS, { s: 5, r: 14 })
  },
  // ---- questions, and the back of the stage
  chair(p) {
    p.rect(3, 0, 12, 218, INK).rect(101, 0, 12, 100, INK).rect(3, 98, 110, 14, INK).rect(15, 40, 86, 7, INK).rect(3, 156, 12, 62, INK).poly([[15, 134], [30, 134], [30, 214], [15, 214]], PAPER, O(4))
  },
  ladder(p) {
    p.line(40, 268, 6, 3, 10).line(70, 268, 130, 3, 8)
    for (let i = 1; i < 7; i++) { const y = i * 38, x = 6 + ((y - 3) / 265) * 34; p.line(x, y, 66 + ((y - 3) / 259) * 12, y, 8) }
    p.rect(30, 262, 50, 12, INK).line(66, 3, 78, 262, 10)
  },
  bucket(p) {
    p.poly([[14, 2], [74, 2], [86, 74], [2, 74]], PAPER, O()).rect(0, 70, 88, 10, INK).line(58, 80, 84, 132, 9).poly([[74, 128], [94, 118], [108, 146], [88, 156]], INK)
  },
}
