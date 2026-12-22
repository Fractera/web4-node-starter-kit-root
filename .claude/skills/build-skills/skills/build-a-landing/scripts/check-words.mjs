// check-words.mjs — is a public page ready to be found? Plain HTTP, no browser, no packages, no model: runs in an element and in the core.
//   node check-words.mjs <url of the English page> --phrase "<main phrase>" [--taken "<phrase of another page>;<…>"] [--local]
// --local: a preview (the canonical, sitemap and robots of the live address are not asked). RED stops the publication, YELLOW is looked at.
const args = process.argv.slice(2), url = args.find((a) => /^https?:/.test(a))
const opt = (n) => { const i = args.indexOf(`--${n}`); return i < 0 ? '' : args[i + 1] ?? '' }
const phrase = opt('phrase'), taken = opt('taken').split(';').map((s) => s.trim()).filter(Boolean), local = args.includes('--local')
if (!url || !phrase) { console.log('usage: node check-words.mjs <url> --phrase "<main phrase>" [--taken "a;b"] [--local]'); process.exit(2) }

const red = [], yellow = [], ok = []
const get = async (u) => { try { const r = await fetch(u, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; page-check)' } }); return { s: r.status, t: r.headers.get('content-type') ?? '', b: Buffer.from(await r.arrayBuffer()) } } catch (e) { return { s: 0, t: String(e.message), b: Buffer.alloc(0) } } }
const ent = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const dec = (s) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ent[e] ?? m)
const text = (h) => dec(h.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const stem = (w) => w.toLowerCase().replace(/ies$/, 'y').replace(/([^s])s$/, '$1')
const STOP = new Set('a an the in on for to of and or with your our is it its you what how why which who that this at by from as are be do does can one no not'.split(' '))
const words = (s) => (s.match(/[\p{L}\d]+/gu) ?? []).map(stem)
const says = (s, p) => { const t = new Set(words(s)), q = words(p).filter((w) => !STOP.has(w)); return q.length > 0 && q.every((w) => t.has(w)) }

const page = await get(url)
if (page.s !== 200) { console.log(`RED    ${url} answers ${page.s} ${page.t}`); console.log('===WORDS_RED=== 1'); process.exit(1) }
const html = page.b.toString('utf8'), origin = new URL(url).origin
const tag = (re) => dec((html.match(re) ?? [])[1] ?? '').trim()
const attr = (t, n) => dec((t.match(new RegExp(`\\s${n}="([^"]*)"`, 'i')) ?? [])[1] ?? '')
const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]), meta = (n) => attr(metas.find((m) => attr(m, 'name') === n || attr(m, 'property') === n) ?? '', 'content')
const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0])
const clean = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|template)\b[\s\S]*?<\/\1>/gi, '')
const heads = [...clean.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ n: +m[1], t: text(m[2]) })), h1 = heads.filter((h) => h.n === 1), h2 = heads.filter((h) => h.n === 2)
const main = (clean.match(/<main\b[\s\S]*<\/main>/i) ?? [clean])[0], count = words(text(main)).length

// 1 · title, description, H1
const title = tag(/<title[^>]*>([\s\S]*?)<\/title>/i), desc = meta('description')
if (!title) red.push('no title'); else { if (!says(title, phrase)) red.push(`the title does not say «${phrase}»: «${title}»`); if (title.length > 70) yellow.push(`the title has ${title.length} characters, a result usually shows about 60`) }
if (!desc) red.push('no description'); else if (desc.length < 80 || desc.length > 170) yellow.push(`the description has ${desc.length} characters (120–160)`)
if (h1.length !== 1) red.push(`${h1.length} H1 on the page, one is needed`)
if (h1[0] && !says(h1[0].t, phrase)) red.push(`the H1 does not say «${phrase}»: «${h1[0].t}»`)

// 2 · the headings are not spam
const same = h2.filter((h) => says(h.t, phrase))
if (same.length > 1) red.push(`the main phrase stands in ${same.length} H2, one at most: ${same.map((h) => `«${h.t}»`).join(', ')}`)
if (h2.length < 4) yellow.push(`${h2.length} H2: a landing usually has 7 to 15`)
const dup = h2.map((h) => h.t.toLowerCase()).filter((t, i, a) => a.indexOf(t) !== i); if (dup.length) red.push(`the same H2 twice: «${dup[0]}»`)
const inH2 = {}; for (const h of h2) for (const w of new Set(words(h.t).filter((x) => !STOP.has(x)))) inH2[w] = (inH2[w] ?? 0) + 1
for (const [w, n] of Object.entries(inH2)) if (h2.length >= 5 && n / h2.length > 0.4) (n / h2.length > 0.6 ? red : yellow).push(`«${w}» stands in ${n} of ${h2.length} H2`)
for (let i = 1; i < heads.length; i++) if (heads[i].n - heads[i - 1].n > 1) { yellow.push(`a level is skipped: H${heads[i - 1].n} → H${heads[i].n} «${heads[i].t}»`); break }
for (const p of taken) for (const [where, t] of [['title', title], ['H1', h1[0]?.t ?? ''], ...h2.map((h) => ['H2', h.t])]) if (says(t, p)) red.push(`the ${where} «${t}» takes «${p}», another page's phrase`)

// 3 · the page without a script, the grammar of the screens
if (count < 500) red.push(`${count} words in the server's HTML: the page is empty without a script, or too thin`)
const examples = (text(main).match(/(?:^|\s)(For example|For instance|Например),/g) ?? []).length
if (examples < 3) yellow.push(`${examples} cards «For example,»: the running example is not seen on the screens`)
if (/A native element of your node|The twelve natives|Hello,? agentic world/i.test(text(main))) red.push("the template's own text is still on the page")
if (/lorem ipsum|\bTODO\b|\bTBD\b/i.test(text(main))) red.push('a placeholder is left in the text')

// 4 · buttons and pictures
const as = [...main.matchAll(/<a\b[^>]*>/gi)].map((m) => attr(m[0], 'href'))
for (const u of new Set(as.filter((u) => /\/\/(t\.me|telegram\.me)\//.test(u)))) (/\?direct$/.test(u) ? yellow : red).push(`a button leads to Telegram: ${u} (calls go to https://fractera.ai; a channel's direct messages only by the person's word)`)
if (origin !== 'https://fractera.ai' && !as.some((u) => /^https:\/\/fractera\.ai(\/|$|\?|#)/.test(u))) red.push('no call to https://fractera.ai on the page')
const imgs = [...main.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]), noAlt = imgs.filter((i) => !/\salt=/.test(i))
if (noAlt.length) red.push(`${noAlt.length} pictures without an alt attribute`)
for (const [, id] of main.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${id}"`)) red.push(`a button leads down to #${id}, there is no such place`)

// 5 · structured data, the snippet, the doors of a search engine
const ld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => { try { return JSON.parse(m[1]) } catch { red.push('a JSON-LD script does not parse'); return null } }).filter(Boolean)
if (!ld.length) yellow.push('no JSON-LD')
const og = meta('og:image')
if (!og) red.push('no og:image')
const canon = attr(links.find((l) => /rel="canonical"/.test(l)) ?? '', 'href'), robots = meta('robots'), lang = attr((html.match(/<html\b[^>]*>/i) ?? [''])[0], 'lang')
if (/noindex/.test(robots)) (local ? yellow : red).push('the page says noindex')
if (lang && !lang.startsWith('en')) yellow.push(`the page is «${lang}»: search reads the English one`)
const tasks = [og ? get(new URL(og, local ? url : origin)).then(({ s, t, b }) => { if (s !== 200 || !t.startsWith('image/')) red.push(`the snippet answers ${s} ${t}`); else if (b.toString('latin1', 1, 4) === 'PNG') { const w = b.readUInt32BE(16), h = b.readUInt32BE(20); if (w !== 1200 || h !== 630) yellow.push(`the snippet is ${w}×${h}, not 1200×630`) } }) : null]
if (!local) {
  if (!canon) red.push('no canonical'); else if (new URL(canon, url).origin !== origin) red.push(`the canonical leads away: ${canon}`)
  tasks.push(get(`${origin}/sitemap.xml`).then(({ s, b }) => { const l = [...b.toString().matchAll(/<loc>([^<]*)/g)].map((m) => m[1].replace(/\/$/, '')); if (s !== 200) red.push(`sitemap.xml answers ${s}`); else if (![url, canon].filter(Boolean).some((u) => l.includes(u.replace(/\/$/, '')))) red.push(`the page is not in sitemap.xml (${l.length} addresses)`); else ok.push(`sitemap.xml: ${l.length} addresses, the page is there`) }))
  tasks.push(get(`${origin}/robots.txt`).then(({ s, b }) => { const t = b.toString(); if (s !== 200) red.push(`robots.txt answers ${s}`); else { if (/^disallow:\s*\/\s*$/im.test(t)) red.push('robots.txt closes the whole site'); if (!/^sitemap:/im.test(t)) yellow.push('robots.txt does not name the sitemap') } }))
  tasks.push(get(`${url.replace(/\/$/, '')}/index.md`).then(({ s, b }) => { if (s !== 200) yellow.push(`the machine copy index.md answers ${s}`); else if (h1[0] && !b.toString().replace(/\s+/g, ' ').includes(h1[0].t)) yellow.push('the machine copy does not carry the H1 of the page') }))
}
await Promise.all(tasks)

console.log(`${url}\n  title  ${title}\n  H1     ${h1.map((h) => h.t).join(' | ')}\n  H2     ${h2.length}, ${count} words, ${examples} examples, ${imgs.length} pictures, robots «${robots}»`)
for (const x of ok) console.log(`ok     ${x}`)
for (const x of yellow) console.log(`YELLOW ${x}`)
for (const x of red) console.log(`RED    ${x}`)
console.log(red.length ? `===WORDS_RED=== ${red.length}` : `===WORDS_OK=== ${yellow.length} to look at`)
process.exit(red.length ? 1 : 0)
