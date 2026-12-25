#!/usr/bin/env node
// node public/uupm-ui-styling/parts/build.mjs [--check] — page.html + page.css (Tailwind, with the config the skill's own script wrote)
// + ring.js → index.html, and PARTS.md from parts.json and walk.json. --check refuses a stale page, a text pair under 4.5 : 1, a ring
// under 3 : 1 to its ground, a control without a line in parts.json and a walk that does not match the page.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'tailwindcss'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'PARTS.md')
const read = (f) => readFileSync(join(HERE, f), 'utf8')
const need = createRequire(import.meta.url), tw = dirname(need.resolve('tailwindcss/package.json'))
const check = process.argv.includes('--check'), no = []

// The skill's file is CommonJS and this folder's package says ES modules, so it is evaluated here instead of being changed.
const config = (() => { const m = { exports: {} }; new Function('module', read('tailwind.config.js'))(m); return m.exports })()
const src = read('page.html')
const css = (await compile(read('page.css'), {
  base: HERE,
  loadStylesheet: async (id) => { const path = id.startsWith('tailwindcss/') ? join(tw, id.slice(12) + '.css') : resolve(HERE, id); return { path, base: dirname(path), content: readFileSync(path, 'utf8') } },
  loadModule: async (id) => ({ path: join(HERE, id), base: HERE, module: config }),
})).build([...new Set([...src.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))])
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/([{;,])\n/g, '$1').replace(/;\n?}/g, '}').trim()

// Counted, never typed: every native control of the page itself, and the places a Tab stops at while the page stands as it loads.
const body = src.replace(/<script>[\s\S]*?<\/script>/g, '')
const tags = [...body.matchAll(/<(a|button|input|summary)\b[^>]*>/g)].map((m) => m[0])
const panels = (body.match(/role="tabpanel"/g) ?? []).length
const tabs = (body.match(/role="tab"/g) ?? []).length
const controls = tags.length
const inDialog = (body.match(/<dialog[\s\S]*?<\/dialog>/)[0].match(/<button/g) ?? []).length
const stops = controls - inDialog - 1 /* «Start again», there only after a yes */ - (tabs - 1) + 1 /* the open panel */
const words = body.replace(/<style>[\s\S]*?<\/style>|<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\w/.test(w)).length

const html = src.replace('/*css*/', () => small(css)).replace('/*js*/', () => read('ring.js').trim()).replace('%CONTROLS%', controls).replace('%STOPS%', stops)

// Contrast
const C = config.theme.extend.colors
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] }
const ratio = (a, b) => { const [x, y] = [lum(C[a]), lum(C[b])].sort((p, q) => q - p); return (x + .05) / (y + .05) }
const PAIRS = [['foreground', 'background', 4.5, 'text on the ground'], ['foreground', 'card', 4.5, 'text on a panel, and the letters of a dark button'], ['ring', 'background', 4.5, 'the ring and the word it holds, on the ground'], ['ring', 'card', 4.5, 'the ring and the word it holds, on a panel'], ['ring-foreground', 'ring', 4.5, 'letters on the thing it holds, and the last section with its white ring']]
// The answer under the mouse: page.css mixes 8 % of the ink into the ground.
const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(C[a].slice(i, i + 2), 16) * (1 - k) + parseInt(C[b].slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('').toUpperCase()
C['the answer under a mouse'] = mix('background', 'foreground', .08)
C['«Yes» under a mouse'] = mix('foreground', 'card', .16)
PAIRS.push(['ring', 'the answer under a mouse', 4.5, 'its first word when the ring holds it'], ['card', '«Yes» under a mouse', 4.5, 'the word on the button'])
for (const [a, b, min] of PAIRS) if (ratio(a, b) < min) no.push(`${a} on ${b}: ${ratio(a, b).toFixed(2)}, less than ${min}`)

const parts = JSON.parse(read('parts.json')), walk = existsSync(join(HERE, 'walk.json')) ? JSON.parse(read('walk.json')) : null
const listed = parts.parts.reduce((n, p) => n + p.count, 0)
if (listed !== controls + panels) no.push(`parts.json lists ${listed} controls, the page has ${controls} and ${panels} panels`)
if (!walk) no.push('no walk.json: walk the page with Tab first')
else if (walk.stops.length !== stops) no.push(`the walk stopped ${walk.stops.length} times, the page has ${stops} places`)
else if (walk.stops.some((s) => !s.ring)) no.push('a stop of the walk had no ring round it')

const md = `# Parts — what this page is made of

Written by \`parts/build.mjs\` from \`parts/parts.json\` and \`parts/walk.json\`; do not edit it by hand.

## The ring

The page has one bold thing, its focus ring. shadcn/ui marks the part that has the keyboard with \`ring-2 ring-ring ring-offset-2\`: two
pixels of line, two of gap, in a colour that is itself named \`ring\`. Here the same line is 14 to 22 pixels thick, the gap 5 to 10. It is
one SVG path in the whole page, and it is the real outline: the browser's own is switched off only while the script that draws this
one runs. Without the script the browser draws an outline of the same thickness, colour and gap.

- It stands round the headline's «One thing» when the page opens, then round whatever a key or a press reaches.
- After «Yes» in the first scene it opens and is gone: nothing is waiting. The next Tab, or reading on, brings it back.
- Round the house it leaves one gap as wide as the door. In the last section the ground is the ring's own colour, so the line is white there.
- It slides for 340 ms on a computer. On a phone, and where less motion is asked for, it stands in the new place at once.
- In the shared band under the page (the Fractera design studio) it steps aside: that band has an outline of its own.

### While somebody only reads

There is one ring, and it is on the screen. When the place it stands at has left the window, it goes to the thing that waits in the section
being read: the open tab, or what is «left for you» in its panel; the switch «Publish»; the open day of the memory; the house, then its
door; the hour of the night; the first step not yet ticked; the last button. If that thing is not whole on the screen, a neighbour of it stands
in. Nothing waits in the table and in the questions, so there the ring keeps its last place. This is only showing: the page never scrolls by itself, and the
keyboard stays where the person left it. What a person has reached by a key or a press keeps the ring as long as it is on the screen, and gets it back when
it returns. A mouse over the first scene changes the ground of an answer or of «Yes» and the edge of the switch; the ring does not move for it. Without the script every section
carries its own ring, round the same thing.

${walk?.reading ? `Scrolled without a press by a script, on ${walk.date}, once every 40 px and once a screen at a time:

| Window | Places | Ring not whole, outside the table and the questions | Screens | Ring not whole on a screen |
|---|---|---|---|---|
${walk.reading.map((x) => `| ${x.window} | ${x.places} | ${x.partly} | ${x.screens} | ${x.bad} |`).join('\n')}

In none of them did the keyboard move, the page scroll by itself, or the ring lie on a word.` : ''}

## The parts

shadcn/ui is React. This page is one static file, so each part keeps shadcn's form and behaviour and stands on the browser's own
control wherever that does the same.

| On the page | How many | Follows | Built on | Keys | What a reader hears |
|---|---|---|---|---|---|
${parts.parts.map((p) => `| ${p.name} | ${p.count} | ${p.shadcn} | ${p.native} | ${p.keys} | ${p.heard} |`).join('\n')}

Together ${controls} controls and ${panels} panels. «What a reader hears» is taken from the names, roles and states in the markup; no screen reader was listened to.

## The whole page with Tab alone

${walk ? `Walked on ${walk.date} in ${walk.browser}, window ${walk.window}, real presses of the Tab key, each stop written down by a script. ${walk.stops.length} stops; at ${walk.stops.filter((s) => s.ring).length} of them the ring stood round the thing that had the keyboard; no trap; the order is the order of reading.

| | Stop | The ring's line, px | Its gap, px |
|---|---|---|---|
${walk.stops.map((s, i) => `| ${i + 1} | ${s.name} | ${s.line} | ${s.gap} |`).join('\n')}

${walk.also}` : 'Not walked yet.'}

## The skill's accessibility list, as the plan

${parts.list.map(([k, v]) => `- **${k}** ${v}`).join('\n')}

## Colour

Written into \`parts/tailwind.config.js\` by the skill's \`tailwind_config_gen.py\`; Tailwind reads that file when the page is built. The names are shadcn's.

| Pair | Contrast | Where |
|---|---|---|
${PAIRS.map(([a, b, , w]) => `| ${a} ${C[a]} and ${b} ${C[b]} | ${ratio(a, b).toFixed(2)} : 1 | ${w} |`).join('\n')}

The ring on the dark ink would have ${ratio('ring', 'foreground').toFixed(2)} : 1, less than the 3 : 1 it needs. So it never lies on ink: the gap always shows the ground.

## The picture: One Closed Line

The skill's canvas method asks for a short philosophy before the picture. This is the one the page was drawn from.

A closed line is the oldest way to say «this one». A pencil goes round a date, a finger round a name on a list. The line adds nothing to
the thing; it takes the rest away.

So there is one line and never two. It is thick enough to be a shape, with round corners, because it has to fit a sentence, a switch and
a house without becoming another object. Between the line and the thing there is always air of the ground.

The colour belongs to the line. Nothing else may wear it but the thing inside. Everything outside is stone and dark ink, flat, at rest.

The line leaves the window once, on the first screen, at the left: it comes from somewhere and will go on. Once it opens, when nothing is left to
hold. At the end it grows until it is the room, and what it holds is one button.

The method also says that nothing may fall off the page. The ring on the first screen breaks that rule on purpose; nothing else does.

## Type

- **Boldonse**, from the skill's own \`canvas-fonts\` folder, for the headline and the big words. It is so wide that nine letters fill a phone, and its strokes are nearly as heavy as the ring. Its capitals are taller than its type size, so the copy here has its line metrics set to the ink; the outlines are untouched. That way the ring's gap is the same on every side.
- **National Park**, from the same folder, for everything you read. It comes from the wooden signs of the American parks, letters cut by a router: a stroke of one width with round ends, which is how the ring is drawn too. It is calm in a paragraph, and no page here used it before.
- Longest unbreakable words in Boldonse are measured at 320 px; ${walk?.widths ?? 'not measured yet'}

Both under the SIL Open Font License 1.1; the texts are \`../assets/fonts/boldonse-OFL.txt\` and \`../assets/fonts/national-park-OFL.txt\`.
`

const strip = (h) => h.replace(/<img\b[^>]*>/g, '').replace(/\s*<!-- fractera-cta:start -->[\s\S]*<!-- fractera-cta:end -->\s*/g, '\n')
if (check) {
  if (!existsSync(OUT) || strip(readFileSync(OUT, 'utf8')) !== strip(html)) no.push('index.html is stale: run build.mjs, then preview:optimize and preview:cta')
  if (!existsSync(MD) || readFileSync(MD, 'utf8') !== md) no.push('PARTS.md is stale: run build.mjs')
} else { writeFileSync(OUT, html); writeFileSync(MD, md) }
for (const n of no) console.log('  ✗ ' + n)
console.log(`${no.length ? '===PARTS_FAILED===' : '===PARTS_OK==='} ${controls} controls, ${panels} panels, ${stops} Tab stops, ${words} words, ${Math.round(html.length / 1024)} KB, contrast ${PAIRS.map(([a, b]) => ratio(a, b).toFixed(2)).join(' ')}`)
process.exit(no.length && check ? 1 : 0)
