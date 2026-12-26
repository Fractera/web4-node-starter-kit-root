// What the browser is asked about the page in one window. The turned papers are first laid straight, so that a distance is a distance; then they are
// turned back and every word is looked for where it stands.
export function look() {
  scrollTo(0, 0)
  const vw = document.documentElement.clientWidth, main = document.querySelector('main'), bad = [], rad = Math.PI / 180
  const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }), box = (e) => e.getBoundingClientRect(), q1 = (s) => document.querySelector(s)
  const name = (e) => `${e.closest('section')?.id || 'first screen'} «${(e.textContent.trim().replace(/\s+/g, ' ') || e.getAttribute('aria-label') || e.className?.baseVal || e.className || e.tagName).slice(0, 34)}»`
  if (document.documentElement.scrollWidth > vw) bad.push('the page scrolls sideways')
  const SHEET = '.paper,.huge,.book', HOLD = 'p,h1,h2,h3,li,a,button,summary,th,td,dt,dd,figcaption', kids = (r) => { const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) { const e = w.currentNode.parentElement; if (w.currentNode.data.trim() && !e.closest('script,style') && seen(e)) all.push(w.currentNode) } return all }
  const nodes = kids(main)
  // as they stand: nothing cut by the window, no word under another paper
  for (const t of nodes) {
    const e = t.parentElement, r = document.createRange()
    for (const m of t.data.matchAll(/\S+/g)) {
      r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const b = box(r); if (b.width < 2) continue
      if (b.left < 8 || b.right > vw - 8) bad.push(`cut by the window: ${name(e)}`)
      const x = (b.left + b.right) / 2, y = (b.top + b.bottom) / 2; if (y > innerHeight - 4 || y < 0) scrollTo(0, scrollY + y - innerHeight / 2); const c = box(r), over = document.elementFromPoint((c.left + c.right) / 2, (c.top + c.bottom) / 2)
      if (over && !over.contains(e) && !e.contains(over) && over.closest(SHEET) !== e.closest(SHEET) ) bad.push(`under another paper: ${name(e)}`)
      if (over && e.closest('.paper') && over.closest('.paper') !== e.closest('.paper')) bad.push(`off its paper: ${name(e)}`)
      scrollTo(0, 0)
    }
  }
  // and the handwriting: its foot, its middle and its end lie on its own paper
  for (const h of main.querySelectorAll('.hand')) { if (!seen(h) || h.getAttribute('aria-hidden') === 'true') continue; h.scrollIntoView({ block: 'center' }); const b = box(h); for (const k of [0.06, 0.5, 0.94]) { const over = document.elementFromPoint(b.left + b.width * k, (b.top + b.bottom) / 2); if (!over || over.closest(SHEET) !== h.closest(SHEET)) bad.push(`handwriting off its paper: ${name(h)}`) } if (b.right > vw - 6) bad.push(`handwriting cut by the window: ${name(h)}`) } scrollTo(0, 0)
  // a line can be seen from its cross to its end
  for (const g of main.querySelectorAll('.sign .rule')) { if (!seen(g)) continue; g.scrollIntoView({ block: 'center' }); const b = box(g), l = Math.max(b.left, 4), r = Math.min(b.right, vw - 4); for (const k of [0.08, 0.35, 0.65, 0.92]) { const turn = (g.closest('.paper') ? parseFloat(getComputedStyle(g.closest('.paper')).getPropertyValue('--R')) : g.closest('.huge') ? -1.1 : 0) * rad, x = l + (r - l) * k, y = (b.top + b.bottom) / 2 + (x - (b.left + b.right) / 2) * Math.tan(turn), o = document.elementFromPoint(x, y); if (o && o.closest('.paper,.huge,.end') !== g.closest('.paper,.huge,.end')) bad.push(`a line under another paper: ${g.closest('.paper')?.id ?? g.closest('section').id}`) } } scrollTo(0, 0)
  const press = [...main.querySelectorAll('a,button,summary')].filter(seen)
  for (const a of press) {
    a.scrollIntoView({ block: 'center' }); const b = box(a), c = getComputedStyle(a)
    if (a.offsetHeight < 44 || a.offsetWidth < 44) bad.push(`${a.offsetWidth} × ${a.offsetHeight} to press: ${name(a)}`)
    if (b.left < 4 || b.right > vw - 4) bad.push(`a button cut by the window: ${name(a)}`)
    if (a.scrollWidth > a.clientWidth + 1 && c.whiteSpace === 'nowrap') bad.push(`words wider than their button: ${name(a)}`)
    if (!(a.textContent.trim() || a.querySelector('img[alt]'))) bad.push(`no name: ${name(a)}`)
    if (c.cursor !== 'pointer') bad.push(`no pointer: ${name(a)}`)
    a.focus({ preventScroll: true, focusVisible: true }); if (getComputedStyle(a).outlineStyle === 'none' || document.activeElement !== a) bad.push(`no visible focus: ${name(a)}`)
    const o = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2); if (o && !a.contains(o)) bad.push(`covered: ${name(a)}`)
  }
  document.activeElement.blur(); scrollTo(0, 0)
  const first = { yes: Math.round(Math.max(...[...document.querySelectorAll('#yes,#undo')].filter(seen).map((e) => box(e).bottom))), ask: Math.round(box(q1('#ask')).top), h1: Math.round(box(q1('h1')).top) }
  const still = ['h1', '.facts', '#jobs', '#last'].map((s) => Math.round(box(q1(s)).top)).concat(main.scrollHeight), at = box([...document.querySelectorAll('#yes,#undo')].find(seen)), spot = [Math.round((at.left + at.right) / 2), Math.round((at.top + at.bottom) / 2)]

  // the button keeps its air: to the lower edge of what can be seen of its sheet, and the turned sheet keeps its words off the edge of the window
  const air = Math.round(10 * (box(q1('#scene')).bottom - at.bottom)) / 10; if (air < 12) bad.push(`${air} px under the button on the first sheet`)
  let side = Infinity; for (const t of kids(q1('.huge'))) { const r = document.createRange(); r.selectNodeContents(t); for (const b of r.getClientRects()) if (b.width > 1) side = Math.min(side, b.left) } side = Math.round(10 * side) / 10; if (side < 18) bad.push(`${side} px from the edge of the window: the words of the large sheet`)

  // laid straight
  const style = document.createElement('style'); style.textContent = '.paper,.huge,.book{transform:none!important}'; document.head.append(style)
  const lines = []
  for (const t of nodes) {
    const e = t.parentElement, c = getComputedStyle(e), size = parseFloat(c.fontSize), r = document.createRange(); r.selectNodeContents(t)
    for (const b of r.getClientRects()) if (b.width > 1) { const mid = (b.top + b.bottom) / 2; lines.push({ e, h: e.closest(HOLD) ?? e, sheet: e.closest(SHEET), l: b.left, r: b.right, t: mid - size * 0.36, b: mid + size * (/[gjpqy,;()]/.test(t.data) ? 0.5 : 0.34), size, color: c.color }) }
    if (size < 13) bad.push(`${size.toFixed(1)} px: ${name(e)}`)
    if (c.textTransform !== 'none' || parseFloat(c.letterSpacing) > 0) bad.push(`capitals or wide letters by style: ${name(e)}`)
  }
  const cross = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1, rect = (e) => { const b = box(e); return { l: b.left, r: b.right, t: b.top, b: b.bottom } }
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.h !== b.h && a.sheet === b.sheet && cross(a, b)) bad.push(`a word on a word: ${name(a.e)} and ${name(b.e)}`) }
  let near = Infinity, nearSlip = Infinity
  for (const p of main.querySelectorAll('.paper')) {
    if (!seen(p)) continue
    const k = rect(p), slip = p.offsetWidth < 235, need = slip ? 13 : 20, own = lines.filter((q) => q.sheet === p), flap = p.querySelector('.flap'), fold = flap ? box(flap) : null
    for (const q of own) { const d = Math.min(q.l - k.l, k.r - q.r, q.t - k.t, k.b - q.b); slip ? (nearSlip = Math.min(nearSlip, d)) : (near = Math.min(near, d)); if (d < need - 0.3) bad.push(`${d.toFixed(1)} px to the edge of its paper: ${name(q.e)}`); if (fold && cross(q, { l: fold.left - 4, r: fold.right, t: fold.top, b: fold.bottom + 4 })) bad.push(`a word on the folded corner: ${name(q.e)}`) }
    for (const h of p.querySelectorAll('.sign .hand')) { const ink = rect(h), H = ink.b - ink.t, body = { ...ink, b: ink.b - H * 0.06 }; for (const q of own) if (cross(q, body)) bad.push(`handwriting over a printed word: ${name(q.e)}`); for (const b of p.querySelectorAll('button')) if (seen(b) && cross(rect(b), ink)) bad.push('handwriting over the button'); if (ink.r > Math.min(k.r - need, vw - 6)) bad.push(`handwriting at the edge of its paper: ${p.id}`) }
  }
  for (const h of main.querySelectorAll('.mend')) { const ink = rect(h), own = h.closest('li'); for (const q of lines) if (q.sheet === h.closest('.paper') && q.h !== own && cross(q, { l: ink.l, r: ink.r, t: ink.t - 3, b: ink.b + 3 })) bad.push(`a correction by hand touches another line: ${name(q.e)}`) }
  const book = q1('.book'), page = rect(book); for (const h of book.querySelectorAll('.hand')) { const ink = rect(h); if (ink.r > Math.min(page.r, vw) - 20) bad.push(`handwriting off the notebook: ${h.getAttribute('aria-label')}`); for (const q of lines) if (q.sheet === book && cross(q, ink)) bad.push(`handwriting over a printed word: ${name(q.e)}`) }
  // coral: a waiting line and «Yes», nothing else; a line that waits is empty, a line that is signed is not
  const lit = [...getComputedStyle(document.documentElement).cssText ? ['--wait', '--glow'] : ['--wait', '--glow']].map((v) => { const s = document.createElement('i'); s.style.color = `var(${v})`; document.body.append(s); const c = getComputedStyle(s).color; s.remove(); return c })
  let waiting = 0, signed = 0
  for (const e of main.querySelectorAll('*')) { if (!seen(e) || e.closest('defs')) continue; const c = getComputedStyle(e); if ([c.backgroundColor, c.color, c.stroke, c.borderTopColor].some((v) => lit.includes(v)) && !e.closest('.waits') && e.id !== 'yes') bad.push(`coral on ${name(e)}`) }
  for (const s of main.querySelectorAll('.sign')) { if (!seen(s)) continue; const on = lit.includes(getComputedStyle(s).color), h = s.querySelector('.hand'), full = !!h && h.getAttribute('aria-hidden') !== 'true'; if (on) waiting++; if (full) signed++; if (on && full) bad.push('a line that waits and is signed'); if (s.closest('.is-signed') && !full) bad.push(`a signed line without its writing: ${s.closest('.paper').id}`) }
  for (const c of [document.body, ...main.querySelectorAll('*')].map((e) => getComputedStyle(e))) if (c.boxShadow !== 'none' || c.textShadow !== 'none' || /gradient/.test(c.backgroundImage) || c.backdropFilter !== 'none' || c.filter !== 'none') bad.push('a shadow, a gradient or a blur')
  for (const i of document.images) if (!i.getAttribute('width') || !i.getAttribute('height') || !i.hasAttribute('alt')) bad.push(`a picture without its size or its alt: ${i.src}`)
  const levels = [...main.querySelectorAll('h1,h2,h3')].map((h) => +h.tagName[1]); if (levels[0] !== 1 || levels.filter((l) => l === 1).length !== 1 || levels.some((l, i) => i && l - levels[i - 1] > 1)) bad.push('a skipped level of heading')
  // the letters of every line, counted one by one where they stand
  const letters = (p) => { const rows = new Map(), r = document.createRange(); for (const t of kids(p)) for (let i = 0; i < t.length; i++) { r.setStart(t, i); r.setEnd(t, i + 1); const b = box(r); if (b.width) { const y = Math.round((b.top + b.bottom) / 8); const k = rows.has(y) ? y : rows.has(y - 1) ? y - 1 : rows.has(y + 1) ? y + 1 : y; rows.set(k, (rows.get(k) ?? '') + t.data[i]) } } return [...rows.values()].map((s) => s.trim()).filter(Boolean) }
  const running = [...main.querySelectorAll('p')].filter((p) => seen(p) && !p.closest('.paper,.raw,.notes') && !p.matches('.facts,.guest,.send,.marks,.free,.acts')), full = [], ends = []
  for (const p of running) { const l = letters(p).map((s) => s.length); l.forEach((n, i) => (i < l.length - 1 ? full : ends).push(n)); if (Math.max(...l) > 75) bad.push(`a line of ${Math.max(...l)} characters: ${name(p)}`) }
  full.sort((a, b) => a - b)
  // a last line of a heading that is one short word
  for (const h of main.querySelectorAll('h1,h2,h3')) { if (!seen(h)) continue; const l = letters(h); if (l.length > 1 && !/\s/.test(l.at(-1)) && l.at(-1).length < 0.4 * Math.max(...l.map((s) => s.length))) bad.push(`a word left alone at the end of a heading: ${name(h)}, «${l.at(-1)}»`); if (l.some((s) => /\w-$/.test(s))) bad.push(`a heading broken inside a word: ${name(h)}`) }
  if (vw >= 1000) for (const t of main.querySelectorAll('tbody td')) { const l = letters(t); if (l.length > 1 && !/\s/.test(l.at(-1))) bad.push(`a word left alone in the table: ${name(t)}`) }
  const big = parseFloat(getComputedStyle(q1('h1')).fontSize); for (const q of lines) if (q.t < innerHeight && q.e.closest('.hero') && !q.e.closest('h1') && q.size >= big) bad.push(`as large as the headline: ${name(q.e)}`)
  const end = box(q1('#last')).bottom - Math.max(...lines.filter((q) => q.e.closest('#t-last')).map((q) => q.b)); if (end < 32) bad.push(`the last words end ${Math.round(end)} px above the end of their section`)
  const ROLES = [['The headline', 'h1'], ['Headings of sections', '#t-jobs'], ['Heading of the night', '#t-hours'], ['Small headings', '#home h3'], ['The request on the sheet', '#ask'], ['Lead lines', '#home .lead'], ['Running text', '#hours .words p'], ['Answers', 'details p'], ['Cells of the table', 'tbody td:nth-child(2)'], ['Jobs on papers', '#p-j2 h3'], ['Print on papers', '#p-j3 li'], ['Dates of the notebook', '.notes li:not(.near) time'], ['The four facts', '.facts'], ['Buttons', '.say .btn'], ['«Yes»', '#yes']]
  const roles = ROLES.map(([what, s]) => { const e = q1(s), c = getComputedStyle(e), l = seen(e) ? letters(e).map((x) => x.length) : [0], fs = parseFloat(c.fontSize), lh = c.lineHeight === 'normal' ? 'normal' : (parseFloat(c.lineHeight) / fs).toFixed(2); return [what, c.fontFamily.split(',')[0].replace(/"/g, ''), `${+fs.toFixed(1)}`, c.fontWeight, lh, Math.max(...l)] })
  const count = (s) => Math.max(...letters(q1(s)).map((x) => x.length)), told = ['n-raw', 'n-set'].map((i) => +document.getElementById(i).textContent), counted = [count('.raw p'), count('.set p')]
  const smallest = Math.min(...lines.map((q) => q.size)), texts = lines.map(({ e, h, sheet, ...q }) => ({ ...q, name: name(e) }))
  style.remove()
  return { bad: [...new Set(bad)], air, side, first, still, spot, near, nearSlip, waiting, signed, end, roles, counted, told, smallest, press: press.length, headings: levels.length, height: main.scrollHeight, texts, lines: { n: full.length, min: full[0], mid: full[Math.floor(full.length / 2)], max: full.at(-1), ends: Math.max(...ends), under: full.filter((n) => n < 45).length } }
}
