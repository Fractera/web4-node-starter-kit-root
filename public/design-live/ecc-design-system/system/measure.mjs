#!/usr/bin/env node
// node system/measure.mjs [page.html] — what the audit counts instead of guessing: contrast of every pigment with its letters, colors and
// distances typed by hand outside the tokens, sizes of type outside the scale, words in every section, states of what can be pressed.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const HERE = dirname(fileURLToPath(import.meta.url))
const T = JSON.parse(readFileSync(join(HERE, 'design-tokens.json'), 'utf8'))
const all = readFileSync(process.argv[2] ?? join(HERE, '..', 'index.html'), 'utf8').split('<!-- fractera-cta:start -->')[0]
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const pairs = Object.entries(T.letters).map(([p, l]) => [p, l, ratio(T.color[p], T.color[l])]).sort((a, b) => a[2] - b[2])
console.log('contrast', pairs.map(([p, l, r]) => `${p}/${l} ${r.toFixed(2)}`).join(' · '))
const css = all.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\* tokens:start \*\/[\s\S]*?\/\* tokens:end \*\//, '').replace(/\/\*[\s\S]*?\*\//g, '')
const body = all.slice(all.indexOf('<body>')).replace(/<script[\s\S]*?<\/script>/g, '')
console.log('colors by hand in the styles:', (css.match(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/gi) ?? []).length, '· gradients:', (css.match(/gradient\(/g) ?? []).length, '· shadows:', (css.match(/box-shadow|text-shadow|backdrop-filter/g) ?? []).length)
const px = css.match(/(?<![\w.-])\d*\.?\d+px/g) ?? []
console.log('px by hand in the styles:', px.length, '·', Object.entries(px.reduce((o, v) => ((o[v] = (o[v] ?? 0) + 1), o), {})).map(([k, v]) => `${k}×${v}`).join(' '))
console.log('type outside the scale:', (css.match(/font(?:-size)?:[^;}]*(?:var\(--W\)|max\()[^;}]*/g) ?? []).length, 'rules (sized by the chip of the fan)')
console.log('hover rules', (css.match(/:hover/g) ?? []).length, '· focus-visible', (css.match(/:focus-visible/g) ?? []).length, '· active', (css.match(/:active/g) ?? []).length, '· keyframes', (css.match(/@keyframes/g) ?? []).length, '· dark', /prefers-color-scheme:dark/.test(css))
for (const m of body.matchAll(/<(section|header)[^>]*id="([^"]+)"[\s\S]*?<\/\1>/g)) console.log(`words ${m[2]}: ${m[0].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length}`)
