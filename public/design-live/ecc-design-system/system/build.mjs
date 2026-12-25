#!/usr/bin/env node
// node public/ecc-design-system/system/build.mjs — one source, design-tokens.json: writes tokens.css and design-preview.html, and fills
// the marked places of ../index.html (the tokens, the fan and the audit from audit.json). «at» in audit.json is a piece of text; its
// real line number in index.html is found here, so a file:line on the page is never typed by hand. Run twice, it changes nothing.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const read = (f) => readFileSync(join(HERE, f), 'utf8')
const T = JSON.parse(read('design-tokens.json'))
const A = JSON.parse(read('audit.json')).dimensions
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const vars = []
const ref = (v) => String(v).replace(/^\{(\w+)\.([\w-]+)\}$/, (_, g, k) => `var(--${g}-${k})`)
for (const g of ['color', 'font', 'size', 'space', 'radius', 'part', 'line', 'time', 'scene']) for (const [k, v] of Object.entries(T[g])) vars.push([g, `--${g}-${k}`, ref(v)])
const groups = [...new Set(vars.map((v) => v[0]))]
const css = `:root{\n${groups.map((g) => '  ' + vars.filter((v) => v[0] === g).map((v) => `${v[1]}:${v[2]}`).join(';')).join(';\n')}\n}\n`
  + Object.entries(T.letters).map(([p, l]) => `.on-${p}{--bg:var(--color-${p});--fg:var(--color-${l})}`).join('\n')
writeFileSync(join(HERE, 'tokens.css'), `/* written by build.mjs from design-tokens.json */\n${css}\n`)

const fan = A.map((d, i) => `      <li class="chip on-${d.pigment}" style="--i:${i}"><a href="#mark-${d.n}"><b class="score">${d.score}</b><span class="name">${d.chip}</span><span class="fact">${esc(d.facts[0])}</span><span class="fact two">${esc(d.facts[1])}</span></a></li>`).join('\n')

const PAGE = join(HERE, '..', 'index.html')
let html = readFileSync(PAGE, 'utf8')
const put = (name, body, a = '<!-- ', b = ' -->') => {
  const s = `${a}${name}:start${b}`, e = `${a}${name}:end${b}`
  const i = html.indexOf(s), j = html.indexOf(e)
  if (i < 0 || j < 0) throw new Error(`index.html has no place «${name}»`)
  html = html.slice(0, i + s.length) + '\n' + body + '\n' + html.slice(j)
}
const rows = () => A.map((d) => {
  const line = (t) => { const i = html.indexOf(t); if (i < 0) throw new Error(`audit.json ${d.n}: «${t}» is not in index.html`); return html.slice(0, i).split('\n').length }
  const at = d.at ? ` <code>index.html:${line(d.at)}</code>` : ''
  return `        <li class="mark" id="mark-${d.n}"><div class="cell on-${d.pigment}"><b>${d.score}</b></div><div><h3>${esc(d.name)}</h3><p class="was">${d.before != null && d.before !== d.score ? `${d.before} before, ${d.score} now` : `${d.score} twice`}</p></div><p>${esc(d.example ?? '')}</p><p>${esc(d.fix ?? '')}${at}</p></li>`
}).join('\n')
put('tokens', css, '/* ', ' */')
put('fan', fan)
put('audit', rows()); put('audit', rows())
for (const d of A) html = html.replace(new RegExp(`(<span data-score="${d.n}">)[^<]*`, 'g'), `$1${d.score}`)
writeFileSync(PAGE, html)

const sw = Object.entries(T.color).map(([k, v]) => `<li style="background:${v};color:${T.color[T.letters[k] ?? 'ink']}"><b>${k}</b><code>${v}</code></li>`).join('')
const ty = Object.entries(T.size).reverse().map(([k, v]) => `<p style="font-size:${v}">Paint deck <code>${k}</code></p>`).join('')
const sp = Object.entries(T.space).map(([k, v]) => `<li><i style="width:${v}"></i><code>${k}</code></li>`).join('')
writeFileSync(join(HERE, 'design-preview.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Paint deck — the tokens of this page</title>
<style>*{box-sizing:border-box}body{margin:0;padding:40px clamp(20px,5vw,64px);background:${T.color.booth};color:${T.color.ink};font:18px/1.5 system-ui,sans-serif;color-scheme:light}h1{font-size:44px;margin:0 0 8px}h2{font-size:28px;margin:64px 0 16px}ul{list-style:none;margin:0;padding:0}code{font-size:15px}
.sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.sw li{padding:16px;min-height:150px;display:flex;flex-direction:column;justify-content:space-between}.sw b{font-size:18px}.ty p{margin:0;line-height:1.15;font-weight:700;overflow-wrap:anywhere}.ty code{font-weight:400}.sp li{display:flex;align-items:center;gap:16px;margin-bottom:8px}.sp i{height:24px;background:${T.color.ink}}
input{width:104px}label{display:inline-flex;gap:16px;align-items:center;font-size:18px}.try{background:${T.color.chalk};border-radius:var(--r,6px);padding:24px;max-width:420px;margin-top:16px}</style></head>
<body><h1>Paint deck</h1><p>Written by build.mjs from design-tokens.json. Opens without anything else.</p>
<h2>Color</h2><ul class="sw">${sw}</ul><h2>Size</h2><div class="ty">${ty}</div><h2>Space</h2><ul class="sp">${sp}</ul>
<h2>Corner</h2><label>Try another corner <input type="range" min="0" max="40" value="6" oninput="document.querySelector('.try').style.setProperty('--r',this.value+'px');this.nextElementSibling.textContent=this.value+' px'"><output>6 px</output></label><div class="try">A chip of the deck. Its corner is ${T.radius.chip}: real paint chips are cut, not rounded.</div></body></html>
`)
console.log('tokens.css, design-preview.html, index.html written')
