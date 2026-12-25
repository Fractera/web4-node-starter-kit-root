// node public/emilkowalski-prototype/track/build.mjs [--check] — list.mjs + page.html + page.css + ask.js + PICKER.md → index.html,
// variants.md → VARIANTS.md. It refuses what draw.mjs refuses, and also: a heading of the landing that is not there word for word, a
// colour outside the six, words on a ground under 4.5 : 1, coral on something that does not wait, a request on the first screen larger
// than the headline, a picker that is not PICKER.md word for word, and (--check) a stale file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { HOLD, LIST, TRUE, VARIANTS } from './list.mjs'
import { count, draw, house, place, problems, scene, wide } from './draw.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'VARIANTS.md')
const read = (f) => readFileSync(join(HERE, f), 'utf8'), check = process.argv.includes('--check')
const src = read('page.html'), css = read('page.css'), spec = read('PICKER.md')
const fence = (lang) => spec.match(new RegExp('```' + lang + '\\n([\\s\\S]*?)```'))[1].trim()

// ---- the picker, taken out of the author's own file
const own = fence('html').split('\n'), item = own.filter((l) => /proto-picker-item"/.test(l))
const picker = [own[0], own[1], ...VARIANTS.map((v, n) => item[n].replace(/>[^<]*<\/button>/, `>${v.name}</button>`)), own.at(-1)].join('\n').replace(/<button /g, '<button type="button" ')
const pickerCss = fence('css')
let js = read('ask.js').replace('/*hold*/900', HOLD)
const CHANGED = ["const stage = document.getElementById('stage');", 'function mount(i) {', 'requestAnimationFrame(() => { stage.innerHTML = variants[i](); });', 'function setActive(i) {', "const url = new URL(location);", 'setActive(requested >= 1 && requested <= variants.length ? requested - 1 : 0);', '// `variants` is an array of render functions, one per variant, in picker order.']
const have = new Set(js.split('\n').map((l) => l.trim()))
const lost = fence('js').split('\n').map((l) => l.trim()).filter((l) => l && !have.has(l) && !CHANGED.includes(l))
for (const l of lost) problems.push(`the wiring of the picker lost: ${l}`)

// ---- the page
const headOf = (at) => { const h = src.slice(src.lastIndexOf('<section', at)).match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/); return h[1].replace(/<[^>]+>/g, '') }
const fill = { tracks: count.tracks, thumbs: count.thumbs, waits: count.waits }
let html = src
  .replace(/<li>\{\{track (\w+)\}\}<div><h3>([\s\S]*?)<\/h3>/g, (m, id, h) => `<li>${draw(id, h)}<div><h3>${h}</h3>`)
  .replace(/\{\{track (\w+)\}\}/g, (m, id) => draw(id, headOf(src.indexOf(m))))
  .replace('{{house}}', () => house(headOf(src.indexOf('{{house}}'))))
  .replace('{{scene}}', () => scene(0)).replace('{{picker}}', () => picker)
  .replace('{{templates}}', () => [1, 2].map((n) => `<template data-variant="${n + 1}">${scene(n)}</template>`).join('\n'))
  .replace(/\{\{(tracks|thumbs|waits)\}\}/g, (_, k) => fill[k])
  .replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
const left = html.match(/\{\{[^}]*\}\}/)
if (left) problems.push(`not filled: ${left[0]}`)
for (const t of LIST) if (!['hero', 'telegram', 'inside', 'claude'].includes(t.id) && !src.includes(`{{track ${t.id}}}`)) problems.push(`${t.id} is in the list and not on the page`)
const order = LIST.map((t) => html.indexOf(`id="r-${t.id}"`)).filter((v) => v > 0)
if (order.some((v, n) => n && v < order[n - 1])) problems.push('the page and the list have another order')

// The words of the landing, one for one
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) problems.push(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') problems.push('the h1 is not hers')
if ((src.match(/<details/g) ?? []).length !== 7 || (src.match(/scope="row"/g) ?? []).length !== 6) problems.push('seven questions, six rows: one is missing')
if (!src.includes('<title>Fractera: your personal AI assistant in Telegram</title>')) problems.push('the title')
// The numbers in the words are the numbers of the list
for (const s of [`${TRUE.todo.done} of ${TRUE.todo.of} done`, `page ${TRUE.site.done} of ${TRUE.site.of}`, `lesson ${TRUE.course.done} of ${TRUE.course.of}`, `on ${TRUE.day.day} ${TRUE.day.name}`, `at ${TRUE.night.from}`, `At ${TRUE.night.to}`]) if (!html.includes(s)) problems.push(`the words do not say «${s}»`)
// The headline is the largest text of the first screen
const hero = LIST[0], h1 = { d: +css.match(/--h1:calc\((\d+)\*/)[1], p: 390 * +css.match(/h1\{font-size:min\(([\d.]+)vw/)[1] / 100 }
for (const k of ['d', 'p']) if (Math.max(...hero[k].say.map((l) => l[1])) >= h1[k]) problems.push(`the request is not smaller than the headline (${k})`)
if (wide('Your personal AI assistant', h1.d) * 0.985 > 1440 - 2 * 0.044 * 1440) problems.push('the headline is wider than its room')
const end = { size: +css.match(/#t-last\{[^}]*font-size:calc\((\d+)\*/)[1], thumb: place(LIST.at(-1), 1440).left }
if (63.4 + wide('Your assistant.', end.size) + 24 > end.thumb) problems.push('the last thumb covers the last headline')
if (wide('Your personal', h1.p) > 350) problems.push('the headline is wider than a phone')

// ---- colours
const color = Object.fromEntries([...css.matchAll(/--(\w+):(#[0-9A-F]{6})/g)].map((m) => [m[1], m[2]]))
if (Object.keys(color).length !== 6) problems.push(`${Object.keys(color).length} colours instead of 6`)
for (const h of `${css.replace(/:root\{[^}]*\}/, '')} ${src} ${js}`.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?=[;} ])/gi) ?? []) problems.push(`the colour ${h} is written outside the list`)
if (/gradient|shadow|filter:/.test(css)) problems.push('a gradient or a shadow')
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const over = (a, k, b) => a.map((v, i) => v * k + b[i] * (1 - k)) // half-clear ink of the picker on its half-clear pill
const pill = (g) => over([10, 10, 10], 0.82, rgb(color[g]))
const pairs = [['words', 'ground'], ['words', 'track'], ['words', 'night'], ['ground', 'thumb'], ['night', 'wait'], ['ground', 'words'], ['thumb', 'ground']].map(([a, b]) => [a, b, ratio(rgb(color[a]), rgb(color[b]))])
pairs.push(['the picker’s quiet name', 'its pill', ratio(over([255, 255, 255], 0.55, pill('ground')), pill('ground'))])
for (const [a, b, r] of pairs) if (r < 4.5) problems.push(`${a} on ${b}: ${r.toFixed(2)}`)
const low = Math.min(...pairs.map((p) => p[2]))

// ---- the spare faces, until our font arrives (fallback.py)
const LOCAL = {
  Arial: { 400: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], 700: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] },
  Roboto: { 400: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], 700: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] },
}
const spare = existsSync(join(HERE, 'fallback.json')) ? JSON.parse(read('fallback.json')) : []
if (spare.length !== 4) problems.push(`${spare.length} spare faces instead of 4`)
const faces = spare.map((s) => `@font-face{font-family:"Nunito Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.weight].map((q) => `local("${q}")`).join(',')};font-weight:${s.weight === 700 ? '700 1000' : '100 600'};${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('')
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/([{;,}])\n/g, '$1').replace(/;\n?}/g, '}').trim()
html = html.replace('/*css*/', () => small(faces) + `\n/* PICKER.md, word for word */\n${pickerCss}\n/* the page */\n` + small(css)).replace('/*js*/', () => js.trim())

// ---- VARIANTS.md
const md = { ...fill, contrast: low.toFixed(2), hold: HOLD, gaps: count.gaps, smallest: count.smallest.toFixed(1), ...color, axes: VARIANTS.map((v, n) => `${n + 1}. **${v.name}**: ${v.axis}.`).join('\n'), pairs: pairs.map(([a, b, r]) => `| ${a} | ${b} | ${r.toFixed(2)} |`).join('\n') }
const doc = read('variants.md').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in md)) problems.push(`VARIANTS.md: no ${k}`); return md[k] })

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
// The scripts after this one (sizes and blurs of pictures, the shared band) write into index.html too: they are left out of the comparison.
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) for (const [file, now] of [[OUT, html], [MD, doc]]) { if (!existsSync(file) || same(readFileSync(file, 'utf8')) !== same(now)) problems.push(`${file.split('/').pop()} is stale`) }
else if (!problems.length || process.argv.includes('--draft')) { writeFileSync(OUT, html); writeFileSync(MD, doc) }
console.log(`${count.tracks} tracks, ${count.thumbs} thumbs, ${count.waits} wait, ${count.gaps} gaps, narrowest ${count.narrowest.toFixed(1)}, smallest word ${count.smallest.toFixed(1)} px, ${words} words of text, lowest contrast ${md.contrast}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===TRACK_FAILED===' : '===TRACK_OK===')
process.exit(problems.length ? 1 : 0)
