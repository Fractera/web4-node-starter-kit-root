// What the browser is asked about the page in one window: where every word, every shape and every button stands, and what is too near to what.
export function look() {
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], q1 = (s) => document.querySelector(s), box = (e) => e.getBoundingClientRect(), said = q1('#scene').dataset.said === 'yes'
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim().replace(/\s+/g, ' ') || e.getAttribute('aria-label') || e.tagName).slice(0, 34)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')

  // the words, line by line, as high as their letters are
  const lines = [], walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), HOLD = 'p,h1,h2,h3,li,a,button,summary,th,td'
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement; if (!t.data.trim() || e.closest('script,style') || !seen(e)) continue
    const c = getComputedStyle(e), size = parseFloat(c.fontSize), r = document.createRange(); r.selectNodeContents(t)
    for (const b of r.getClientRects()) if (b.width > 1.5) { const mid = (b.top + b.bottom) / 2; lines.push({ e, h: e.closest(HOLD) ?? e, l: b.left, r: b.right, t: mid - size * 0.38, b: mid + size * (/[gjpqy,;]/.test(t.data) ? 0.55 : 0.36), size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none') bad.push(`capitals by style: ${name(e)}`)
  }
  for (const q of lines) if (q.l < 8 || q.r > vw - 8) bad.push(`cut by the window: ${name(q.e)}`)
  let side = Infinity; for (const q of lines) side = Math.min(side, q.l)
  const cross = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) if (lines[i].h !== lines[j].h && cross(lines[i], lines[j])) bad.push(`a word on a word: ${name(lines[i].e)} and ${name(lines[j].e)}`)

  // the shapes, point by point; what another shape covers is not an edge that can be seen
  // an outline as points about five px apart: curves (C, S), straight lines and arcs of a circle that turn clockwise
  const flat = (d, k) => {
    const out = []; let x = 0, y = 0, a = 0, b = 0
    const go = (len, f) => { const n = Math.max(3, Math.ceil((len * k) / 5)); for (let i = 1; i <= n; i++) out.push(f(i / n)) }
    for (const [, c, rest] of d.matchAll(/([MCSLA])([^MCSLAZ]*)/g)) {
      const n = rest.match(/-?[\d.]+/g).map(Number), [X, Y] = n.slice(-2), [sx, sy] = [x, y]
      if (c === 'M') out.push([X, Y])
      else if (c === 'L') go(Math.hypot(X - sx, Y - sy), (t) => [sx + (X - sx) * t, sy + (Y - sy) * t])
      else if (c === 'A') { const r = n[0], half = Math.hypot(X - sx, Y - sy) / 2, up = Math.sqrt(Math.max(0, r * r - half * half)), ux = half ? (X - sx) / 2 / half : 0, uy = half ? (Y - sy) / 2 / half : 0, cx = (sx + X) / 2 - uy * up, cy = (sy + Y) / 2 + ux * up, from = Math.atan2(sy - cy, sx - cx), turn = 2 * Math.asin(Math.min(1, half / r)); go(turn * r, (t) => [cx + r * Math.cos(from + turn * t), cy + r * Math.sin(from + turn * t)]) }
      else { const [p, q, e, f] = c === 'C' ? n : [2 * sx - a, 2 * sy - b, n[0], n[1]]; go(Math.hypot(X - sx, Y - sy) * 1.1, (t) => { const u = 1 - t; return [u * u * u * sx + 3 * u * u * t * p + 3 * u * t * t * e + t * t * t * X, u * u * u * sy + 3 * u * u * t * q + 3 * u * t * t * f + t * t * t * Y] }); a = e; b = f }
      x = X; y = Y
    }
    return out
  }
  const shapes = [], far = (p, q) => Math.hypot(Math.max(q.l - p[0], 0, p[0] - q.r), Math.max(q.t - p[1], 0, p[1] - q.b))
  for (const e of main.querySelectorAll('.art path,#edge')) {
    if (!e.closest('svg').checkVisibility()) continue
    const m = e.getScreenCTM(), pts = flat(e.getAttribute('d'), m.a)
    for (const p of pts) { p[0] = p[0] * m.a + m.e; p[1] = p[1] * m.d + m.f }
    const x = pts.map((p) => p[0]), y = pts.map((p) => p[1])
    shapes.push({ e, pts, svg: e.closest('svg'), sec: e.closest('section'), id: e.dataset.s ?? 'the scene', l: Math.min(...x), r: Math.max(...x), t: Math.min(...y), b: Math.max(...y), waits: e.id === 'edge' ? !said : e.classList.contains('is-waits'), hill: !!e.closest('.hills'), fill: getComputedStyle(e).fill, cut: ['inlet', 'outlet'].includes(e.dataset.s) })
  }
  const inside = (p, s) => { if (p[0] < s.l || p[0] > s.r || p[1] < s.t || p[1] > s.b) return false; let c = false; for (let i = 0, j = s.pts.length - 1; i < s.pts.length; j = i++) { const [a, b] = [s.pts[i], s.pts[j]]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c } return c }
  const scene = shapes.find((s) => s.e.id === 'edge')
  shapes.forEach((s, i) => { const over = shapes.slice(i + 1).filter((q) => q.svg === s.svg || (s.hill && q === scene)); s.edge = s.cut ? [] : s.pts.filter((p) => p[0] > -2 && p[0] < vw + 2 && !over.some((q) => inside(p, q))) })
  const near = (r, q) => { let d = Infinity; if (q.l - 40 < r.r && q.r + 40 > r.l && q.t - 40 < r.b && q.b + 40 > r.t) for (const p of q.edge) { const k = far(p, r); if (k < d) d = k } return d }
  let word = Infinity, hill = Infinity
  for (const q of lines) for (const s of shapes) { if (s.sec !== q.e.closest('section')) continue; const d = near(q, s); if (s.hill) { hill = Math.min(hill, d); if (d < 1) bad.push(`the edge of the hill ${s.id} runs through ${name(q.e)}`) } else { word = Math.min(word, d); if (d < 15.9) bad.push(`${d.toFixed(0)} px from the edge of ${s.id} to ${name(q.e)}`) } }
  for (const e of main.querySelectorAll('.lab.in')) { if (!seen(e)) continue; const s = shapes.find((k) => k.id === e.dataset.own && k.svg.parentElement === e.parentElement); for (const q of lines) if (e.contains(q.e)) for (const p of [[q.l, q.t], [q.r, q.t], [q.l, q.b], [q.r, q.b]]) if (!inside(p, s)) bad.push(`outside its shape ${s.id}: ${name(q.e)}`) }
  // two waves in the window, and no more
  { const s = shapes.find((k) => k.id === 'huge'), sec = box(q1('#asks')), r = s.e.getAttribute('d').match(/-?[\d.]+/g).map(Number), m = s.e.getScreenCTM(), pts = s.pts, cx = (s.l + s.r) / 2, cy = (s.t + s.b) / 2, far2 = pts.map((p) => Math.hypot(p[0] - cx, p[1] - cy)), top = Math.max(...far2); let n = 0; for (let i = 0; i < pts.length; i++) { const a = far2.at(i - 1), b = far2[(i + 1) % pts.length]; if (far2[i] > a && far2[i] >= b && far2[i] > top - 6 && pts[i][0] > 0 && pts[i][0] < vw && pts[i][1] > sec.top && pts[i][1] < sec.bottom) n++ } if (n !== 2) bad.push(`${n} waves of the large edge in the window, not two`) }

  // the colour that waits
  const mix = document.createElement('i'), colour = (v) => { mix.style.color = `var(${v})`; document.body.append(mix); const c = getComputedStyle(mix).color; mix.remove(); return c }, lit = ['--t46', '--t40', '--t76'].map(colour), waits = shapes.filter((s) => s.waits).length
  for (const s of shapes) if (s.waits !== lit.includes(s.fill)) bad.push(`a shape of the wrong colour: ${s.id}`)
  for (const e of main.querySelectorAll('*')) { if (!seen(e) || e.closest('.bands')) continue; const c = getComputedStyle(e); if ([c.backgroundColor, c.color, c.borderTopColor].some((v) => lit.includes(v)) && !e.closest('#yes')) bad.push(`the colour that waits on ${name(e)}`) }

  // what is pressed
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen); let air = Infinity, high = Infinity
  for (const a of press) {
    a.scrollIntoView({ block: 'center' }); const b = box(a), dy = scrollY, k = { l: b.left, r: b.right, t: b.top + dy, b: b.bottom + dy }, c = getComputedStyle(a), solid = a.matches('.btn,button')
    high = Math.min(high, a.offsetHeight); if (a.offsetHeight < 48 || a.offsetWidth < 48) bad.push(`${a.offsetWidth} × ${a.offsetHeight} to press: ${name(a)}`)
    if (b.left < 4 || b.right > vw - 4) bad.push(`a button cut by the window: ${name(a)}`)
    if (a.scrollWidth > a.clientWidth + 1 && c.whiteSpace === 'nowrap') bad.push(`words wider than their button: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${name(a)}`)
    a.focus({ preventScroll: true, focusVisible: true }); if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    const o = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`)
    if (solid) {
      for (const q of lines) if (!a.contains(q.e)) { const d = Math.hypot(Math.max(k.l - q.r, 0, q.l - k.r), Math.max(k.t - q.b, 0, q.t - k.b)); air = Math.min(air, d); if (d < 11.6) bad.push(`${d.toFixed(0)} px between ${name(a)} and ${name(q.e)}`) }
      for (const s of shapes) if (!s.hill && s.sec === a.closest('section')) { const d = near(k, s); air = Math.min(air, d); if (d < 11.6) bad.push(`${d.toFixed(0)} px between ${name(a)} and the edge of ${s.id}`) }
      for (const z of press) if (z !== a && z.matches('.btn,button')) { const y = box(z), d = Math.hypot(Math.max(b.left - y.right, 0, y.left - b.right), Math.max(b.top - y.bottom, 0, y.top - b.bottom)); air = Math.min(air, d); if (d < 11.6) bad.push(`${d.toFixed(0)} px between ${name(a)} and ${name(z)}`) }
    }
  }
  document.activeElement.blur(); scrollTo(0, 0)
  for (const h of main.querySelectorAll('h1,h2,h3')) { if (!seen(h) || h.closest('.lab')) continue; const rows = []; for (const q of lines) if (h.contains(q.e)) { const y = Math.round(q.t); const row = rows.find((w) => Math.abs(w.y - y) < q.size * 0.5); if (row) { row.l = Math.min(row.l, q.l); row.r = Math.max(row.r, q.r) } else rows.push({ y, l: q.l, r: q.r }) } const wide = Math.max(...rows.map((w) => w.r - w.l)); if (rows.length > 1 && rows.at(-1).r - rows.at(-1).l < wide * 0.28) bad.push(`a word left alone at the end of a heading: ${name(h)}`) }
  for (const c of [document.body, ...main.querySelectorAll('*')].map((e) => getComputedStyle(e))) if (c.boxShadow !== 'none' || c.textShadow !== 'none' || /gradient/.test(c.backgroundImage) || c.backdropFilter !== 'none' || c.filter !== 'none') bad.push('a shadow, a gradient or a blur')
  const levels = [...main.querySelectorAll('h1,h2,h3')].map((h) => +h.tagName[1]); if (levels[0] !== 1 || levels.filter((l) => l === 1).length !== 1 || levels.some((l, i) => i && l - levels[i - 1] > 1)) bad.push('a skipped level of heading')
  const big = parseFloat(getComputedStyle(q1('h1')).fontSize); for (const q of lines) if (q.e.closest('.hero') && !q.e.closest('h1') && q.size >= big) bad.push(`as large as the headline: ${name(q.e)}`)
  const end = box(q1('#last')).bottom - Math.max(...lines.filter((q) => q.e.closest('#t-last')).map((q) => q.b)); if (end < 32) bad.push(`the last words end ${Math.round(end)} px above the end of their section`)
  const y = box(q1('#yes')), still = ['h1', '.say', '.facts', '#jobs', '#last'].map((s) => Math.round(box(q1(s)).top)).concat(main.scrollHeight)
  return { bad: [...new Set(bad)], yes: Math.round(y.bottom), spot: [Math.round((y.left + y.right) / 2), Math.round((y.top + y.bottom) / 2)], still, word, hill, air, high, side, waits, shapes: shapes.length, end, smallest: Math.min(...lines.map((q) => q.size)), press: press.length, headings: levels.length, height: main.scrollHeight, texts: lines.map(({ e, h, ...q }) => ({ ...q, name: name(e) })) }
}
