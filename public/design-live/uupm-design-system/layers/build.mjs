#!/usr/bin/env node
// node build.mjs          tokens.json -> tokens.css (by the skill's own script), the mobiles, index.html, LAYERS.md
// node build.mjs --check  nothing is written: the page is judged as it stands. Red when an arm is off balance, a wire crosses a plate or
//                         a word, a pair of colours is under 4.5 : 1 in any of the three sets, a part holds a raw value, the page is stale.
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { drawAll, SCENES } from './scenes.mjs'
import { balance, judge, readMobile } from './guard.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = dirname(HERE)
const read = (f) => readFileSync(join(HERE, f), 'utf8')
const tokens = JSON.parse(read('tokens.json'))
const CHECK = process.argv.includes('--check')
const no = []

// 1. The layers. The skill's script knows one theme, «dark», and writes it as one more rule. The page has three sets, so it runs once per set.
const temp = mkdtempSync(join(tmpdir(), 'layers-'))
const { sets, ...base } = tokens
const vars = (css) => Object.fromEntries([...css.matchAll(/^\s*(--[\w-]+): (.*);$/gm)].map((m) => [m[1], m[2]]))
const run = (dark) => {
  const file = join(temp, 'tokens.json')
  writeFileSync(file, JSON.stringify(dark ? { ...base, dark } : base))
  return execFileSync(process.execPath, [join(HERE, 'skill/generate-tokens.cjs'), '--config', file], { encoding: 'utf8' }).trim()
}
const day = run(null), all = vars(day), over = {}
for (const [name, set] of Object.entries(sets)) over[name] = vars(run(set).split('/* === DARK MODE === */')[1])
rmSync(temp, { recursive: true })
// A set inside another set must restate every value either of them changes, or the outer one leaks in.
const touched = Object.keys(all).filter((k) => Object.values(over).some((o) => k in o))
const ruleOf = (name) => `/* === SET: ${name.toUpperCase()} === */\n:root:has(#set-${name}:checked), .${name} {\n${touched.map((k) => `  ${k}: ${over[name][k] ?? all[k]};`).join('\n')}\n}`
const tokensCss = [day, ...Object.keys(sets).map(ruleOf)].join('\n\n') + '\n'

// 2. What the parts use, and what they may not.
const pageCss = read('page.css'), used = [...new Set([...pageCss.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))]
const drawing = ['--t', '--hang', '--shape']
for (const u of used) if (!drawing.includes(u) && !(u in all)) no.push(`page.css asks for ${u}, tokens.json has none`)
const leaf = (o, p = []) => Object.entries(o).flatMap(([k, v]) => (v.$value !== undefined ? [[[...p, k], v.$value]] : leaf(v, [...p, k])))
const raw = leaf(tokens.primitive), purposes = leaf(tokens.semantic), values = leaf(tokens.component), parts = Object.keys(tokens.component)
const css = (path) => '--' + path.join('-')
for (const [p, v] of values) if (!/^\{semantic\./.test(v)) no.push(`${css(p)} skips the middle layer: ${v}`)
for (const [p, v] of raw) if (![...purposes, ...Object.values(sets).flatMap((s) => leaf(s.semantic))].some(([, x]) => x === `{primitive.${p.join('.')}}`)) no.push(`the raw value ${p.join('.')} (${v}) has no purpose`)
for (const [p] of values) if (!used.includes(css(p))) no.push(`${css(p)} hangs on nothing: page.css does not use it`)
for (const u of used) if (!drawing.includes(u) && !values.some(([p]) => css(p) === u)) no.push(`page.css takes ${u}, which is not a value of a part`)
const LITERAL = /#[0-9a-f]{3,8}\b|(?<![\w.])\d*\.?\d+(px|rem|em|ms|s|deg|vw|vh|svh)\b/gi
const byHand = pageCss.split('\n').flatMap((l, i) => [...l.replace(/"[^"]*"/g, '""').matchAll(LITERAL)].map((m) => ({ line: i + 1, value: m[0], context: l.trim().slice(0, 90) })))

// 3. Colours in pairs, in every set.
const PAIRS = [['page-text', 'page-ground'], ['steel-color', 'page-ground'], ['plate-request-text', 'plate-request-fill'], ['plate-ready-text', 'plate-ready-fill'], ['plate-waiting-text', 'plate-waiting-fill'], ['plate-agreed-text', 'plate-agreed-fill'], ['yes-text', 'yes-fill'], ['yes-undo-text', 'yes-undo-fill'], ['button-text', 'button-fill'], ['switch-on-text', 'switch-on-fill'], ['switch-off-text', 'page-ground']]
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const NAMES = ['morning', 'day', 'night'], at = (set, k) => over[set]?.[`--${k}`] ?? all[`--${k}`]
const contrast = PAIRS.map(([t, g]) => [t, g, ...NAMES.map((s) => ratio(at(s, t), at(s, g)))])
for (const [t, g, ...r] of contrast) r.forEach((v, i) => v < 4.5 && no.push(`${t} on ${g} is ${v.toFixed(2)} : 1 in the set «${NAMES[i]}»`))

// 4. The mobiles, judged from the drawing as written.
const drawn = drawAll(), arms = []
const judgeAll = (svgOf) => {
  for (const [name, { facts: f }] of Object.entries(drawn)) {
    const svg = svgOf(name), wide = name.endsWith('wide')
    if (!svg) { no.push(`the page has no mobile «${name}»`); continue }
    no.push(...judge(name, svg, { w: f.w, h: f.h, spine: wide && !/^(home|last)/.test(name) ? f.x : null, words: SCENES[name.split('-')[0]][wide ? 'wide' : 'narrow'].words }))
    arms.push(...balance(readMobile(svg)).map((b) => ({ name, ...b })))
  }
}

// 5. The page.
const n1 = (v) => +v.toFixed(2)
const scene = (name) => {
  const w = drawn[`${name}-wide`], n = drawn[`${name}-narrow`]
  const hit = ({ hit: h, w: W, h: H }) => (h ? `<label class="hit" for="yes" style="left:${n1((h.x / W) * 100)}%;top:${n1((h.y / H) * 100)}%;width:${n1((h.w / W) * 100)}%;height:${n1((h.h / H) * 100)}%"><span class="vh">Yes</span></label>` : '')
  const strip = (s) => s.replace(/class="(wide|narrow)" /, '')
  const halves = name === 'hours' ? '<i class="half night"></i><i class="half morning"></i><i class="rod night"></i><i class="fall night"></i>\n' : ''
  const f = w.facts
  const wide = `<div class="mobile wide" style="--hang:${(f.x / f.h).toFixed(5)};--shape:${f.w}/${f.h}">${strip(w.svg)}${hit(f)}</div>`
  const narrow = `<div class="mobile narrow">${strip(n.svg)}${hit(n.facts)}</div>`
  return name === 'hero' ? `${wide}\n<div class="scene narrow">${narrow}</div>` : `<div class="scene">${halves}${wide}\n${narrow}</div>`
}
const changed = new Set(Object.values(sets).flatMap((s) => leaf(s.semantic).map(([p]) => p.join('-')))).size
const counts = { raw: raw.length, purposes: purposes.length, values: values.length, parts: parts.length, changed }
const inline = `${tokensCss}\n${pageCss}`
const html = read('page.html').replace(/\{\{(\w+)\}\}/g, (_, k) => (k === 'css' ? inline : k === 'hang' ? (drawn['hero-wide'].facts.x / drawn['hero-wide'].facts.h).toFixed(5) : k in counts ? counts[k] : scene(k)))

const page = join(ROOT, 'index.html')
if (CHECK) {
  const live = readFileSync(page, 'utf8')
  judgeAll((name) => live.match(new RegExp(`<svg data-mobile="${name}".*?</svg>`))?.[0])
  // preview:optimize touches only <img>, preview:cta only its own band; the rest must be what these files give
  const same = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*<!-- fractera-cta:end -->/, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
  if (same(live) !== same(html)) no.push('index.html is stale: run node layers/build.mjs')
  if (read('tokens.css') !== tokensCss) no.push('tokens.css is stale')
} else {
  judgeAll((name) => drawn[name].svg)
  writeFileSync(join(HERE, 'tokens.css'), tokensCss)
  writeFileSync(page, html)
}
const validator = spawnSync(process.execPath, [join(HERE, 'skill/validate-tokens.cjs'), '--dir', HERE], { encoding: 'utf8' })
const facts = { counts, raw, purposes, values, parts, contrast, NAMES, arms, byHand, validator: validator.stdout.replaceAll(HERE, 'layers').trim(), validatorExit: validator.status, all, over, css, sets, touched: touched.length, leaf, day, refused: ratio(all['--primitive-color-white'], all['--primitive-color-vermilion']) }
const { layersMd } = await import('./report.mjs').catch((e) => { if (e.code === 'ERR_MODULE_NOT_FOUND') return {}; throw e })
if (layersMd) {
  const md = layersMd(facts)
  if (CHECK) { if (readFileSync(join(ROOT, 'LAYERS.md'), 'utf8') !== md) no.push('LAYERS.md is stale') } else writeFileSync(join(ROOT, 'LAYERS.md'), md)
}
if (no.length) { for (const n of no) console.log(`  - ${n}`); console.log(`===LAYERS_FAILED=== ${no.length}`); process.exit(1) }
console.log(`===LAYERS_OK=== ${counts.raw} raw values, ${counts.purposes} purposes, ${counts.values} values of ${counts.parts} parts; ${arms.length} arms, worst ${(Math.max(...arms.filter((a) => !a.tilt).map((a) => a.off)) * 100).toFixed(2)} % off; lowest contrast ${Math.min(...contrast.flatMap((c) => c.slice(2))).toFixed(2)}; written by hand in page.css: ${byHand.length}, the skill's script names ${(validator.stdout.match(/Line \d+/g) ?? []).length}`)
