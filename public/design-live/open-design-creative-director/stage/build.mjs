// node public/open-design-creative-director/stage/build.mjs [--check] — stage.mjs + page.html + page.css + rise.js → index.html,
// ideas.json + ideas.md → IDEAS.md. It refuses what draw.mjs refuses, and also: a heading of the landing that is not there word for word,
// a colour outside the six, a pair of words and ground under 4.5 : 1, coral on something that does not wait, a score that does not follow
// from its marks, a chosen idea that is not the first, a number on the page that the list does not give, and (--check) a stale file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ALL } from './stage.mjs'
import { count, draw, problems } from './draw.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'IDEAS.md')
const read = (f) => readFileSync(join(HERE, f), 'utf8'), check = process.argv.includes('--check')
const src = read('page.html'), css = read('page.css'), js = read('rise.js'), I = JSON.parse(read('ideas.json'))

// ---- the ideas and their sums
const w = Object.values(I.weights), sum = (m) => m.reduce((s, v, i) => s + v * w[i], 0), f2 = (v) => v.toFixed(2)
if (Math.abs(w.reduce((a, b) => a + b) - 1) > 1e-9) problems.push('the weights do not add up to 1')
const best = (list) => [...list].sort((a, b) => sum(b.score) - sum(a.score))
const chosen = I.refined.find((x) => x.name === I.chosen), before = I.ideas.find((x) => x.name === I.chosen)
if (best(I.refined)[0] !== chosen) problems.push('the chosen idea does not have the highest score')
if (best(I.ideas).slice(0, 3).map((x) => x.name).sort().join() !== I.refined.map((x) => x.name).sort().join()) problems.push('not the first three were refined')
if (I.ideas.filter((x) => x.warmup).length !== 3 || !I.ideas.slice(0, 3).every((x) => x.warmup)) problems.push('the first three are the warm-up')
if (new Set(I.ideas.map((x) => x.method.split(/[,:]/)[0])).size !== 3) problems.push('not three methods')
for (const x of I.ideas) if (!x.killed && x.name !== I.chosen) problems.push(`${x.name}: no reason why it was dropped`)
const killed = I.ideas.filter((x) => x.killed).length, score = f2(sum(chosen.score))

// ---- the page
const drawn = Object.fromEntries(ALL.map((s) => [s.id, draw(s, 'd') + draw(s, 'p')]))
const fill = { ideas: I.ideas.length, killed, score }
let html = src.replace(/\{\{stage ([\w-]+)\}\}/g, (_, id) => { if (!drawn[id]) problems.push(`no stage ${id}`); return drawn[id] ?? '' })
  .replace(/\{\{(ideas|killed|score)\}\}/g, (_, k) => fill[k])
  // a picture is called by the heading it belongs to
  .replace(/\{\{name ([\w-]+)\}\}/g, (_, id) => {
    const at = src.indexOf(`{{stage ${id}}}`), job = /<li class="j\d"><div class="st">$/.test(src.slice(0, at)), sec = src.lastIndexOf('<section', at)
    const h = (job ? src.slice(at) : src.slice(sec)).match(job ? /<h3[^>]*>([\s\S]*?)<\/h3>/ : /<h[12][^>]*>([\s\S]*?)<\/h[12]>/)
    return h ? h[1].replace(/<[^>]+>/g, '') : (problems.push(`${id}: no heading for the picture`), '')
  })
  .replace(/<table[\s\S]*?<\/table>/, (t) => t.replace('<table ', '<table role="table" ').replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="row">/g, '<th scope="row" role="rowheader">').replace(/<th scope="col">/g, '<th scope="col" role="columnheader">').replace(/<td>/g, '<td role="cell">'))
const left = html.match(/\{\{[^}]*\}\}/)
if (left) problems.push(`not filled: ${left[0]}`)

// The words of the landing, one for one
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/’/g, "'").trim()
const heads = [...src.matchAll(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], plain(m[2])])
for (const h of ['Your data stays yours.', 'Lives in Telegram.', 'Knows you. Acts for you.', "Your best ideas don't keep office hours.", 'What it does', 'Ready in 3 steps.', 'Your assistant lives with you.', 'Why not a hosted assistant?', 'Your assistant. Finally yours.', 'Smart memory.']) if (!heads.some(([, t]) => t === h)) problems.push(`no heading «${h}»`)
if (heads.find(([l]) => l === '1')?.[1] !== 'Your personal AI assistant in Telegram') problems.push('the h1 is not hers')
if ((src.match(/<li class="j\d"/g) ?? []).length !== 6 || (src.match(/<details/g) ?? []).length !== 7 || (src.match(/scope="row"/g) ?? []).length !== 6) problems.push('six jobs, seven questions, six rows: one is missing')
for (const m of src.matchAll(/(.{16})\{\{stage /g)) if (m[1] !== '<div class="st">') problems.push(`a stage outside its box: ${m[1]}`)
if (!src.includes('<title>Fractera: your personal AI assistant in Telegram</title>')) problems.push('the title')

// What waits behind the curtain is silent until the press; no curtain moves by :hover (a scroll under a still mouse would start it)
if ((drawn.hero.match(/<g class="behind" aria-hidden="true">/g) ?? []).length !== 2 || !js.includes("'aria-hidden'")) problems.push('the page behind the curtain is read aloud before «Yes»')
if (/:hover[^{,]*\.f\b/.test(css)) problems.push('a curtain goes up by :hover')

// ---- colours
const color = Object.fromEntries([...css.matchAll(/--(\w+):(#[0-9A-F]{6})/g)].map((m) => [m[1], m[2]]))
const all = Object.values(color)
if (all.length !== 6) problems.push(`${all.length} colours instead of 6`)
for (const h of `${css.replace(/:root\{[^}]*\}/, '')} ${src} ${js} ${Object.values(drawn).join('')}`.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?=[;} ])/gi) ?? []) problems.push(`the colour ${h} is written outside the list`)
if (/gradient|box-shadow|text-shadow|filter:/.test(css)) problems.push('a gradient or a shadow')
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const seen = [['ink', 'ground'], ['ink', 'paper'], ['paper', 'ink'], ['ink', 'wait'], ['paper', 'curtain']].map(([a, b]) => { const r = ratio(color[a], color[b]); if (r < 4.5) problems.push(`${a} on ${b}: ${f2(r)}`); return r })
const coral = Object.entries(drawn).filter(([, s]) => /class="r/.test(s)).map(([id]) => id).join()
if (coral !== 'basket,asks') problems.push(`coral stands on ${coral}`)

// ---- the spare faces, until our font arrives (fallback.py)
const LOCAL = {
  Arial: { 400: ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans'], 700: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold'] },
  Roboto: { 400: ['Roboto', 'Roboto Regular', 'Roboto-Regular'], 700: ['Roboto Bold', 'Roboto-Bold', 'Roboto'] },
}
const spare = JSON.parse(read('fallback.json'))
if (spare.length !== 6) problems.push(`${spare.length} spare faces instead of 6`)
const faces = spare.map((s) => `@font-face{font-family:"Encode Spare${s.device === 'Arial' ? '' : ' Roboto'}";src:${LOCAL[s.device][s.weight].map((q) => `local("${q}")`).join(',')};font-weight:${s.weight === 700 ? '600 900' : '100 500'};font-stretch:${s.width}%;${['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override'].map((k) => `${k}:${s[k]}`).join(';')}}`).join('')
const small = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/([{;,}])\n/g, '$1').replace(/;\n?}/g, '}').trim()
html = html.replace('/*css*/', () => small(faces + css)).replace('/*js*/', () => js.trim())

// ---- IDEAS.md
const row = (x, i) => `| ${i + 1} | **${x.name}**${x.warmup ? ' (warm-up)' : ''}. ${x.one} | ${x.method} | ${x.score.join(' | ')} | **${f2(sum(x.score))}** | ${x.human} |`
const md = {
  ...fill, insight: '**A person with too much to do wants an assistant that acts, but keeps the last step for themselves, because once something is paid, posted or sent, they are the one who answers for it.**',
  table: ['| # | Idea | Method | O | S | E | F | Sc | Si | Score | HK |', '|---|---|---|---|---|---|---|---|---|---|---|', ...I.ideas.map(row)].join('\n'),
  mean: f2(I.ideas.reduce((s, x) => s + sum(x.score), 0) / I.ideas.length),
  killed: I.ideas.filter((x) => x.killed).map((x) => `- **${x.name}, ${f2(sum(x.score))}.** ${x.killed}`).join('\n'),
  refined: ['| Idea | Method | What changed | Before | After | HK |', '|---|---|---|---|---|---|', ...I.refined.map((x) => `| **${x.name}** | ${x.with} | ${x.move} | ${f2(sum(I.ideas.find((y) => y.name === x.name).score))} | **${f2(sum(x.score))}** | ${x.human} |`)].join('\n'),
  o: chosen.score[0], e: chosen.score[2], hk: chosen.human, gain: f2(sum(chosen.score) - sum(before.score)),
  cap7: f2(sum([7, 10, 10, 10, 10, 10])), cap6: f2(sum([6, 10, 10, 10, 10, 10])), contrast: f2(Math.min(...seen)),
  curtains: count.curtains, folds: count.folds, things: count.things, ...color,
}
const ideas = read('ideas.md').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in md)) problems.push(`IDEAS.md: no ${k}`); return md[k] })

const words = plain(src.slice(src.indexOf('<body>')).replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{stage [^}]*\}\}/g, ' ').replace(/</g, ' <')).split(/\s+/).filter((q) => /\w/.test(q)).length
// The scripts after this one (sizes and blurs of pictures, the shared band) write into index.html too: they are left out of the comparison.
const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) for (const [file, now] of [[OUT, html], [MD, ideas]]) { if (!existsSync(file) || same(readFileSync(file, 'utf8')) !== same(now)) problems.push(`${file.split('/').pop()} is stale`) }
else if (!problems.length || process.argv.includes('--draft')) { writeFileSync(OUT, html); writeFileSync(MD, ideas) }
console.log(`${ALL.length} stages in two drawings, ${count.curtains} curtains, ${count.folds} folds, ${count.things} things, ${count.gaps} gaps, narrowest ${count.narrowest.toFixed(1)}, smallest word ${count.smallest.toFixed(1)} px, ${I.ideas.length} ideas, the chosen one ${score}, ${words} words of text, lowest contrast ${md.contrast}, ${Math.round(html.length / 1024)} KB`)
console.log(problems.length ? [...new Set(problems)].map((q) => '  - ' + q).join('\n') + '\n===STAGE_FAILED===' : '===STAGE_OK===')
process.exit(problems.length ? 1 : 0)
