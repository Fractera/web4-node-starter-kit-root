// The words that stand on the strings. own is the string a word belongs to; every other string keeps 16 px away from it. A place is [x, y, width, size],
// and up means that y is the foot of the words. The six jobs carry their names from the landing; everything else on the drawings is invented and says so.
import { SCENES } from './list.mjs'
const lab = (own, html, d, t, m, more = {}) => ({ own, html, d, t, m, ...more })
const up = { up: true }, mid = { mid: true }
export const ASK = 'Tickets for two, <br>Friday at eight. <br>Book them?', THEN = 'Now it books them and tells you when it is done.'
const NIGHT = ['“Mum moves in March. Find her a flat.”', 'agencies read', 'flats listed', 'ruled out: stairs, noise, price', 'walks to our door measured', 'letters to owners drafted']
const CHOICE = [['c1', 'Mill Lane, ground floor'], ['c2', 'Elm Street, with a lift'], ['c3', 'Church Row, with a garden']]

export const LABELS = {
  jobs: [
    lab('j1', '<h3>Reminds you at the right time and place</h3>', [48, 86, 1200, 48], [40, 65, 740, 36], [20, 66, 340, 24], up),
    lab('j2', '<h3>Builds sites and shops on your domain</h3>', [560, 186, 830, 48], [180, 145, 640, 36], [20, 158, 356, 24], up),
    lab('j3', '<h3>Runs your projects and to-dos</h3>', [48, 288, 1000, 48], [40, 229, 700, 36], [20, 236, 350, 24], up),
    lab('j5', '<h3>Writes posts, <br>tracks competitors, <br>crunches data</h3>', [640, 404, 540, 56], [320, 336, 340, 36], [96, 354, 230, 26], mid),
    lab('j5', '<p>Post it?</p>', [980, 700, 300, 34], [556, 566, 200, 26], [246, 560, 140, 20]),
    lab('j4', '<h3>Turns books into courses</h3>', [48, 629, 520, 44], [40, 562, 400, 34], [20, 643, 340, 24], up),
    lab('j6', '<h3>Shops for you, and you <br>press the pay button</h3>', [230, 798, 640, 50], [140, 688, 440, 36], [40, 746, 270, 24], mid),
    lab('j6', '<p>Pay?</p>', [566, 1004, 300, 34], [386, 872, 200, 26], [200, 940, 140, 20]),
  ],
  asks: [lab('hand', '<p>Send?</p>', [1066, 366, 340, 128], [340, 10, 300, 110], [95, 0, 200, 60], mid)],
  house: [
    ...[['files', 'Files', 262, 230, 184], ['calendar', 'Calendar', 341, 303, 247], ['memory', 'Memory', 459, 415, 322], ['keys', 'Keys', 547, 493, 392]].map(([id, t, a, b, c]) => lab(id, `<b>${t}</b>`, [452, a - 7, 300, 34], [232, b - 6, 240, 28], [50, c - 5, 200, 22], up)),
    lab('telegram', '<p><b>Telegram</b> <br>gets what you send in the chat</p>', [64, 372, 310, 22], [24, 325, 166, 19], [20, 528, 160, 17], { up: 'wide' }),
    lab('claude', '<p><b>Claude</b> <br>gets what a task needs</p>', [1112, 580, 280, 22], [642, 523, 160, 19], [222, 528, 150, 17], { up: 'wide' }),
  ],
  night: [
    ...SCENES.night.hours.map(([clock, n, side], i) => ({ own: 'long', hour: i, html: `<p><time>${clock}</time> <br>${n ? `<b>${n}</b> ` : ''}${NIGHT[i]}</p>` })),
    lab('c1', '<p><time>07:00</time> <b>Which one do you see first?</b></p>', [1010, 20, 420, 23], [420, 16, 390, 22], [36, 782, 340, 20]),
    ...CHOICE.map(([id, t]) => { const s = SCENES.night.list.find((q) => q.id === id); return lab(id, `<p>${t}</p>`, [1010, s.d[1] - 10, 420, 26], [420, s.t[1] - 10, 390, 24], [36, s.m[1] - 9, 340, 21], up) }),
  ],
  memory: [
    lab('told', '<p><time>3 Nov</time>, chat <br>Lena is allergic to cats</p>', [340, 68, 400, 22], [368, 54, 400, 22], [214, 36, 160, 16]),
    lab('told', '<p><time>19 Nov</time>, voice note <br>The boiler man comes Tuesday</p>', [48, 160, 208, 22], [56, 142, 226, 22], [20, 112, 124, 16]),
    lab('told', '<p class="near"><q>Grandma’s soup has no flour in it.</q> <br><time>12 December</time>, voice note</p>', [134, 468, 332, 46], [175, 438, 310, 41], [66, 368, 228, 31], { mid: true, disc: true }),
    lab('told', '<p><time>16 Dec</time>, e-mail <br>The school play is on the 22nd</p>', [340, 718, 400, 22], [368, 676, 400, 22], [212, 584, 162, 16]),
    lab('told', '<p><time>20 Dec</time>, chat <br>Tom borrowed the ladder</p>', [48, 816, 204, 22], [56, 776, 222, 22], [20, 668, 122, 16]),
  ],
  step3: [lab('s3', '<p>Water the plants <br>on Thursday. <br><b>Set it?</b></p>', [180, 70, 260, 34], [70, 64, 200, 23], [75, 58, 240, 26], mid)],
  press: [], // written by strings.mjs from the measured film
  cannot: [
    lab('slow', '<p><b>Slow.</b> The string has left the peg and is not still yet. “Still booking. You can stop it.”</p>', [10, 172, 370, 19], [8, 128, 215, 17], [8, 78, 330, 17]),
    lab('refused', '<p><b>Refused.</b> It is back at the peg and asks again. “Those seats are gone. Nothing is booked. Take row nine?”</p>', [470, 172, 370, 19], [264, 128, 215, 17], [8, 268, 330, 17]),
    lab('silent', '<p><b>No answer.</b> The string has a gap. “We don’t know yet if it is booked. We ask again with the same number, so it is never booked twice.”</p>', [930, 172, 372, 19], [520, 128, 216, 17], [8, 414, 330, 17]),
  ],
  last: [lab('end', '<p>Everything is prepared. <br>You let go.</p>', [600, 40, 560, 44], [230, 36, 440, 38], [55, 20, 280, 24], mid)],
}
