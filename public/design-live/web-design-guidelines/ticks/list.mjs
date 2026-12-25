// Every tick of the page, one line each. ticks.mjs draws them and refuses a wrong one.
// tick: x, y - the middle of the corner; short, long - the two lengths from there; tilt - how steeply the long stroke climbs, in degrees;
//       t - the thickness; strokes - 2 done, 1 waits for a yes, 0 only the corner is there; end - what stands at the end of the long stroke
// word: [text, size, x, y, where it is held (l, m, r)], on - the stroke it is written on (short, long), of - the thing it names
// box:  [x, y, w, h] - room that words of the page take beside the drawing
// d - a computer, 1440 wide; m - a phone, 390 wide

export const LIST = {
  hero: {
    d: { size: [1440, 900], out: ['long'], ticks: [{ x: 960, y: 790, short: 230, long: 1130, tilt: 55, t: 120, strokes: 1, scene: true }],
      boxes: { headline: [48, 100, 735, 122], 'headline, last line': [48, 332, 612, 122], lead: [48, 484, 560, 74], buttons: [48, 590, 440, 60], facts: [48, 680, 590, 60], request: [772, 408, 262, 112], 'Yes': [846, 540, 132, 60], note: [1112, 812, 280, 28] } },
    m: { size: [390, 392], out: ['long'], ticks: [{ x: 150, y: 306, short: 122, long: 420, tilt: 40, t: 90, strokes: 1, scene: true }],
      boxes: { request: [20, 0, 290, 48], 'Yes': [20, 88, 128, 50], note: [230, 346, 116, 36] } },
  },

  // six jobs, all standing on one line
  job1: { d: { size: [262, 360], ticks: [{ x: 108, y: 'floor', short: 62, long: 156, tilt: 56, t: 34, strokes: 2, end: 'clock' }] } },
  job2: { d: { size: [242, 360], ticks: [{ x: 90, y: 'floor', short: 78, long: 200, tilt: 69, t: 54, strokes: 2, end: 'shop' }] } },
  job3: { d: { size: [256, 360], ticks: [{ x: 60, y: 'floor', short: 58, long: 182, tilt: 50, t: 40, strokes: 1, end: 'post' }] } },
  job4: { d: { size: [196, 360], ticks: [{ x: 43, y: 'floor', short: 44, long: 116, tilt: 52, t: 24, strokes: 2, end: 'board' }] } },
  job5: { d: { size: [222, 360], ticks: [{ x: 72, y: 'floor', short: 62, long: 236, tilt: 72, t: 32, strokes: 2, end: 'book' }] } },
  job6: { d: { size: [262, 360], ticks: [{ x: 90, y: 'floor', short: 84, long: 188, tilt: 58, t: 62, strokes: 1, end: 'bag' }] } },

  // a month, a small tick for a day; ticks.mjs puts them in a row
  month: {
    d: { size: [1440, 330], days: { from: 48, to: 1392, foot: 316, first: 1, last: 30, tilt: 54, t: 6, short: 12, long: 30, big: { t: 46, short: 92, long: 292, room: 206, at: 0.6 } }, word: ['12 November', 40, 1, 0, 'l'] },
    m: { size: [390, 270], days: { from: 20, to: 370, foot: 258, first: 9, last: 15, tilt: 54, t: 6, short: 11, long: 25, big: { t: 38, short: 74, long: 206, room: 160, at: 0.6 } }, word: ['12 November', 22, 1, 0, 'r'] },
  },

  // a tick turned over is a roof
  roof: {
    d: { size: [960, 640], out: ['long'], ticks: [{ x: 600, y: 96, short: 318, long: 820, tilt: 210, t: 96, strokes: 2 }], floor: 576,
      things: [['files', 124, 88], ['calendar', 260, 116], ['memory', 404, 168], ['keys', 546, 168]], lines: [[704, 500, 794], [704, 572, 794]],
      words: { files: ['files', 22, 124, 616, 'm'], calendar: ['calendar', 22, 260, 616, 'm'], memory: ['memory', 22, 404, 616, 'm'], keys: ['keys', 22, 546, 616, 'm'], telegram: ['Telegram', 28, 808, 500, 'l'], claude: ['Claude', 28, 808, 572, 'l'] } },
    m: { size: [390, 372], out: ['long'], ticks: [{ x: 214, y: 58, short: 176, long: 330, tilt: 214, t: 56, strokes: 2 }], floor: 322,
      things: [['files', 46, 54], ['memory', 126, 92], ['keys', 204, 104]], lines: [[254, 272, 285], [254, 318, 285]],
      words: { files: ['files', 15, 46, 350, 'm'], memory: ['memory', 15, 126, 350, 'm'], keys: ['keys', 15, 204, 350, 'm'], telegram: ['Telegram', 16, 298, 272, 'l'], claude: ['Claude', 16, 298, 318, 'l'] } },
  },

  // one night: the long stroke is the time from the voice note to the answer
  night: {
    d: { size: [1440, 640], ticks: [{ x: 156, y: 452, short: 214, long: 1196, tilt: 17, t: 96, strokes: 2, hours: ['23:40', '06:00', '07:00'] }], boxes: { from: [112, 548, 420, 90], to: [1000, 300, 392, 100] } },
    m: { size: [390, 520], ticks: [{ x: 96, y: 392, short: 96, long: 410, tilt: 51, t: 56, strokes: 2, hours: ['23:40', '06:00', '07:00'] }], boxes: { from: [20, 462, 250, 58], to: [232, 314, 140, 84] } },
  },

  // the first stroke is what it knows, the second is yours
  asks: {
    d: { size: [1440, 740], out: ['long'], ticks: [{ x: 306, y: 592, short: 540, long: 1330, tilt: 23, t: 200, strokes: 1 }],
      words: { a: ['habits', 30, 0, 414, 'm', 'short'], b: ['people', 30, 0, 324, 'm', 'short'], c: ['priorities', 30, 0, 234, 'm', 'short'], d: ['context', 30, 0, 144, 'm', 'short'], yes: ['your yes', 68, 0, 396, 'm', 'long'] },
      boxes: { 'asks first': [820, 556, 572, 150] } },
    m: { size: [390, 420], out: ['long'], ticks: [{ x: 150, y: 330, short: 304, long: 420, tilt: 18, t: 112, strokes: 1 }],
      words: { a: ['habits', 17, 0, 246, 'm', 'short'], b: ['people', 17, 0, 192, 'm', 'short'], c: ['priorities', 17, 0, 138, 'm', 'short'], d: ['context', 17, 0, 84, 'm', 'short'], yes: ['your yes', 30, 0, 284, 'm', 'long'] } },
  },

  // beside the table there is only the end of one
  beside: { d: { size: [560, 270], out: ['long'], ticks: [{ x: 130, y: 214, short: 118, long: 560, tilt: 26, t: 52, strokes: 2 }] } },

  // one tick in three moments
  step1: { d: { size: [360, 330], ticks: [{ x: 126, y: 254, short: 128, long: 288, tilt: 52, t: 72, strokes: 0 }] } },
  step2: { d: { size: [360, 330], ticks: [{ x: 126, y: 254, short: 128, long: 288, tilt: 52, t: 72, strokes: 1 }] } },
  step3: { d: { size: [360, 330], ticks: [{ x: 126, y: 254, short: 128, long: 288, tilt: 52, t: 72, strokes: 2 }] } },

  // the review: every line that was mended has its second stroke
  line1: { d: { size: [92, 84], ticks: [{ x: 28, y: 60, short: 26, long: 74, tilt: 47, t: 16, strokes: 2 }] } },
  line2: { d: { size: [92, 84], ticks: [{ x: 34, y: 62, short: 34, long: 66, tilt: 58, t: 12, strokes: 2 }] } },
  line3: { d: { size: [92, 84], ticks: [{ x: 32, y: 58, short: 32, long: 60, tilt: 40, t: 22, strokes: 2 }] } },
  line4: { d: { size: [92, 84], ticks: [{ x: 26, y: 68, short: 24, long: 76, tilt: 52, t: 10, strokes: 2 }] } },

  edge: { d: { size: [500, 460], out: ['short'], ticks: [{ x: 214, y: 356, short: 320, long: 350, tilt: 44, t: 84, strokes: 2 }] } },

  // the sign of a question: it waits, and an answer is its second stroke
  sign: { d: { size: [40, 40], ticks: [{ x: 13, y: 29, short: 13, long: 33, tilt: 50, t: 8, strokes: 1, scene: true }] } },

  last: {
    d: { size: [1440, 660], out: ['short', 'long'], ticks: [{ x: 118, y: 540, short: 440, long: 1440, tilt: 13, t: 172, strokes: 2 }], button: [690, 0, 296, 68] },
    m: { size: [390, 384], out: ['short', 'long'], ticks: [{ x: 54, y: 300, short: 250, long: 440, tilt: 14, t: 122, strokes: 2 }], button: [236, 0, 200, 52] },
  },
}

// the day the memory remembers
export const DAY = { day: 12, month: 11, year: 2026 }
