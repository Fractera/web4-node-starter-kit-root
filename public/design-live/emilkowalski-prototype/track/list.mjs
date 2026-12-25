// The one list of the page: every track (from where to where, how high, its words) and its thumb (place, state). draw.mjs turns it into
// the drawing and refuses it when it does not hold; build.mjs puts the drawings into the page. Nothing about a track is typed elsewhere.
//
//   d — a computer, measures in units of 1/1440 of the window; p — a phone (1/390) and a tablet (1/600), the same numbers
//   x, to — where the track begins and ends: 'pad' (the edge of the text) or per cent of the window; over 100 it leaves the window
//   h — height; i — the free room round the thumb; at — the thumb's place, 0 (asked) to 1 (done, or the last place whole in the window)
//   say — lines of words: [text, size, 'small' for the second voice]; side — on which side of the thumb they stand; in — their first inset
//   state — waits (coral: it waits for the person now) · works · rest (peach)
//   why — the written reason, when a thumb stands further to the left than the one before it on the page

export const minutes = (a, b) => { const [m, n] = [a, b].map((t) => { const [h, q] = t.split(':').map(Number); return h * 60 + q }); return (n - m + 1440) % 1440 }
const dayOf = (m, d) => (Date.UTC(2026, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5
export const YEAR = 365

// The numbers the page speaks of; the thumbs of these tracks stand where the numbers put them.
export const TRUE = {
  todo: { done: 3, of: 12 },
  site: { done: 4, of: 10 },
  course: { done: 7, of: 10 },
  day: { day: 14, month: 6, name: 'June' },
  night: { from: '23:40', dark: '6:00', to: '7:00', edge: '8:50' },
}
const part = (t) => t.done / t.of
const { night } = TRUE
export const hour = (t) => minutes(night.from, t) / minutes(night.from, night.edge)
export const date = (m, d) => dayOf(m, d) / (YEAR - 1)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const LIST = [
  { id: 'hero', state: 'waits', d: { x: 'pad', to: 108, h: 340, i: 14, at: 0.8, in: 92, say: [['Post the plum', 96], ['cake recipe?', 96]] },
    p: { x: 'pad', to: 112, h: 132, i: 8, at: 0.8, in: 30, say: [['Post the', 32], ['plum cake', 32], ['recipe?', 32]] } },

  { id: 'place', state: 'rest', why: 'the first screen already waits for the yes; the walk of the page begins here',
    d: { x: 'pad', to: 65.5, h: 132, i: 10, at: 0.04, side: 'after', say: [['“Remind me about stamps near the post office.”', 29], ['waits until you open the app near the post office', 21, 'small']] },
    p: { x: 'pad', to: 104, h: 92, i: 10, at: 0.03, side: 'after', say: [['“Remind me about stamps', 19.4], ['near the post office.”', 19.4], ['waits for the place', 17, 'small']] } },
  { id: 'todo', state: 'works', d: { x: 'pad', to: 56, h: 104, i: 10, at: part(TRUE.todo), side: 'after', say: [['“Plan our move.”', 34], ['3 of 12 done', 21, 'small']] },
    p: { x: 'pad', to: 106, h: 84, i: 10, at: part(TRUE.todo), side: 'after', say: [['“Plan our move.”', 23], ['3 of 12 done', 17, 'small']] } },
  { id: 'site', state: 'works', d: { x: 'pad', to: 53, h: 118, i: 10, at: part(TRUE.site), side: 'after', say: [['“Put my jugs in a shop.”', 26.5], ['page 4 of 10', 21, 'small']] },
    p: { x: 'pad', to: 104, h: 96, i: 11, at: part(TRUE.site), side: 'after', say: [['“Put my jugs', 22], ['in a shop.”', 22], ['page 4 of 10', 17, 'small']] } },
  { id: 'course', state: 'works', d: { x: 'pad', to: 42, h: 104, i: 10, at: part(TRUE.course), in: 38, say: [['“Turn this book', 27], ['into a course.”', 27], ['lesson 7 of 10', 21, 'small']] },
    p: { x: 'pad', to: 105, h: 92, i: 11, at: part(TRUE.course), in: 26, say: [['“Turn this book', 21], ['into a course.”', 21], ['lesson 7 of 10', 17, 'small']] } },
  { id: 'posts', state: 'works', d: { x: 'pad', to: 49, h: 92, i: 9, at: 0.84, in: 38, say: [['“Compare three rivals’ prices.”', 28], ['the table is being checked', 21, 'small']] },
    p: { x: 'pad', to: 107, h: 84, i: 10, at: 0.8, in: 26, say: [['“Compare three', 21], ['rivals’ prices.”', 21]] } },
  { id: 'basket', state: 'waits', d: { x: 'pad', to: 46, h: 140, i: 11, at: 1, in: 44, say: [['“Order what we', 34], ['always eat.”', 34], ['€41.20, you press “Pay”', 21, 'small']] },
    p: { x: 'pad', to: 104, h: 100, i: 10, at: 0.92, in: 28, say: [['“Order what we', 23], ['always eat.”', 23], ['€41.20, you press “Pay”', 17, 'small']] } },

  { id: 'memory', state: 'rest', label: ['14', 'June'], why: { p: 'on a phone the six jobs use the whole width, and a day stands where the year puts it' },
    d: { x: 'pad', to: 106, h: 150, i: 11, at: date(6, 14), side: 'after', label: 27, say: [['“The spare key is with Nina.”', 45]], marks: MONTHS.map((m, k) => [m, date(k + 1, 1)]) },
    p: { x: 'pad', to: 112, h: 108, i: 9, at: date(6, 14), side: 'after', label: 21, say: [['“The spare', 23], ['key is with', 23], ['Nina.”', 23]], marks: [0, 3, 6, 9].map((k) => [MONTHS[k], date(k + 1, 1)]) } },

  // One house, one track that begins and ends inside it, two that lead out of it. y — the top inside the drawing.
  { id: 'telegram', state: null, d: { x: 50, to: 90, h: 80, i: 9, y: 160, in: 34, say: [['Telegram gets what you send in the chat', 25]] },
    p: { x: 40, to: 108, h: 54, i: 7, y: 78, in: 20, say: [['Telegram: your chat', 19]] } },
  { id: 'inside', state: 'rest', d: { x: 24, to: 62.8, h: 136, i: 11, at: 1, y: 264, in: 44, say: [['Your files, your notes,', 34], ['all it remembers', 34]] },
    p: { x: 8.5, to: 65, h: 96, i: 9, at: 1, y: 146, in: 24, say: [['Files,', 21], ['notes,', 21], ['memory', 21]] } },
  { id: 'claude', state: null, d: { x: 56, to: 108, h: 80, i: 9, y: 424, in: 34, say: [['Claude gets what a task needs', 25]] },
    p: { x: 48, to: 112, h: 54, i: 7, y: 256, in: 20, say: [['Claude: the task', 19]] } },

  { id: 'night', state: 'rest', label: [night.to], dark: hour(night.dark),
    d: { x: 'pad', to: 108, h: 210, i: 14, at: hour(night.to), in: 70, label: 54, say: [['“Write up my talk', 58], ['for nine o’clock.”', 58]], marks: ['23:40', '0:00', '1:00', '2:00', '3:00', '4:00', '5:00', '6:00'].filter((t) => t !== '0:00').map((t) => [t, hour(t)]) },
    p: { x: 'pad', to: 112, h: 116, i: 9, at: hour(night.to), in: 30, label: 28, say: [['“Write up', 27], ['my talk.”', 27]], marks: ['23:40', '3:00', '6:00'].map((t) => [t, hour(t)]) } },

  { id: 'steps', state: 'rest', label: ['3'], stops: [['1', 0], ['2', 0.5]],
    d: { x: 'pad', to: 110, h: 150, i: 11, at: 0.84, label: 62, say: [] },
    p: { x: 'pad', to: 114, h: 88, i: 9, at: 0.9, label: 36, say: [] } },

  { id: 'asks', state: 'waits', d: { x: -8, to: 112, h: 250, i: 15, at: 0.9, in: 180, say: [['The offer for Anna is ready.', 60], ['Send it?', 60]] },
    p: { x: 'pad', to: 114, h: 124, i: 9, at: 0.94, in: 28, say: [['Anna’s offer', 27], ['is ready.', 27], ['Send it?', 27]] } },

  { id: 'versus', state: 'rest', d: { x: 38, to: 108, h: 64, i: 8, at: 0.93, in: 30, say: [['from their cloud to your computer', 27]] },
    p: { x: 'pad', to: 110, h: 60, i: 7, at: 0.965, in: 24, say: [['from their cloud to you', 19]] } },
  { id: 'faq', state: 'rest', d: { x: 36.6, to: 106, h: 76, i: 8, at: 0.95, in: 34, say: [['seven questions, seven answers', 27]] },
    p: { x: 26, to: 110, h: 68, i: 7, at: 0.965, in: 24, say: [['seven questions,', 18], ['seven answers', 18]] } },
  { id: 'open', state: 'rest', d: { x: 44, to: 110, h: 180, i: 12, at: 0.972, in: 62, say: [['Look inside.', 66]] },
    p: { x: 'pad', to: 112, h: 104, i: 8, at: 0.985, in: 30, say: [['Look inside.', 32]] } },
  // At the end the track itself ends: the thumb has nowhere to go but to the person who presses it.
  { id: 'last', state: 'waits', button: true, d: { x: -8, to: 99.4, h: 420, i: 14, at: 1, say: [] },
    p: { x: -14, to: 99.6, h: 190, i: 7, at: 1, say: [] } },
]

// The house: from–to in per cent of the window, h and the two heights of its roof line in units.
export const HOUSE = { d: { x: 20.6, to: 66, h: 540, left: 150, right: 104, top: 63 }, p: { x: 4.6, to: 68, h: 340, left: 76, right: 52, top: 60 } }
// The three answers of the study, in the picker's order. `thumb` is what the thumb wears.
export const VARIANTS = [
  { name: 'Slide', axis: 'the thumb goes to the other end', ask: 'Slide the thumb to the end. Until then nothing goes out.' },
  { name: 'Tap', axis: 'one press', ask: 'Press the thumb once. Until then nothing goes out.' },
  { name: 'Hold', axis: 'press and keep', ask: 'Press the thumb and keep it until the ring closes. Until then nothing goes out.' },
]
export const HOLD = 900 // ms
