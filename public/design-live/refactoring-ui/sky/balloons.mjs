// Draws the balloons of list.mjs, all from one outline, and refuses: a held balloon with the tone of one that has gone, or one that has gone with the
// colour of a held one · another number of held ones than promised · neighbours of one size · balloons that touch · a balloon with words that leaves the
// window · a balloon that leaves the roof, or could leave the house by a door · an hour of the night that is higher than it has been in the air.
import { GREY, RING, SCENES, TAGS } from './list.mjs'
export const problems = []
const no = (t) => problems.push(t), n1 = (z) => +z.toFixed(1), V = ['d', 't', 'm'], P = { d: '', t: 't', m: 'm' }
export const TALL = 1.2 // a balloon is a little longer than wide

// one closed outline in a field of 100 by 120; the last 5.5 of its length are the knot
export const OUTLINE = 'M50 0C78 0 100 21 100 49C100 77 78 99 52.5 114.5L54 120H46L47.5 114.5C22 99 0 77 0 49C0 21 22 0 50 0Z'
export const EMPTY = 'M0 8C0 2 12 0 28 1C46 2 58 5 72 6C82 6.6 88 6.4 93 6L98 2V13L93 10C80 11 60 13 30 13H8C3 13 0 12 0 8Z' // limp on the ground, nothing in it yet
export const FILLING = 'M50 28C68 28 78 42 78 58C78 80 62 96 53 113L54.5 120H45.5L47 113C38 96 22 80 22 58C22 42 32 28 50 28Z' // half full
const bez = (a, b, c, d) => Array.from({ length: 24 }, (_, i) => { const t = i / 24, u = 1 - t; return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]) })
export const RIM = [...bez([50, 0], [78, 0], [100, 21], [100, 49]), ...bez([100, 49], [100, 77], [78, 99], [52.5, 114.5]), [52.5, 114.5], [54, 120], [46, 120], ...bez([47.5, 114.5], [22, 99], [0, 77], [0, 49]), ...bez([0, 49], [0, 21], [22, 0], [50, 0])]
const loose = (b) => { const out = []; for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t, x = 3 * u * t * t * 3 + t ** 3 * 14, y = 3 * u * u * t * 40 + 3 * u * t * t * 76 + t ** 3 * 100; out.push([b.cx + (b.bend * x * b.c) / 100, b.y + b.h + (y * b.c) / 100]) } return out }
const rim = (b) => RIM.map(([x, y]) => [b.x + (x * b.w) / 100, b.y + (y * b.h) / 120])
const gap = (A, B) => { let m = Infinity; for (const [x, y] of A) for (const [p, q] of B) m = Math.min(m, Math.hypot(x - p, y - q)); return m }
const inside = ([x, y], poly) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) on = !on } return on }

export const scenes = {}
export const count = { balloons: 0, held: 0, up: 0, empty: 0, filling: 0 }
for (const [id, s] of Object.entries(SCENES)) {
  scenes[id] = { ...s, at: {} }
  for (const v of V) {
    const [W, H, ground] = s.frame[v], list = s.list.map((q) => {
      const a = q[v], b = { ...q, bend: q.bend ?? 1 }
      if (q.state === 'held') { [b.x, b.w, b.c, b.f] = a; b.h = b.w * TALL; b.y = ground - RING - b.c - b.h; if (q.tone) no(`${id}, ${q.id}: held, and grey`) }
      else { [b.x, b.y, b.w, b.c, b.f] = a; b.h = b.w * TALL; if (!GREY[q.tone]) no(`${id}, ${q.id}: has gone, and has no grey`) }
      if (q.state === 'empty') { b.y = ground - b.w * 0.13 } else if (q.state === 'filling') b.y = ground - RING - b.h
      if (q.clock) { const [h, m] = q.clock.split(':').map(Number), up = 420 - (h * 60 + m), [off, step] = s.climb[v]; if (up <= 0 || up > 440) no(`${q.id}: ${q.clock} is not in this night`); b.y = ground - off - up * step - b.h; b.air = up }
      b.cx = b.x + b.w / 2
      return b
    })
    scenes[id].at[v] = { W, H, ground, list }
    const kept = list.filter((b) => b.state === 'held')
    if (kept.length !== s.held) no(`${id} ${v}: ${kept.length} held, ${s.held} promised`)
    if (kept.length > 1 && new Set(kept.map((b) => b.c)).size !== kept.length) no(`${id} ${v}: two cords of one length`)
    list.forEach((b, i) => {
      const say = (t) => no(`${id} ${v}, ${b.id}: ${t}`), next = list[i + 1]
      if (next && Math.abs(b.w - next.w) < 0.06 * Math.max(b.w, next.w)) say(`as large as the next: ${b.w} and ${next.w}`)
      if (b.f && !['asks', 'last', 'step3'].includes(id) && (b.x < 2 || b.x + b.w > W - 2 || b.y < 2)) say('a balloon with words leaves the window')
      if (s.layers || b.state === 'empty' || b.state === 'filling') return
      for (const o of list.slice(i + 1)) { const k = gap([...rim(b), ...(b.state === 'up' ? loose(b) : [])], [...rim(o), ...(o.state === 'up' ? loose(o) : [])]); if (k < 7) say(`${Math.round(k)} from ${o.id}`) }
      if (b.state === 'up' && b.y + b.h + b.c > ground - 6) say('its cord touches the ground')
    })
    if (s.walls) {
      const [l, r, eaves, top] = s.walls[v], roof = (x) => top + ((eaves - top) * Math.abs(x - (l + r) / 2)) / ((r - l) / 2)
      for (const b of list) for (const [x, y] of [...rim(b), ...loose(b)]) if (x < l + 5 || x > r - 5 || y < roof(x) + 5 || y > ground - 5) { no(`${id} ${v}, ${b.id}: leaves the house at ${Math.round(x)}, ${Math.round(y)}`); break }
      for (const [, , wide] of s.doors[v]) if (list.some((b) => b.w <= wide * 2)) no(`${id} ${v}: a balloon could leave by the door`)
    }
    if (s.climb) { const a = list.filter((b) => b.air); a.forEach((b, i) => { if (i && !(b.y + b.h > a[i - 1].y + a[i - 1].h)) no(`${id} ${v}: ${b.clock} is higher than ${a[i - 1].clock}`) }) }
  }
}
for (const s of Object.values(scenes)) for (const b of s.at.d.list) { count.balloons++; count[b.state]++ }
if (scenes.jobs.at.d.list.map((b) => b.state).join() !== 'up,up,up,up,held,held') no('four jobs have gone, posting and paying wait')

const vars = (o) => V.map((v) => Object.entries(o(v)).map(([k, x]) => `--${P[v]}${k}:${typeof x === 'number' ? n1(x) : x}`).join(';')).join(';')
export const size = (id) => vars((v) => { const { H, ground } = scenes[id].at[v]; return { H, g: ground } })
const skin = (d, box = '0 0 100 120') => `<svg class="skin" viewBox="${box}" aria-hidden="true"><path d="${d}"/></svg>`
const LOOSE = '<svg class="loose" viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden="true"><path d="M1 0C1 40 4 76 15 100"/></svg>'
export function draw(id, words, first = '') {
  const at = scenes[id].at
  return at.d.list.map((b, i) => {
    const pick = (v) => at[v].list[i], style = vars((v) => { const q = pick(v); return { x: q.x, y: q.y, w: q.w, ...(q.c === undefined ? {} : { c: q.c }), ...(q.f ? { f: q.f } : {}) } }), text = b.id === 'hero' ? first : words[b.id]
    if (b.d.length === 5 && !text) no(`${id}: nothing to say on ${b.id}`)
    if (b.state === 'empty') return `<div class="bal flat t${b.tone}" style="${style}">${skin(EMPTY, '0 0 100 13')}</div>`
    if (b.state === 'filling') return `<div class="bal half t${b.tone}" style="${style}">${skin(FILLING)}</div><i class="ring" style="${style}"></i>`
    const inner = text ? `<div class="in">${text}</div>` : '', cord = b.state === 'held' ? '<i class="cord"></i>' : ''
    const main = first && b.id === 'hero', tail = b.state === 'up' || main ? LOOSE : ''
    return `<div class="bal ${b.state === 'held' ? 'held' : `gone t${b.tone}`}${b.bend < 0 ? ' left' : ''}"${main ? ' id="balloon"' : ''} style="${style}">${skin(OUTLINE)}${cord}${tail}${inner}</div>${b.state === 'held' ? `<i class="ring" style="${style}"></i>` : ''}`
  }).join('')
}
export const rise = () => vars((v) => ({ rise: SCENES.hero.rise[v] }))

// the outline of the house, open at two narrow doors, and the two rules that lead to them
export function house() {
  const s = scenes.house
  return V.map((v) => {
    const { W, H, ground: f } = s.at[v], [l, r, e, t] = s.walls[v], D = Object.fromEntries(s.doors[v].map((d) => [d[0], d])), flat = s.doors[v].filter((d) => d[0] === 'floor')
    let p = D.left ? `M${l} ${D.left[1]}V${e}L${(l + r) / 2} ${t}L${r} ${e}V${D.right[1]}M${l} ${D.left[1] + D.left[2]}V${f}M${r} ${D.right[1] + D.right[2]}V${f}` : `M${l} ${f}V${e}L${(l + r) / 2} ${t}L${r} ${e}V${f}M${l} ${f}`
    if (flat.length) p += flat.map(([, a, w]) => `H${a}M${a + w} ${f}`).join('') + `H${r}`
    // where the floor is open, the line of the ground is open too: it is drawn here, outside the house only
    const land = flat.length ? `<path class="rule" d="M0 ${f}H${l}M${r} ${f}H${W}"/>` : ''
    const rules = s.rules[v].map(([x, y, k]) => `M${x} ${y}${flat.length ? 'v' : 'h'}${k}`).join('')
    s.rules[v].forEach(([x, y, k], i) => { const d = s.doors[v][i], through = flat.length ? x > d[1] && x < d[1] + d[2] && y < f && y + k > f : y > d[1] && y < d[1] + d[2] && (i ? x < r && x + k > r : x < l && x + k > l); if (!through) no(`house ${v}: rule ${i + 1} misses its door`) })
    return `<svg class="wall on-${v}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${p}"/>${land}<path class="rule" d="${rules}"/></svg>`
  }).join('')
}

// the memory: a cord across the window, small tags close together and one large
export function tags(big) {
  const wave = (i) => Math.abs(Math.sin(i * 2.1 + 0.6)), out = { svg: '', text: '' }, all = {}
  for (const v of V) {
    const k = TAGS[v], list = []; let x = 0, i = 0
    const total = Array.from({ length: k.small }, (_, j) => k.w[0] + (k.w[1] - k.w[0]) * wave(j)).reduce((s, w) => s + w, 0) + k.big[0] + k.gap * k.small
    x = (k.W - total) / 2
    if (x < 8) no(`memory ${v}: the tags are ${Math.round(total)} wide in ${k.W}`)
    for (let j = 0; j <= k.small; j++) {
      if (j === k.before) { list.push({ x, y: k.cord + k.big[2], w: k.big[0], h: k.big[1], big: true }); x += k.big[0] + k.gap }
      if (j === k.small) break
      const w = k.w[0] + (k.w[1] - k.w[0]) * wave(j), h = k.h[0] + (k.h[1] - k.h[0]) * wave(j + 7)
      list.push({ x, y: k.cord + 14 + 26 * wave(j + 3), w, h, day: [...TAGS.older.slice(TAGS.older.length - k.before), ...TAGS.newer][i++] }); x += w + k.gap
    }
    all[v] = list
    const cut = 9, tag = (q) => `M${n1(q.x + cut)} ${n1(q.y)}H${n1(q.x + q.w - cut)}L${n1(q.x + q.w)} ${n1(q.y + cut)}V${n1(q.y + q.h)}H${n1(q.x)}V${n1(q.y + cut)}Z`
    out.svg += `<svg class="tags on-${v}" viewBox="0 0 ${k.W} ${k.H}" aria-hidden="true"><path class="tag" d="${list.map(tag).join('')}"/><path class="string" d="${list.map((q) => `M${n1(q.x + q.w / 2)} ${k.cord}V${n1(q.y + 10)}`).join('')}"/>${list.map((q) => `<circle cx="${n1(q.x + q.w / 2)}" cy="${n1(q.y + 13)}" r="3.5"/>`).join('')}</svg>`
    out.text += `<ol class="days on-${v}" role="list" aria-label="Dates of older notes">${list.filter((q) => !q.big).map((q) => `<li style="--x:${n1(q.x)};--y:${n1(q.y)};--w:${n1(q.w)}"><b>${q.day[0]}</b> ${q.day[1]}</li>`).join('')}</ol>`
    if (list.some((q) => q.y + q.h > k.H)) no(`memory ${v}: a tag is cut`)
  }
  const place = V.map((v) => { const q = all[v].find((z) => z.big); return `--${P[v]}x:${n1(q.x)};--${P[v]}y:${n1(q.y)};--${P[v]}w:${q.w};--${P[v]}h:${q.h}` }).join(';')
  return { html: `${out.svg}<figure class="note" style="${place}">${big}</figure>${out.text}`, size: vars((v) => ({ H: TAGS[v].H, g: TAGS[v].cord })) }
}

// the first screen again, small, without its words: once in greys and once with its colour
export function small(wait, G) {
  const { list, W, H, ground } = scenes.hero.at.d, bar = (x, y, w, h, c) => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`, one = (b) => `<path transform="translate(${b.x} ${n1(b.y)}) scale(${n1(b.w) / 100})" fill="${b.state === 'held' ? wait[500] : G[b.tone]}" stroke="${b.state === 'held' ? 'none' : G[500]}" stroke-width="${n1(300 / b.w)}" d="${OUTLINE}"/>`
  const h = list.find((b) => b.state === 'held')
  return `<svg class="small" viewBox="0 0 ${W} ${H}" aria-hidden="true">${bar(0, 0, W, H, G[100])}${list.map(one).join('')}${bar(h.cx - 3, h.y + h.h, 6, h.c, wait[500])}${bar(0, ground - 2, W, 4, G[900])}${bar(h.cx - 66, ground + 8, 132, 56, wait[500])}${[616, 560, 520].map((w, i) => bar(64, 214 + i * 126, w, 82, G[900])).join('')}${bar(64, 598, 560, 14, G[600])}${bar(64, 624, 380, 14, G[600])}${bar(64, 688, 230, 56, G[900])}${bar(64, 846, 560, 12, G[600])}</svg>`
}
