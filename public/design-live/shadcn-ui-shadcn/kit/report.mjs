// PARTS-LIST.md, written by the build: what stands on the page, which shadcn part it is, which rule of the skill applies and how it is kept.
const FROM = {
  1: ['Switch', '`h-[1.15rem] w-8`, a round thumb of the height of the track', '226 × 130 is the same 1.74 : 1; the thumb stands at the right: on'],
  2: ['Button, an icon size', '`size-9`, one icon', 'a circle with one arrow cut through it'],
  3: ['Message and Bubble', 'the coloured surface is a Bubble, never a styled div', 'one outline holds the request, its answer and «Undo»'],
  4: ['Calendar', 'a square cell, `--cell-size`, one day selected', 'days are openings, the selected one is left whole; four columns, not seven: it is a sign for a month, not a month'],
  5: ['Slider', '`h-1.5` for the track, `size-4` for the thumb', '27 : 72 is the same 0.375'],
  6: ['none', '`search key` printed nothing', 'drawn'],
  7: ['none', '`search microphone` printed nothing; the composition would be an InputGroup with a Button in its addon', 'drawn'],
  8: ['Button, default', '`h-9`, `rounded-md` (8 px at 36): the corner is 0.22 of the height', '340 × 130 with a corner of 28 is 0.22'],
}
const TREES = { kit: 'the first frame', jobs: 'What it does', memory: 'Smart memory', house: 'Your assistant lives with you', night: 'Your best ideas don’t keep office hours', asks: 'Knows you. Acts for you' }

export function report({ PARTS, count, out, PAIRS, free, printed }) {
  const row = (...c) => `| ${c.join(' | ')} |`
  const L = []
  L.push('# Parts list', '', 'Written by `kit/build.mjs` from `kit/parts.mjs`. Every number here and on the page is counted by that script.', '')
  L.push(`${PARTS.length} parts, ${out} broken out and used further down, ${PARTS.length - out} still in the frame. ${count.bridges} bridges drawn on three widths of the page, each checked to touch its part; ${count.gaps} gaps measured, the narrowest ${Math.round(count.narrowest * 10) / 10} units. Pressed, «Yes» drops ${free.d.free} units on a computer and ${free.p.free} on a phone, turns by five degrees and touches no bar.`, '')
  L.push('## What the skill printed', '', printed.what, '', `- \`info --json\`: ${printed.info}.`, `- \`docs\`: ${printed.docs}`, `- ${printed.view}`, '- `search @shadcn -q …`:', '', row('Asked', 'Items', 'What was taken from it'), row('---', '---', '---'))
  for (const [q, n, what] of printed.search) L.push(row(q, n, what))
  L.push('', '## The controls in the first frame', '', 'The proportions were read from the code of the parts, not guessed.', '', row('No.', 'On the page', 'shadcn part', 'What its code or the skill says', 'How it is kept here'), row('---', '---', '---', '---', '---'))
  for (const p of PARTS.filter((x) => FROM[x.n])) L.push(row(p.n, p.name, ...FROM[p.n]))
  L.push('', '## The page itself', '', row('On the page', 'shadcn part', 'Rule of the skill', 'How it is kept here'), row('---', '---', '---', '---'),
    row('Get Fractera, Read the code, Get the link', 'Button, default', 'a built-in variant before a style of your own', 'one filled look for every first action'),
    row('See how it works, Undo, Read the parts list', 'Button, outline', 'the same', 'one outlined look for every second action'),
    row('«Yes», «Pay» and the last button', 'Button with one token of its own', 'a new state is a CSS variable, not a raw colour', '`--waits` is the only yellow, and only on what waits for the person'),
    row('The comparison', 'Table: header, body, rows, heads, cells', 'whole compositions', 'a real table with heads for columns and rows; on a phone each row is stacked and keeps its roles'),
    row('The answers', 'Accordion: item, trigger, content', 'items inside their group', 'the browser’s own `details` and `summary`, so it works without a script'),
    row('The white sheets', 'Card', 'full card composition, not everything in the content', 'the assembly sheet has a title, a body and a foot with its button; the sheet of the table holds the table alone'),
    row('Colours', 'the pairs name / name-foreground', 'colours only by meaning', 'eight named colours in one place: ground, plastic, edge, ink, paper, waits, waits-edge, under'),
    row('Space between things', 'gap', 'no `space-x`, no `space-y`', '`gap` in rows, columns and lists'))
  L.push('', '## All the parts', '', row('No.', 'Part', 'Moulded in', 'Now'), row('---', '---', '---', '---'))
  for (const p of PARTS) L.push(row(p.n, p.name + (p.word ? ` with the word ${p.word}` : ''), TREES[p.tree], p.out ? 'out: the place is empty, the part is used below it' : p.n === 8 ? 'in the frame until you press it' : 'in the frame'))
  L.push('', 'A place in a band is drawn smaller than the thing below it, so that all the places fit in one or two rows. On a phone the first frame has four parts: 1, 3, 4 and 8.', '')
  L.push('## Refused, and why', '',
    '- `init`, `add`, `apply`: the page may change nothing in the project of this site. No component was installed.',
    '- React, Tailwind and the code of the parts: this page is one static file. Shapes, proportions and rules were taken; the browser’s own button, table and details do the work.',
    '- Tabs with a card and controls, the skill’s example of a settings page: a page that is read from top to bottom would hide half of its words behind a tab.',
    '- MessageScroller: there is one message here, and nothing to scroll.',
    '- Sonner, the message that slides in: the answer to «Yes» stands where the question stood.',
    '- Lucide icons: every drawing had to hang on bridges, so all of them come from the one list.',
    '- A community registry: the skill says to ask the person which one. None was needed.', '')
  L.push('## Type', '', 'One family, Rubik, and no companion. Its corners are slightly rounded, like those of a number cut into a mould, and its heavy weights stay sturdy at 100 pixels. It was drawn for Chrome Cube Lab, a project about a plastic cube. One variable file carries the weights 420 to 800.', '')
  L.push('## Contrast', '', row('Words', 'Ground', 'Where', 'Contrast'), row('---', '---', '---', '---'))
  for (const p of PAIRS) L.push(row(`${p.a} ${p.ha}`, `${p.b} ${p.hb}`, p.what, `${p.r.toFixed(2)} : 1`))
  L.push('')
  return L.join('\n')
}
