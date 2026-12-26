(function () {
  // The letters of the longest line of each sample, counted where they stand, in this window. Without a script the page says the count of a window of 1440 px.
  function longest(p) {
    const r = document.createRange(), walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), lines = new Map()
    while (walk.nextNode()) for (let n = walk.currentNode, i = 0; i < n.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1); const b = r.getBoundingClientRect(); if (b.width) { const y = Math.round(b.bottom / 4); lines.set(y, (lines.get(y) || 0) + 1) } }
    return Math.max(...lines.values())
  }
  const tell = () => document.querySelectorAll('[data-count]').forEach((p) => { const out = document.getElementById(p.dataset.count), n = String(longest(p)); if (out.textContent !== n) out.textContent = n })
  let wait
  addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(tell, 120) })
  document.fonts.ready.then(tell)
})()
