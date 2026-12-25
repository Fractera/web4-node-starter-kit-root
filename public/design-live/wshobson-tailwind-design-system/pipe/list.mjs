// The one list of the pipe. Three windows: d (computer, 1440 units across), t (tablet, 600), p (phone, 390). draw.mjs lays the pieces one
// after another and refuses the list when two of them do not meet.
//   go n · bend <new direction> r · taper n <new width> · joint <new width> · tone day|night · valve r open|shut full|empty · end <where>
//   end: out (the lower edge of the band, where the next length of pipe takes over) · edge (leaves the window) · thing <id> · mouth · tee
//   a label: words, x, y, size, which end stands at x, big, and the thing whose name it is (a name may stand close to its own thing only)
// `at` is the point where a pipe starts; `on` names the pipe it leaves ("run" is the straight length that passes behind the whole section).

export const V = { d: 1440, t: 600, p: 390 }

const d = {
  runs: { top: [118, 112], ask: [480, 72], jobs: [480, 72], mem: [480, 72], memend: [480, 56], home: [480, 56], homeend: [150, 96], hours: [150, 96], hoursend: [1310, 96], asks: [1310, 96], versus: [1310, 40], table: [150, 40], steps: [150, 40], stepsend: [1310, 112], open: [1310, 112], openend: [150, 36], faq: [150, 36], last: [150, 36] },
  chain: ['run top', 'hero', 'run ask', 'run jobs', 'run mem', 'memory', 'run memend', 'run home', 'house', 'run homeend', 'run hours', 'night', 'run hoursend', 'run asks', 'fork', 'run versus', 'cross', 'run table', 'run steps', 'lengths', 'run stepsend', 'run open', 'levels', 'run openend', 'run faq', 'run last', 'mouth'],
  bands: {
    hero: { H: 240, in: [118, 112], out: [480, 72], pipes: [
      { id: 'main', at: [118, 0], dir: 'down', w: 112, does: [['go', 10], ['bend', 'right', 110], ['go', 732], ['valve', 104, 'shut', 'empty', 'hand'], ['go', 480], ['end', 'edge']] },
      { id: 'down', on: 'main', at: [480, 120], dir: 'down', w: 72, does: [['go', 120], ['end', 'out']] },
    ] },
    place: { H: 260, on: 'jobs', things: [['clock', 800, 10, 240, 240, 'full']], pipes: [{ id: 'place', on: 'run', at: [480, 130], dir: 'right', w: 44, does: [['go', 170], ['valve', 38, 'open', 'full'], ['go', 150], ['end', 'thing', 'clock']] }] },
    todo: { H: 325, on: 'jobs', things: [['list', 65, 110, 210, 210, 'full']], pipes: [{ id: 'todo', on: 'run', at: [480, 215], dir: 'left', w: 30, does: [['go', 120], ['valve', 30, 'open', 'full'], ['go', 85], ['end', 'thing', 'list']] }] },
    site: { H: 260, on: 'jobs', things: [['shop', 1010, 5, 330, 250, 'empty']], pipes: [{ id: 'site', on: 'run', at: [480, 130], dir: 'right', w: 64, does: [['go', 250], ['valve', 54, 'shut', 'empty'], ['go', 280], ['end', 'thing', 'shop']] }] },
    course: { H: 325, on: 'jobs', things: [['book', 65, 110, 230, 210, 'full']], pipes: [{ id: 'course', on: 'run', at: [480, 215], dir: 'left', w: 38, does: [['go', 104], ['valve', 32, 'open', 'full'], ['go', 81], ['end', 'thing', 'book']] }] },
    basket: { H: 260, on: 'jobs', things: [['basket', 1110, 5, 280, 250, 'empty']], pipes: [{ id: 'basket', on: 'run', at: [480, 130], dir: 'right', w: 36, does: [['go', 490], ['valve', 40, 'shut', 'empty'], ['go', 140], ['end', 'thing', 'basket']] }] },
    posts: { H: 325, on: 'jobs', things: [['posts', 65, 115, 190, 200, 'empty']], pipes: [{ id: 'posts', on: 'run', at: [480, 215], dir: 'left', w: 24, does: [['go', 122], ['valve', 28, 'shut', 'empty'], ['go', 103], ['end', 'thing', 'posts']] }] },
    memory: { H: 540, in: [480, 72], out: [480, 56], things: [['leaf', 610, 331, 210, 210, 'full']], zones: [['quote', 570, 160, 690, 124]], pipes: [
      { id: 'main', at: [480, 0], dir: 'down', w: 72, does: [['go', 200], ['taper', 100, 56], ['go', 240], ['end', 'out']] },
      { id: 'loop', on: 'main', at: [480, 100], dir: 'right', w: 56, does: [['go', 770], ['bend', 'down', 90], ['go', 156], ['bend', 'left', 90], ['go', 430], ['end', 'thing', 'leaf']] },
    ] },
    house: { H: 650, in: [480, 56], out: [150, 96], walls: [[70, 640], [70, 200], [480, 24], [1000, 200], [1000, 640]], things: [['laptop', 540, 180, 200, 180, 'full'], ['dot', 1130, 354, 32, 32, 'full'], ['dot2', 1130, 446, 32, 32, 'full']], labels: [['Telegram', 1182, 380, 36, 'start', 'big', 'dot'], ['what you send', 1182, 405, 20, 'start', '', 'dot'], ['Claude', 1182, 472, 36, 'start', 'big', 'dot2'], ['what a task needs', 1182, 497, 20, 'start', '', 'dot2']], pipes: [
      { id: 'main', at: [480, 0], dir: 'down', w: 56, does: [['go', 190], ['bend', 'left', 80], ['go', 170], ['bend', 'down', 80], ['taper', 150, 96], ['go', 150], ['end', 'out']] },
      { id: 'ring', on: 'main', at: [150, 560], dir: 'right', w: 56, does: [['go', 660], ['bend', 'up', 80], ['go', 130], ['bend', 'left', 80], ['go', 70], ['end', 'thing', 'laptop']] },
      { id: 'telegram', on: 'ring', at: [890, 370], dir: 'right', w: 14, does: [['go', 240], ['end', 'thing', 'dot']] },
      { id: 'claude', on: 'ring', at: [890, 462], dir: 'right', w: 14, does: [['go', 240], ['end', 'thing', 'dot2']] },
    ] },
    night: { H: 440, in: [150, 96], out: [1310, 96], things: [['sheet', 1035, 300, 170, 140, 'full']], labels: [['23:40', 330, 142, 120, 'start', 'big'], ['7:00', 1060, 142, 120, 'start', 'big']], pipes: [
      { id: 'main', at: [150, 0], dir: 'down', w: 96, does: [['go', 110], ['bend', 'right', 110], ['go', 70], ['tone', 'night'], ['go', 730], ['tone', 'day'], ['go', 140], ['bend', 'down', 110], ['go', 110], ['end', 'out']] },
      { id: 'sheet', on: 'main', at: [1120, 220], dir: 'down', w: 30, does: [['go', 80], ['end', 'thing', 'sheet']] },
    ] },
    fork: { H: 420, in: [1310, 96], out: [1310, 40], things: [['coin', 540, 10, 120, 120, 'empty'], ['bubble', 450, 140, 130, 120, 'empty'], ['letter', 460, 275, 150, 110, 'empty']], labels: [['paid', 512, 88, 52, 'end', 'big', 'coin'], ['posted', 422, 218, 52, 'end', 'big', 'bubble'], ['sent', 432, 348, 52, 'end', 'big', 'letter']], pipes: [
      { id: 'main', at: [1310, 0], dir: 'down', w: 96, does: [['go', 240], ['taper', 170, 40], ['go', 10], ['end', 'out']] },
      { id: 'mid', on: 'main', at: [1310, 200], dir: 'left', w: 60, does: [['go', 270], ['valve', 70, 'shut', 'empty'], ['go', 240], ['end', 'tee']] },
      { id: 'posted', on: 'mid', at: [800, 200], dir: 'left', w: 34, from: 'empty', does: [['go', 220], ['end', 'thing', 'bubble']] },
      { id: 'paid', on: 'mid', at: [800, 200], dir: 'up', w: 34, from: 'empty', does: [['go', 90], ['bend', 'left', 40], ['go', 100], ['end', 'thing', 'coin']] },
      { id: 'sent', on: 'mid', at: [800, 200], dir: 'down', w: 34, from: 'empty', does: [['go', 90], ['bend', 'left', 40], ['go', 150], ['end', 'thing', 'letter']] },
    ] },
    cross: { H: 230, in: [1310, 40], out: [150, 40], pipes: [{ id: 'main', at: [1310, 0], dir: 'down', w: 40, does: [['go', 40], ['bend', 'left', 70], ['go', 1020], ['bend', 'down', 70], ['go', 50], ['end', 'out']] }] },
    lengths: { H: 320, in: [150, 40], out: [1310, 112], labels: [['1', 256, 112, 130, 'start', 'big'], ['2', 586, 112, 130, 'start', 'big'], ['3', 980, 112, 130, 'start', 'big']], pipes: [{ id: 'main', at: [150, 0], dir: 'down', w: 40, does: [['go', 100], ['bend', 'right', 90], ['go', 320], ['joint', 76], ['go', 390], ['joint', 112], ['go', 245], ['bend', 'down', 115], ['go', 15], ['end', 'out']] }] },
    levels: { H: 290, in: [1310, 112], out: [150, 36], labels: [['Brand', 960, 62, 44, 'start', 'big'], ['Meaning', 622, 62, 44, 'start', 'big'], ['Part', 250, 62, 44, 'start', 'big'], ['--color-brand-magenta', 960, 236, 21, 'start'], ['--color-ready', 622, 236, 21, 'start'], ['--color-pipe-full', 250, 236, 21, 'start']], pipes: [{ id: 'main', at: [1310, 0], dir: 'down', w: 112, does: [['go', 30], ['bend', 'left', 115], ['go', 235], ['taper', 90, 72], ['go', 250], ['taper', 70, 36], ['go', 330], ['bend', 'down', 70], ['go', 75], ['end', 'out']] }] },
    mouth: { H: 320, in: [150, 36], out: null, press: [776, 90, 560, 180], pipes: [{ id: 'main', at: [150, 0], dir: 'down', w: 36, does: [['go', 90], ['bend', 'right', 90], ['go', 40], ['taper', 160, 230], ['go', 320], ['end', 'mouth']] }] },
  },
}

// The phone and the tablet: one plan, the pipe stands upright at the right edge. Only the lengths across depend on the window.
function narrow(v) {
  const R = v - 24
  const job = (id, thing, size, off, w, r, open) => {
    const x = 20 + Math.round(off * (R - 12 - 20 - size - 112)), end = x + size, st = open ? 'full' : 'empty', gate = Math.round((R - 12 + end) / 2)
    return { H: 124, on: 'jobs', things: [[thing, x, 62 - size / 2, size, size, st]], pipes: [{ id, on: 'run', at: [R, 62], dir: 'left', w, does: [['go', R - gate], ['valve', r, open ? 'open' : 'shut', st], ['go', gate - end], ['end', 'thing', thing]] }] }
  }
  const hand = Math.round(v * 0.36), x0 = v - 154, gate = R - 76
  const step = (n, w, w2) => ({ H: 96, in: [R, w], out: [R, w2], labels: [[String(n), 22, 84, 92, 'start', 'big']], pipes: [{ id: 'main', at: [R, 0], dir: 'down', w, does: [['go', 48], ['joint', w2], ['go', 48], ['end', 'out']] }] })
  return {
    runs: { ask: [R, 24], jobs: [R, 24], mem: [R, 24], memend: [R, 20], home: [R, 20], homeend: [R, 32], hours: [R, 32], hoursend: [R, 32], asks: [R, 32], versus: [R, 24], table: [R, 24], steps: [R, 24], s1: [R, 28], s2: [R, 34], s3: [R, 40], stepsend: [R, 40], open: [R, 40], openend: [R, 14], faq: [R, 14], last: [R, 14] },
    chain: ['hero', 'run ask', 'run jobs', 'run mem', 'memory', 'run memend', 'run home', 'house', 'run homeend', 'run hours', 'night', 'run hoursend', 'run asks', 'fork', 'run versus', 'run table', 'run steps', 'len1', 'run s1', 'len2', 'run s2', 'len3', 'run s3', 'run stepsend', 'run open', 'levels', 'run openend', 'run faq', 'run last', 'mouth'],
    bands: {
      hero: { H: 136, in: null, out: [R, 24], pipes: [
        { id: 'main', at: [v, 64], dir: 'left', w: 68, does: [['go', v - hand], ['valve', 56, 'shut', 'empty', 'hand'], ['go', hand], ['end', 'edge']] },
        { id: 'down', on: 'main', at: [R, 64], dir: 'down', w: 24, does: [['go', 72], ['end', 'out']] },
      ] },
      place: job('place', 'clock', 104, 0.62, 18, 19, true),
      todo: job('todo', 'list', 104, 0.1, 12, 17, true),
      site: job('site', 'shop', 114, 0, 26, 24, false),
      course: job('course', 'book', 112, 0.45, 16, 19, true),
      basket: job('basket', 'basket', 110, 0.16, 20, 21, false),
      posts: job('posts', 'posts', 96, 0.9, 12, 17, false),
      memory: { H: 306, in: [R, 24], out: [R, 20], things: [['leaf', v - 162, 187, 110, 110, 'full']], zones: [['quote', 56, 64, v - 106, v > 390 ? 74 : 60]], pipes: [
        { id: 'main', at: [R, 0], dir: 'down', w: 24, does: [['go', 200], ['taper', 40, 20], ['go', 66], ['end', 'out']] },
        { id: 'loop', on: 'main', at: [R, 40], dir: 'left', w: 20, does: [['go', R - 68], ['bend', 'down', 36], ['go', 130], ['bend', 'right', 36], ['go', v - 230], ['end', 'thing', 'leaf']] },
      ] },
      house: { H: 330, in: [R, 20], out: [R, 32], walls: [[130, 322], [130, 92], [R, 12], [v - 4, 20], [v - 4, 322]], things: [['laptop', v - 154, 220, 96, 96, 'full'], ['dot', 22, 142, 16, 16, 'full'], ['dot2', 22, 212, 16, 16, 'full']], labels: [['Telegram', 22, 130, 18, 'start', 'big', 'dot'], ['Claude', 22, 200, 18, 'start', 'big', 'dot2']], pipes: [
        { id: 'main', at: [R, 0], dir: 'down', w: 20, does: [['go', 150], ['taper', 150, 32], ['go', 30], ['end', 'out']] },
        { id: 'ring', on: 'main', at: [R, 100], dir: 'left', w: 20, does: [['go', R - 200], ['bend', 'down', 34], ['go', 100], ['bend', 'right', 34], ['go', v - 354], ['end', 'thing', 'laptop']] },
        { id: 'telegram', on: 'ring', at: [166, 150], dir: 'left', w: 7, does: [['go', 128], ['end', 'thing', 'dot']] },
        { id: 'claude', on: 'ring', at: [166, 220], dir: 'left', w: 7, does: [['go', 128], ['end', 'thing', 'dot2']] },
      ] },
      night: { H: 340, in: [R, 32], out: [R, 32], things: [['sheet', 20, 243, 88, 94, 'full']], labels: [['23:40', v - 60, 92, 60, 'end', 'big'], ['7:00', v - 60, 256, 60, 'end', 'big']], pipes: [
        { id: 'main', at: [R, 0], dir: 'down', w: 32, does: [['go', 60], ['tone', 'night'], ['go', 190], ['tone', 'day'], ['go', 90], ['end', 'out']] },
        { id: 'sheet', on: 'main', at: [R, 290], dir: 'left', w: 12, does: [['go', R - 108], ['end', 'thing', 'sheet']] },
      ] },
      fork: { H: 290, in: [R, 32], out: [R, 24], things: [['coin', x0 - 118, 24, 72, 72, 'empty'], ['bubble', x0 - 134, 104, 76, 72, 'empty'], ['letter', x0 - 138, 186, 86, 68, 'empty']], labels: [['paid', x0 - 128, 66, 17, 'end', 'big', 'coin'], ['posted', x0 - 142, 146, 17, 'end', 'big', 'bubble'], ['sent', x0 - 146, 226, 17, 'end', 'big', 'letter']], pipes: [
        { id: 'main', at: [R, 0], dir: 'down', w: 32, does: [['go', 170], ['taper', 110, 24], ['go', 10], ['end', 'out']] },
        { id: 'mid', on: 'main', at: [R, 140], dir: 'left', w: 24, does: [['go', 76], ['valve', 28, 'shut', 'empty'], ['go', gate - x0], ['end', 'tee']] },
        { id: 'posted', on: 'mid', at: [x0, 140], dir: 'left', w: 14, from: 'empty', does: [['go', 58], ['end', 'thing', 'bubble']] },
        { id: 'paid', on: 'mid', at: [x0, 140], dir: 'up', w: 14, from: 'empty', does: [['go', 62], ['bend', 'left', 18], ['go', 28], ['end', 'thing', 'coin']] },
        { id: 'sent', on: 'mid', at: [x0, 140], dir: 'down', w: 14, from: 'empty', does: [['go', 62], ['bend', 'left', 18], ['go', 34], ['end', 'thing', 'letter']] },
      ] },
      len1: step(1, 24, 28), len2: step(2, 28, 34), len3: step(3, 34, 40),
      levels: { H: 310, in: [R, 40], out: [R, 14], labels: [['Brand', v - 60, 50, 34, 'end', 'big'], ['--color-brand-magenta', v - 60, 76, 16.5, 'end'], ['Meaning', v - 60, 158, 34, 'end', 'big'], ['--color-ready', v - 60, 184, 16.5, 'end'], ['Part', v - 60, 262, 34, 'end', 'big'], ['--color-pipe-full', v - 60, 288, 16.5, 'end']], pipes: [{ id: 'main', at: [R, 0], dir: 'down', w: 40, does: [['go', 92], ['taper', 24, 26], ['go', 80], ['taper', 20, 14], ['go', 94], ['end', 'out']] }] },
      mouth: { H: 190, in: [R, 14], out: null, press: [20, 40, v - 172, 104], pipes: [{ id: 'main', at: [R, 0], dir: 'down', w: 14, does: [['go', 42], ['bend', 'left', 50], ['go', 10], ['taper', 44, 136], ['go', 18], ['end', 'mouth']] }] },
    },
  }
}

export const LIST = { d, t: narrow(V.t), p: narrow(V.p) }

// What the words say and what the drawing must agree with
export const TRUE = { night: ['23:40', '7:00'], day: '14 June', open: ['place', 'todo', 'course'], shut: ['site', 'basket', 'posts', 'mid', 'main'], gone: ['paid', 'posted', 'sent'] }
