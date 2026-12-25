// node public/uupm-banner-design/signals/build.mjs [--check] — page.html + page.css + hoist.js + the drawn flags → index.html, the finished
// banners, and BANNERS.md. It refuses: a flag that is not its description, a light signal that does not spell its word, a banner with a
// word outside the safe zone, a colour pair under 4.5 : 1, and (--check) anything stale. Numbers on the page are counted here.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { INK, box, cloth, clips, drawn } from './flags.mjs'
import { compare } from './check.mjs'
import { banners, ratio, FOG } from './banners.mjs'
import { report } from './report.mjs'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '..', 'index.html'), MD = join(HERE, '..', 'BANNERS.md')
const read = (f) => readFileSync(join(HERE, f), 'utf8')
const check = process.argv.includes('--check'), no = []
const code = JSON.parse(read('code.json')), sizes = JSON.parse(read('sizes.json')), src = read('page.html')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// Flags
const use = (l, alt) => `<svg class="f" viewBox="0 0 ${box(l).join(' ')}" ${alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true" focusable="false"'}><use href="#f-${l}"/></svg>`
const flown = []
const fly = (l, alt) => { if (!code.flags[l]) no.push(`flag ${l} has no description`); flown.push(l); return use(l, alt) }
// The folded flag: the first quarter of flag G, with the edges of the layers under it.
const folded = `<svg class="f" viewBox="0 0 125 62" role="img" aria-label="Flag G, folded"><path fill="#A78700" d="M6 9H123V60H6z"/><path fill="#07286A" d="M44 9H84V60H44z"/><path fill="${INK.yellow}" d="M0 0H118V52H0z"/><path fill="${INK.blue}" d="M39 0H79V52H39z"/><path fill="${INK.black}" fill-opacity=".15" d="M0 40H118V52H0z"/></svg>`

// Light: a dot is 1 unit, a dash 3, the gap inside a letter 1, between letters 3, between words 7 (Pub. 102, chapter 1, section 3, paragraph 3)
const letter = (c) => { let x = 0, d = ''; for (const s of code.morse[c]) { const w = s === '.' ? 1 : 3; d += `M${x} 0h${w}v8h${-w}z`; x += w + 1 } return { n: x - 1, d } }
const morse = (text) => `<div class="letters" role="img" aria-label="${text} in long and short flashes">${text.split(' ').map((w) => `<span>${[...w].map((c) => { const q = letter(c); return `<i style="--n:${q.n}"><svg viewBox="0 0 ${q.n} 8" preserveAspectRatio="none"><path fill="${INK.yellow}" d="${q.d}"/></svg><b>${c}</b></i>` }).join('')}</span>`).join('')}</div>`

const names = (id) => { const s = sizes[id]; return `<p class="cap">${['phone', 'tablet', 'desk'].map((k) => `<span class="${k}">${s[k][0]} × ${s[k][1]}, ${s[k][2]}</span>`).join('')}</p>` }
let html = src
  .replace(/\{\{flag (\w)\|([^}]+)\}\}/g, (_, l, alt) => fly(l, alt))
  .replace(/\{\{bare (\w)\}\}/g, (_, l) => fly(l))
  .replace(/\{\{hoist (\w+)\|([^}]+)\}\}/g, (_, w, alt) => [...w].map((l, i) => fly(l, i ? `Flag ${l}` : `${alt}; flag ${l}`)).join(''))
  .replace('{{folded}}', () => { flown.push('G'); return folded })
  .replace(/\{\{morse ([A-Z ]+)\}\}/g, (_, t) => morse(t))
  .replace(/\{\{cap (\w+)\}\}/g, (_, id) => names(id))
const kinds = [...new Set(flown)].sort()
html = html.replace('{{symbols}}', () => `<svg class="sym" aria-hidden="true" focusable="false"><defs>${clips()}${kinds.map((l) => `<symbol id="f-${l}" viewBox="0 0 ${box(l).join(' ')}" overflow="visible">${drawn(l)}</symbol>`).join('')}</defs></svg>`)
  .replace('%FLAGS%', flown.length).replace('%KINDS%', kinds.length).replace('%SECTIONS%', Object.keys(sizes).length - 1)
const left = html.match(/\{\{[^}]*\}\}|%[A-Z]+%/)
if (left) no.push(`not filled: ${left[0]}`)

// Each kind that flies here against its description; then the light signal read back from the finished page.
let points = 0
for (const l of kinds) { const r = await compare(l, code.flags[l]); points += r.seen; no.push(...r.no) }
// Read with a second key, not with the table it was drawn from: the tree of the code, where a short flash turns left and a long one right.
const TREE = " ETIANMSURWDKGOHVF L PJBXCYZQ  "
const heard = (s) => (/^[.-]+$/.test(s) ? TREE[[...s].reduce((i, c) => 2 * i + (c === "." ? 1 : 2), 0)] ?? "?" : "?")
for (const m of html.matchAll(/<div class="letters" role="img" aria-label="([A-Z ]+) in long[^>]*>([\s\S]*?)<\/div>/g)) {
  const said = m[2].split('<span>').slice(1).map((w) => [...w.matchAll(/ d="([^"]+)"/g)].map((q) => heard([...q[1].matchAll(/h(\d)v/g)].map((k) => (k[1] === '1' ? '.' : k[1] === '3' ? '-' : '?')).join(''))).join('')).join(' ')
  if (said !== m[1]) no.push(`the light says «${said}», not «${m[1]}»`)
}

// Contrast of every pair of words and ground on the page
const PAIRS = [['black', INK.black, 'fog', FOG], ['black', INK.black, 'mid fog', '#B9C6CC'], ['black', INK.black, 'mist', '#E4EAEC'], ['black', INK.black, 'white', '#FFFFFF'], ['black', INK.black, 'yellow', INK.yellow], ['black', INK.black, 'red', INK.red], ['white', '#FFFFFF', 'black', INK.black], ['yellow', INK.yellow, 'black', INK.black], ['white', '#FFFFFF', 'blue', INK.blue], ['blue', INK.blue, 'fog', FOG]].map(([a, x, b, y]) => ({ a, b, r: ratio(x, y) }))
for (const p of PAIRS) if (p.r < 4.5) no.push(`${p.a} on ${p.b}: ${p.r.toFixed(2)}`)

// The proportions, written into the style from sizes.json
const ids = Object.keys(sizes).filter((k) => k !== 'what')
const at = (k) => ids.map((id) => `#${id}{aspect-ratio:${sizes[id][k][0]}/${sizes[id][k][1]}}`).join('') + `.cap .${k}{display:inline}`
const css = read('page.css').replace(/; \/\*sizes\*\/ comes from sizes.json/, '').replace(/\/\*[\s\S]*?\*\//g, '') + `@media (max-width:699.98px){${at('phone')}}@media (min-width:700px) and (max-width:68rem){${at('tablet')}}@media (min-width:68.01rem){${at('desk')}}`
const small = (s) => s.replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/([{;,])\n/g, '$1').replace(/;\n?}/g, '}').trim()
html = html.replace('/*css*/', () => small(css)).replace('/*js*/', () => read('hoist.js').trim())

const made = await banners({ check })
no.push(...made.no)
const words = src.replace(/<(style|script)>[\s\S]*?<\/\1>|\{\{[^}]*\}\}|<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\w/.test(w)).length
const md = report({ made, code, kinds, flown, points, sizes, ids, PAIRS })
// The scripts that come after this one (sizes and blurs of pictures, the shared band) write into index.html too: they are left out of the comparison.
const bare = (s) => s.replace(/<!-- fractera-cta:start -->[\s\S]*?<!-- fractera-cta:end -->\s*/g, '').replace(/<img\b[^>]*>/g, '<img>').replace(/\s+/g, ' ')
if (check) {
  if (!existsSync(OUT) || bare(readFileSync(OUT, 'utf8')) !== bare(html)) no.push('index.html is stale')
  if (!existsSync(MD) || readFileSync(MD, 'utf8') !== md) no.push('BANNERS.md is stale')
} else if (!no.length) { writeFileSync(OUT, html); writeFileSync(MD, md) }
console.log(`${flown.length} flags of ${kinds.length} kinds, ${points} points compared, ${ids.length} proportions, ${words} words, lowest contrast ${Math.min(...PAIRS.map((p) => p.r)).toFixed(2)}`)
console.log(no.length ? no.map((n) => '  - ' + n).join('\n') + '\n===SIGNALS_FAILED===' : '===SIGNALS_OK===')
process.exit(no.length ? 1 : 0)
