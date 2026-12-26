// The words that stand in the shapes. own is the shape a text belongs to: it stands in its middle, [width, size, right, down] moves it. A text without a shape
// has a place of its own: at [x, y, width, size]. The six jobs, the three steps and the last heading are the landing's; the rest is invented and says so.
import { NIGHT } from './list.mjs'
const lab = (own, html, d, t, m, more = {}) => ({ own, html, d, t, m, ...more }), at = (html, d, t, m, more = {}) => ({ html, d, t, m, free: true, ...more })
export const ASK = 'Lunch for eight <br>on Sunday. <br>Order it?', THEN = 'Now it fills in the order. You press the pay button.'
const FOUND = ['“Dad turns 70 in May. Find us a place.”', 'places read about', 'menus compared', 'ruled out: too small, too dear', 'addresses put in order', 'letters drafted']

export const LABELS = {
  jobs: [
    lab('reminds', '<h3>Reminds you at the right time and place</h3>', [270, 34], [256, 32], [150, 17.5]),
    lab('builds', '<h3>Builds sites and shops on your domain</h3>', [400, 34], [340, 30], [124, 18]),
    lab('writes', '<h3>Writes posts, <br>tracks competitors, <br>crunches data</h3><p>Post it?</p>', [350, 33], [340, 32], [212, 18.5]),
    lab('runs', '<h3>Runs your projects and to-dos</h3>', [372, 35], [230, 32], [172, 21]),
    lab('books', '<h3>Turns books into courses</h3>', [190, 30], [184, 28], [108, 16]),
    lab('shops', '<h3>Shops for you, and you press the pay button</h3><p>Pay?</p>', [290, 34], [290, 34], [194, 22]),
  ],
  asks: [at('<p>Send?</p>', [860, 335, 500, 170], [235, 250, 380, 130], [105, 150, 190, 66])],
  house: [
    lab('files', '<p>Files</p>', [200, 34], [150, 28], [120, 21]), lab('calendar', '<p>Calendar</p>', [190, 32], [130, 20], [100, 13.5]), lab('memory', '<p>Memory</p>', [280, 38], [230, 32], [160, 23]), lab('keys', '<p>Keys</p>', [140, 34], [140, 28], [130, 21]),
    lab('telegram', '<p><b>Telegram</b> gets what you send in the chat</p>', [196, 22], [150, 17], [138, 16]), lab('claude', '<p><b>Claude</b> gets what a task needs</p>', [200, 24], [140, 18], [126, 17]),
  ],
  night: [
    ...NIGHT.map(([clock, , n], i) => ({ hour: i, own: `h${i}`, html: `<p><time>${clock}</time> <br>${i ? `<b>${n}</b> ` : ''}${FOUND[i]}</p>` })),
    at('<p><time>07:00</time> <b>Which one do you like?</b></p>', [1036, 2, 390, 23], [40, 960, 700, 28], [28, 924, 340, 19]),
    lab('mill', '<p>The old mill</p>', [270, 30], [250, 30], [210, 23]), lab('barn', '<p>Lakeside barn</p>', [230, 28], [170, 28], [210, 23]), lab('garden', '<p>Aunt Vera’s garden</p>', [280, 27], [140, 25], [240, 22]),
  ],
  memory: [
    ...[['4 October', 0], ['29 October', 1], ['17 November', 2], ['2 December', 3]].map(([t, i]) => at(`<p><time>${t}</time></p>`, [396 - 80 * i, 36 + 84 * i, 300, 28], [408 - 80 * i, 32 + 78 * i, 280, 26], [186 - 30 * i, 24 + 58 * i, 170, 18], { own: `m${i + 1}` })),
    lab('m5', '<p class="told"><q>Grandad takes his tea without sugar.</q><br><time>19 December</time>, a voice note</p>', [540, 48], [560, 46], [286, 29]),
  ],
  steps: [
    lab('one', '<h3>Install.</h3><p>Give Claude on your computer or server one link. It sets Fractera up.</p>', [300, 46], [290, 44], [238, 34]),
    lab('two', '<h3>Connect your AI.</h3><p>Your Claude subscription, Pro or higher.</p>', [310, 46], [290, 44], [244, 34]),
    lab('three', '<h3>Chat in Telegram.</h3><p>That’s it. Your first request is ready.</p>', [310, 46, 0, -36], [290, 44, 0, -30], [244, 34, 0, -26]),
    lab('first', '<p>Dentist on Monday. Remind you?</p>', [126, 17.5], [136, 18.5], [112, 15.5]),
  ],
}
