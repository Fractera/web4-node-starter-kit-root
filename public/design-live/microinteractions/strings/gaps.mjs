// The free ground between two words, for measure.mjs: read from a picture of the page, column by column, between the last letter of a word and the first
// letter of the next one, as a share of the size of the letters. It is asked of every heading, every name on a string and every other line in the narrow cuts.
export const NARROW = 'h1,h2,h3,.free,.marks,.near q,#ask,#home .lab b,#asks .lab,#last .lab', LEAST = 0.2
export function pairs(narrow) {
  document.querySelectorAll('details').forEach((d) => { d.open = true })
  const out = [], r = document.createRange(), seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  for (const h of document.querySelectorAll(narrow)) {
    if (!h.closest('main') || !seen(h)) continue
    const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), all = []
    while (walk.nextNode()) { const t = walk.currentNode; if (!seen(t.parentElement)) continue; for (let i = 0; i < t.length; i++) { r.setStart(t, i); r.setEnd(t, i + 1); const b = r.getBoundingClientRect(); all.push({ c: t.data[i], l: b.left + scrollX, r: b.right + scrollX, m: (b.top + b.bottom) / 2 + scrollY, wide: b.width }) } }
    const c = getComputedStyle(h), size = parseFloat(c.fontSize)
    for (let i = 1; i < all.length - 1; i++) if (/\s/.test(all[i].c) && all[i].wide) { let a = i - 1, z = i + 1; while (a > 0 && /\s/.test(all[a].c)) a--; while (z < all.length - 1 && /\s/.test(all[z].c)) z++; const [p, q] = [all[a], all[z]]; if (!p.wide || !q.wide || Math.abs(p.m - q.m) > size * 0.4 || q.l < p.l) continue; out.push({ from: (p.l + p.r) / 2, to: (q.l + q.r) / 2, top: p.m - size * 0.4, foot: p.m + size * 0.42, size, color: c.color.match(/[\d.]+/g).slice(0, 3).map(Number), what: `${h.closest('section').id || 'first screen'} «${all.slice(Math.max(0, i - 9), i + 9).map((s) => s.c).join('').trim()}»` }) }
  }
  return out
}
export function free(list, { data, info }, k) {
  return list.map((p) => {
    let run = 0, best = 0
    for (let x = Math.round(p.from * k); x <= p.to * k; x++) {
      let ink = false
      for (let y = Math.round(p.top * k); y < p.foot * k && !ink; y++) { const i = (y * info.width + x) * 3; ink = Math.abs(data[i] - p.color[0]) + Math.abs(data[i + 1] - p.color[1]) + Math.abs(data[i + 2] - p.color[2]) < 150 }
      run = ink ? 0 : run + 1; best = Math.max(best, run)
    }
    return { what: p.what, share: best / k / p.size }
  })
}
