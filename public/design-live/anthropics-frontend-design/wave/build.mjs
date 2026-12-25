#!/usr/bin/env node
// The drawing of this page. Every bar is one word; its height is the number of its letters. Nothing else is decided here.
//   node public/anthropics-frontend-design/wave/build.mjs           writes the bars and the counted numbers into index.html
//   node public/anthropics-frontend-design/wave/build.mjs --check   writes nothing, exit 1 when the page and the sentences differ
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const PAGE = fileURLToPath(new URL('../index.html', import.meta.url))
const S = JSON.parse(readFileSync(new URL('./sentences.json', import.meta.url), 'utf8'))

const words = (t) => t.trim().split(/\s+/)
const bare = (w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')
const letters = (w) => (w.match(/[\p{L}\p{N}]/gu) ?? []).length
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const total = { bars: 0, notes: 0 }
let html = readFileSync(PAGE, 'utf8')
const before = html
const put = (name, body) => {
  const a = `<!--w:${name}-->`, z = `<!--/w:${name}-->`
  const s = html.indexOf(a), e = html.indexOf(z)
  if (s < 0 || e < s) throw new Error(`no marks ${a} … ${z} in index.html`)
  html = html.slice(0, s + a.length) + body + html.slice(e)
}

for (const [name, n] of Object.entries(S)) {
  const list = words(n.text)
  const lit = new Set(n.lit ?? []), say = new Set(n.say ?? []), cuts = n.lines ?? [list.length]
  if (cuts.reduce((a, b) => a + b, 0) !== list.length) throw new Error(`${name}: lines ${cuts.join('+')} are not ${list.length} words`)
  let at = 0
  const out = cuts.map((c) => {
    const bars = list.slice(at, at + c).map((w, k) => {
      const i = at + k, b = bare(w)
      const cls = i < (n.heard ?? 0) || lit.has(i) ? ' class="h"' : ''
      return `<i${cls} data-w="${esc(b)}" style="--n:${letters(w)}">${say.has(i) ? `<b>${esc(b)}</b>` : ''}</i>`
    }).join('')
    at += c
    return cuts.length > 1 ? `<span class="ln">${bars}</span>` : bars
  }).join('')
  put(name, out)
  if (html.includes(`<!--w:${name}-text-->`)) put(`${name}-text`, n.text.replace(/&/g, '&amp;'))
  total.bars += list.length
  if (!n.again) total.notes++
}
put('count-bars', String(total.bars))
put('count-notes', String(total.notes))

console.log(Object.entries(S).map(([k, n]) => `${k}: ${words(n.text).length} words, tallest ${Math.max(...words(n.text).map(letters))}`).join('\n'))
console.log(`${total.bars} bars, ${total.notes} different sentences`)
if (process.argv.includes('--check')) { if (html !== before) { console.log('===WAVE_STALE==='); process.exit(1) } console.log('===WAVE_OK===') }
else { writeFileSync(PAGE, html); console.log(html === before ? '===WAVE_UNCHANGED===' : '===WAVE_WRITTEN===') }
