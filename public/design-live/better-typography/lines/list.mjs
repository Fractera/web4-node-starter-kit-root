// The one list of the page: every set line, every big sign, every role of type.
// end: 'stop' — the line is finished; 'caret' — it truly waits for a person. text without its end.
export const LINES = {
  post: { text: '“Fresh figs on Friday.”', end: 'stop', step: 'request', weight: 400 },
  ask: { text: 'Post it?', end: 'caret', step: 'request', weight: 400 },
  job1: { text: 'Reminds you at the right time and place', end: 'stop', step: 'large', weight: 800 },
  job2: { text: 'Builds sites and shops on your domain', end: 'stop', step: 'line', weight: 400 },
  job3: { text: 'Writes posts, tracks competitors, crunches data', end: 'caret', step: 'poster', weight: 900 },
  job4: { text: 'Runs your projects and to-dos', end: 'stop', step: 'heading', weight: 700 },
  job5: { text: 'Turns books into courses', end: 'stop', step: 'title', weight: 300 },
  job6: { text: 'Shops for you, and you press the pay button', end: 'caret', step: 'title', weight: 900 },
  note: { text: '12\u00a0November: two coats of sea blue on the boat, number 40', end: 'stop', step: 'title', weight: 900 },
  open1: { text: '“Nobody warned me about the goat.”', end: 'stop', step: 'line', weight: 400 },
  open2: { text: '“I was wrong about Mondays.”', end: 'stop', step: 'line', weight: 400 },
  open3: { text: '“Let me start with the bill.”', end: 'stop', step: 'line', weight: 400 },
  which: { text: 'Which one?', end: 'caret', step: 'line', weight: 900 },
  step1: { text: 'Y', end: 'caret', step: 'sign', weight: 900 },
  step2: { text: 'Ye', end: 'caret', step: 'sign', weight: 900 },
  step3: { text: 'Yes', end: 'stop', step: 'sign', weight: 900 },
}
// The hours of the night, each one step heavier than the one before.
export const HOURS = ['23:40', '00', '01', '02', '03', '04', '05', '06', '07:00']
// The big signs. `own` names the element whose words may stand nearer than NEAR to it.
export const NEAR = 28
export const SIGNS = {
  question: { text: '?', own: '' },
  left: { text: '(', own: '.stage' },
  right: { text: ')', own: '.stage' },
  yes: { text: 'Yes', own: '' },
}
// Every text of the page has exactly one role. [name, selector, what it is, running text?]
export const ROLES = [
  ['Display', 'h1', 'the headline', false],
  ['Request', '.request', 'the line of the scene', false],
  ['Poster', 'h2.s-poster, .ln.s-poster', 'the loudest headings and one job', false],
  ['Title', 'h2.s-title, .ln.s-title, .held li', 'headings, two jobs, one note, the four things at home', false],
  ['Large', 'h2.s-large, .ln.s-large', 'quiet headings and one job', false],
  ['Line', '.ln.s-line, .s-line:not(.ln)', 'set lines', false],
  ['Heading', 'h3, .ln.s-heading, summary', 'small headings and the questions', false],
  ['Lead', '.lead', 'the first line of a thought', true],
  ['Body', '.t-body', 'text, the table, the menu', true],
  ['Note', '.t-note', 'the dated notes of the memory', true],
  ['Facts', '.facts', 'the four facts, a row of labels', false],
  ['Caption', '.t-caption', 'small remarks', true],
  ['Action', '.btn, .yes', 'everything to press', false],
  ['Hours', '.hours', 'the night, one weight to an hour', false],
  ['Sign', '.sign, .word', 'signs and letters as large as a drawing', false],
]
export const WINDOWS = [[320, 640], [344, 882], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932], [600, 960], [700, 900], [768, 1024], [820, 1180], [1000, 700], [1089, 800], [1280, 720], [1366, 768], [1440, 900], [1680, 1050], [1920, 1080]]
// Three rows of the first report, shown on the page beside the same words before and after, at their real sizes.
export const RUN = [
  { row: 'page.css:38', title: 'Two words that read as one', why: 'In the heavy cut the space between words is narrow, and tight letters closed it.', sample: 'Finally yours.',
    before: 'font-size:var(--s-title);font-weight:900;line-height:.97;letter-spacing:-.02em;word-spacing:0;white-space:nowrap', beforeNote: 'letters at −0.02 em, no room added between words',
    after: 'font-size:var(--s-title);font-weight:900;line-height:.97;letter-spacing:-.01em;word-spacing:.075em;white-space:nowrap', afterNote: 'letters at −0.01 em, words 0.075 em further apart' },
  { row: 'page.css:102', title: 'One word left alone', why: 'The last word of a set line fell to a line of its own.', sample: 'Builds sites and shops on your domain.',
    before: 'max-width:13em;font-size:var(--s-line);font-weight:400;line-height:1.15;letter-spacing:-.01em;text-wrap:wrap', beforeNote: 'the line breaks where the room ends',
    after: 'max-width:13em;font-size:var(--s-line);font-weight:400;line-height:1.15;letter-spacing:-.01em;text-wrap:balance', afterNote: 'both lines get about the same length' },
  { row: 'page.html:90', title: 'A date torn in two', why: 'A day stood at the end of a line and its month at the start of the next.', sample: 'The blue folder holds the guarantees, from a photo. DATE: trains, not planes, for trips under five hours.', date: ['17 June', '17&nbsp;June'],
    before: 'max-width:13.4em;font-size:var(--s-note);line-height:1.55;text-wrap:wrap', beforeNote: 'an ordinary space',
    after: 'max-width:13.4em;font-size:var(--s-note);line-height:1.55;text-wrap:wrap', afterNote: 'a space that does not break' },
]
