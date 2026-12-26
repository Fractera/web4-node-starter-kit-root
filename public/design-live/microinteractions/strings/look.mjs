// What the browser is asked about the page in one window: where every word, every string and every button stands, and what is too near to what.
export function look() {
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], q1 = (s) => document.querySelector(s), box = (e) => e.getBoundingClientRect()
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim().replace(/\s+/g, ' ') || e.getAttribute('aria-label') || e.tagName).slice(0, 34)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')

  // the words, line by line, as high as their letters are
  const lines = [], walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), HOLD = 'p,h1,h2,h3,li,a,button,summary,th,td'
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement; if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), r = document.createRange(); r.selectNodeContents(t)
    for (const b of r.getClientRects()) if (b.width > 1.5) { const mid = (b.top + b.bottom) / 2; lines.push({ e, h: e.closest(HOLD) ?? e, l: b.left, r: b.right, t: mid - size * 0.38, b: mid + size * (/[gjpqy,;]/.test(t.data) ? 0.52 : 0.36), size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none') bad.push(`capitals by style: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  let side = Infinity; for (const q of lines) side = Math.min(side, q.l)
  const cross = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) if (lines[i].h !== lines[j].h && cross(lines[i], lines[j])) bad.push(`a word on a word: ${name(lines[i].e)} and ${name(lines[j].e)}`)

  // the strings, point by point
  const strings = [], far = (p, q) => Math.hypot(Math.max(q.l - p.x, 0, p.x - q.r), Math.max(q.t - p.y, 0, p.y - q.b))
  for (const e of main.querySelectorAll('.strings path')) {
    if (!seen(e) || !e.closest('svg').checkVisibility()) continue
    const m = e.getScreenCTM(), c = getComputedStyle(e), n = e.classList.contains('peg') || e.classList.contains('knot') ? 1 : 160, long = e.getTotalLength(), half = parseFloat(c.strokeWidth) / 2, pts = []
    for (let i = 0; i < n; i++) { const p = e.getPointAtLength(n > 1 ? (long * i) / (n - 1) : 0); pts.push({ x: p.x * m.a + m.e, y: p.y * m.d + m.f }) }
    strings.push({ e, half, pts, id: e.dataset.s, scene: e.closest('.strings'), kind: ['peg', 'hole', 'wall', 'knot'].find((k) => e.classList.contains(k)) ?? 'string', large: e.classList.contains('large'), stroke: c.stroke })
  }
  let near = Infinity, own = Infinity
  for (const s of strings) for (const q of lines) {
    if (s.kind === 'hole' || (s.large && q.e.closest('.in-disc'))) continue
    const lab = q.e.closest('.lab'), mine = lab && lab.parentElement === s.scene && (s.kind === 'string' ? lab.dataset.own === s.id : s.kind === 'peg'), disc = lab?.classList.contains('in-disc') && s.scene === lab.parentElement
    if (disc) continue
    const d = Math.min(...s.pts.map((p) => far(p, q))) - s.half, need = mine ? 4 : s.kind === 'wall' ? 10 : 16
    if (mine) own = Math.min(own, d); else if (s.kind !== 'wall') near = Math.min(near, d)
    if (d < need) bad.push(`${d.toFixed(0)} px from ${mine ? 'its own string' : `the ${s.kind} ${s.id ?? ''}`} to ${name(q.e)}`)
  }
  for (const q of main.querySelectorAll('.in-disc p')) { if (!seen(q)) continue; const s = strings.find((k) => k.large && k.scene.contains(q)), r = document.createRange(); r.selectNodeContents(q); for (const b of r.getClientRects()) for (const [x, y] of [[b.left, b.top], [b.right, b.top], [b.left, b.bottom], [b.right, b.bottom]]) if (Math.hypot(x - s.pts[0].x, y - s.pts[0].y) > s.half - 6) bad.push(`words over the edge of the large knot (${Math.round(Math.hypot(x - s.pts[0].x, y - s.pts[0].y) - s.half)} px)`) }

  // a held string is two straight lines that meet at the peg; a string ends where it leaves the window or in a round end inside it
  let gap = 0, held = 0, quiet = 0; const pegs = strings.filter((s) => s.kind === 'peg'), S = strings.filter((s) => s.kind === 'string')
  for (const s of S) {
    const waits = s.e.classList.contains('is-held'), n = s.e.getAttribute('d').match(/-?[\d.]+/g).map(Number), m = s.e.getScreenCTM()
    if (waits && !s.e.closest('#scene[data-said=yes]')) { held++; const c = { x: n[2] * m.a + m.e, y: n[3] * m.d + m.f }, d = Math.min(...pegs.map((p) => Math.hypot(p.pts[0].x - c.x, p.pts[0].y - c.y))); gap = Math.max(gap, d); if (n.length !== 6) bad.push(`a held string that is not two lines: ${s.id}`); if (d > 1) bad.push(`${d.toFixed(1)} px between the peg and its string: ${s.id}`) } else quiet++
    if (getComputedStyle(s.e).strokeLinecap !== 'round') bad.push(`an end that is not round: ${s.id}`)
  }
  const mix = document.createElement('i'), colour = (v) => { mix.style.color = `var(${v})`; document.body.append(mix); const c = getComputedStyle(mix).color; mix.remove(); return c }, lit = ['--waits', '--press'].map(colour)
  for (const e of main.querySelectorAll('*')) { if (!seen(e)) continue; const c = getComputedStyle(e); if ([c.backgroundColor, c.color, c.stroke, c.borderTopColor].some((v) => lit.includes(v)) && !e.matches('.is-held,.peg,#yes,#yes *')) bad.push(`yellow-green on ${name(e)}`) }
  for (const s of S) if (s.e.classList.contains('is-held') !== lit.includes(s.stroke) && !s.e.closest('#scene[data-said=yes]')) bad.push(`a string of the wrong colour: ${s.id}`)

  // what is pressed
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen); let air = Infinity
  for (const a of press) {
    a.scrollIntoView({ block: 'center' }); const b = box(a), dy = scrollY, k = { l: b.left, r: b.right, t: b.top + dy, b: b.bottom + dy }, c = getComputedStyle(a), solid = a.matches('.btn,button')
    if (a.offsetHeight < 44 || a.offsetWidth < 44) bad.push(`${a.offsetWidth} × ${a.offsetHeight} to press: ${name(a)}`)
    if (b.left < 4 || b.right > vw - 4) bad.push(`a button cut by the window: ${name(a)}`)
    if (a.scrollWidth > a.clientWidth + 1 && c.whiteSpace === 'nowrap') bad.push(`words wider than their button: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${name(a)}`)
    a.focus({ preventScroll: true, focusVisible: true }); if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    const o = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`)
    if (solid) {
      for (const q of lines) if (!a.contains(q.e)) { const d = Math.hypot(Math.max(k.l - q.r, 0, q.l - k.r), Math.max(k.t - q.b, 0, q.t - k.b)); air = Math.min(air, d); if (d < 11.6) bad.push(`${d.toFixed(0)} px between ${name(a)} and ${name(q.e)}`) }
      for (const s of strings) if (s.kind !== 'hole') { const d = Math.min(...s.pts.map((p) => far(p, k))) - s.half; air = Math.min(air, d); if (d < 11.6) bad.push(`${d.toFixed(0)} px between ${name(a)} and the ${s.kind} ${s.id ?? ''}`) }
      for (const z of press) if (z !== a && z.matches('.btn,button')) { const y = box(z), d = Math.hypot(Math.max(b.left - y.right, 0, y.left - b.right), Math.max(b.top - y.bottom, 0, y.top - b.bottom)); if (d < 11.6) bad.push(`${d.toFixed(0)} px between ${name(a)} and ${name(z)}`) }
    }
  }
  document.activeElement.blur(); scrollTo(0, 0)
  for (const h of main.querySelectorAll('h1,h2,h3')) { if (!seen(h)) continue; const rows = []; for (const q of lines) if (h.contains(q.e)) { const y = Math.round(q.t); const row = rows.find((w) => Math.abs(w.y - y) < q.size * 0.5); if (row) { row.l = Math.min(row.l, q.l); row.r = Math.max(row.r, q.r) } else rows.push({ y, l: q.l, r: q.r }) } const wide = Math.max(...rows.map((w) => w.r - w.l)); if (rows.length > 1 && rows.at(-1).r - rows.at(-1).l < wide * 0.28) bad.push(`a word left alone at the end of a heading: ${name(h)}`) }
  for (const c of [document.body, ...main.querySelectorAll('*')].map((e) => getComputedStyle(e))) if (c.boxShadow !== 'none' || c.textShadow !== 'none' || /gradient/.test(c.backgroundImage) || c.backdropFilter !== 'none' || c.filter !== 'none') bad.push('a shadow, a gradient or a blur')
  const levels = [...main.querySelectorAll('h1,h2,h3')].map((h) => +h.tagName[1]); if (levels[0] !== 1 || levels.filter((l) => l === 1).length !== 1 || levels.some((l, i) => i && l - levels[i - 1] > 1)) bad.push('a skipped level of heading')
  const big = parseFloat(getComputedStyle(q1('h1')).fontSize); for (const q of lines) if (q.e.closest('.hero') && !q.e.closest('h1') && q.size >= big) bad.push(`as large as the headline: ${name(q.e)}`)
  const end = box(q1('#last')).bottom - Math.max(...lines.filter((q) => q.e.closest('#t-last')).map((q) => q.b)); if (end < 32) bad.push(`the last words end ${Math.round(end)} px above the end of their section`)
  const y = box(q1('#yes')), still = ['h1', '.say', '.facts', '#jobs', '#last'].map((s) => Math.round(box(q1(s)).top)).concat(main.scrollHeight)
  return { bad: [...new Set(bad)], yes: Math.round(y.bottom), spot: [Math.round((y.left + y.right) / 2), Math.round((y.top + y.bottom) / 2)], still, near, own, air, side, gap, held, quiet, end, smallest: Math.min(...lines.map((q) => q.size)), press: press.length, headings: levels.length, height: main.scrollHeight, texts: lines.map(({ e, h, ...q }) => ({ ...q, name: name(e) })) }
}
