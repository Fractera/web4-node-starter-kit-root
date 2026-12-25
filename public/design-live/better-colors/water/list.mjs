// The one list of vessels. Every glass, bowl and bottle of the page stands here, and only from here is it drawn.
// kind: the outline, from straight lines and arcs. w, h: its size at a window of 1440 (m: the size on a phone at 390).
// layers: the steps of the ramp from the surface down. state: 'empty' | 'clear' | 'coloured'. waits: it needs your word.
// drop: the radius of the drop that hangs over it. yes: what you have said yes to (only a coloured vessel has it).
// weights: a layer may be thicker than its neighbours. ramp: this vessel shows a whole ramp. fit: the rows of its text decide its height.
// from: the share of the height, from the rim, that stays free above the water.
export const VESSELS = {
  hero: { kind: 'glass', w: 470, h: 680, m: [284, 262], layers: [2, 3, 4, 5, 6, 7, 8], state: 'clear', waits: true, drop: 62, mdrop: 34, from: 0.05, live: true, fit: true, said: 'The post waits for your yes' },
  remind: { kind: 'cup', w: 128, h: 92, m: [78, 56], layers: [4, 6, 8], state: 'coloured', yes: 'the reminder', from: 0.2 },
  sites: { kind: 'flask', w: 236, h: 330, m: [116, 160], layers: [3, 4, 5, 6, 7, 8], state: 'coloured', yes: 'the pages', from: 0.3 },
  posts: { kind: 'glass', w: 176, h: 390, m: [88, 170], layers: [2, 3, 4, 5, 6, 7], state: 'clear', waits: true, drop: 27, mdrop: 16, from: 0.1 },
  projects: { kind: 'bowl', w: 262, h: 130, m: [124, 60], layers: [3, 5, 7, 8], state: 'coloured', yes: 'the plan', from: 0.18 },
  courses: { kind: 'tube', w: 84, h: 470, m: [44, 210], layers: [2, 3, 4, 5, 6, 7, 8], state: 'coloured', yes: 'the course', from: 0.07 },
  shops: { kind: 'goblet', w: 184, h: 290, m: [104, 150], layers: [2, 3, 4, 5], state: 'clear', waits: true, drop: 27, mdrop: 16, from: 0.12 },
  asks: { kind: 'goblet', w: 660, h: 740, m: [330, 330], layers: [3, 4, 5], state: 'clear', waits: true, drop: 74, mdrop: 34, from: 0.1, words: ['paid', 'posted', 'sent'], size: 72, msize: 34 },
  home: { kind: 'bottle', w: 400, h: 760, m: [250, 440], layers: [3, 4, 5, 7], state: 'clear', stopper: true, from: 0.3, words: ['Files', 'Calendar', 'Memory', 'Keys'], size: 46, msize: 28 },
  memory: { kind: 'dish', w: 1344, h: 560, layers: [2, 3, 4, 5, 7, 8, 9], state: 'clear', from: 0, fit: true, weights: [1, 1, 3, 1, 1, 1, 1] },
  open1: { kind: 'glass', w: 92, h: 116, m: [54, 68], layers: [3, 5, 7], state: 'clear', waits: true, drop: 21, mdrop: 13, from: 0.16, night: true },
  open2: { kind: 'bowl', w: 150, h: 84, m: [84, 48], layers: [3, 5, 7], state: 'clear', waits: true, drop: 21, mdrop: 13, from: 0.2, night: true },
  open3: { kind: 'tube', w: 60, h: 150, m: [36, 90], layers: [3, 5, 7], state: 'clear', waits: true, drop: 21, mdrop: 13, from: 0.14, night: true },
  empty: { kind: 'glass', w: 200, h: 290, m: [116, 168], layers: [], state: 'empty', from: 0.1 },
  clear: { kind: 'glass', w: 200, h: 290, m: [116, 168], layers: [2, 3, 4, 5, 6, 7, 8], state: 'clear', waits: true, drop: 34, mdrop: 21, from: 0.1 },
  coloured: { kind: 'glass', w: 200, h: 290, m: [116, 168], layers: [2, 3, 4, 5, 6, 7, 8], state: 'coloured', yes: 'the first task', from: 0.1 },
  choose: { kind: 'flask', w: 300, h: 380, m: [130, 164], layers: [2, 3, 4, 5, 6], state: 'clear', waits: true, drop: 34, mdrop: 21, from: 0.34 },
  neutral: { kind: 'glass', w: 640, h: 620, layers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], state: 'clear', from: 0, fit: true, ramp: 'ice' },
  accent: { kind: 'glass', w: 640, h: 414, layers: [2, 3, 4, 5, 6, 7, 8, 9], state: 'coloured', yes: 'the ramp of your yes', from: 0, fit: true, ramp: 'cherry' },
  carafe: { kind: 'bottle', w: 250, h: 520, layers: [2, 3, 4, 5, 6, 7, 8], state: 'clear', from: 0.36 },
  last: { kind: 'near', w: 1440, h: 640, layers: [2, 3, 4, 5, 6, 7, 8], state: 'clear', waits: true, drop: 150, mdrop: 92, from: 0.03, fit: true, weights: [1, 2.4, 2.4, 1, 1, 1, 1] },
}
// One tube to an hour; each has one layer more than the one before.
export const HOURS = ['23:40', '00', '01', '02', '03', '04', '05', '06', '07:00']
export const TUBE = { kind: 'tube', w: 84, h: 300, m: [21, 190], pad: 8, from: 0.04, night: true, state: 'clear' }
export const NIGHT_WATER = [10, 9, 8, 7, 6, 5, 4, 3]
// The dated notes of the memory, from the surface down; one is opened.
export const NOTES = [
  ['3 March', 'The spare key is with Nora.', 'said in the chat'],
  ['21 April', 'Leo eats no nuts.', 'from a voice note'],
  ['9 June', 'Eva’s train leaves from platform 4, never from 5.', 'from a photo'],
  ['30 August', 'The lease ends in June next year.', 'from the contract'],
  ['17 October', 'Paul prefers a call to a letter.', 'said in the chat'],
  ['2 December', 'The papers go out by the tenth.', 'from an email you sent'],
  ['19 December', 'Mum likes the window seat.', 'from a voice note'],
]
export const OPENED = 2
// The jobs of the steps, as the skill maps them, in the words of this page. [step, job, what the number is measured against]
export const JOBS = {
  ice: { 1: 'the page', 2: 'water at the rim', 3: 'water, a button touched', 4: 'water', 5: 'water, lines at night', 6: 'water', 7: 'water', 8: 'deep water', 9: 'lines, deepest water', 10: 'quiet words', 11: 'words', 12: 'the night' },
  cherry: { 2: 'water at the rim', 3: 'water', 4: 'water', 5: 'water', 6: 'water', 7: 'water', 8: 'the drop, deep water', 9: 'the drop, touched' },
}
export const NEAR = 28
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932], [600, 960], [700, 900], [768, 1024], [820, 1180], [1000, 700], [1089, 800], [1280, 720], [1366, 768], [1440, 900], [1680, 1050], [1920, 1080]]
// Three rows of the first report, told on the page in plain words.
export const RUN = [
  { row: 'build.mjs:50', title: 'Words that were too faint', was: 'On the sixth cherry layer the words had a contrast of {{was}}. Words this small need 4.5.', now: 'The layer became lighter, and its clear twin with it. Now it is {{now}}.' },
  { row: 'list.mjs:17', title: 'A tone in the middle', was: 'One note of the memory lay on the sixth clear layer, where neither dark nor white words stand out well.', now: 'The notes pass over that layer now.' },
  { row: 'page.css:74', title: 'A borrowed colour', was: 'The buttons took the colour of the page for their ground.', now: 'They have a colour of their own. It is the same today, and can change alone tomorrow.' },
]
