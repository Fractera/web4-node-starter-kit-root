// One press, looked at in every picture the browser draws, for measure.mjs. film() starts in the page before the finger comes down and only writes down what
// it sees, so that it takes no time from the movement; read() works it out afterwards.
export function film(ms) {
  const scene = document.querySelector('#scene'), live = [...scene.querySelectorAll('.is-held')].find((e) => e.closest('svg').checkVisibility()), peg = live.closest('svg').querySelector('.peg'), all = [], t = { down: null }
  const words = [...document.querySelectorAll('#ask,#then')], pegIs = getComputedStyle(peg), is = words.map((e) => getComputedStyle(e)), pegWas = pegIs.stroke, m = live.getScreenCTM(), half = parseFloat(getComputedStyle(live).strokeWidth) / 2, n0 = live.getAttribute('d').match(/-?[\d.]+/g).map(Number)
  const lines = (e) => { const r = document.createRange(), z = parseFloat(getComputedStyle(e).fontSize); r.selectNodeContents(e); return [...r.getClientRects()].filter((b) => b.width > 1).map((b) => { const c = (b.top + b.bottom) / 2; return { who: e.id || e.textContent.trim().slice(0, 20), l: b.left, r: b.right, t: c - z * 0.38, b: c + z * 0.45 } }) }
  const fixed = [...document.querySelectorAll('h1,.say .lead,.say .btn,.facts>span,#yes')].flatMap(lines), ask = lines(words[0])
  document.addEventListener('pointerdown', () => { t.down ??= performance.now() }, { capture: true })
  const step = () => {
    const now = performance.now()
    all.push({ at: now, d: live.getAttribute('d'), peg: pegIs.stroke !== pegWas, ask: is[0].visibility === 'visible' ? +is[0].opacity : 0, then: words[1].textContent ? +is[1].opacity : 0 })
    if (now - (t.down ?? now) < ms && all.length < 2000) return requestAnimationFrame(step)
    window.filmed = { all, down: t.down, half, fixed, ask, then: lines(words[1]), map: [m.a, m.e, m.d, m.f], n0 }
  }
  window.filmed = null; requestAnimationFrame(step)
}
export function read({ all, down, half, fixed, ask, then, map: [a, e, d, f], n0 }) {
  const rest = n0[1] * d + f, from = all.filter((q) => q.at >= down), at = (q) => (q ? Math.max(0, Math.round(q.at - down)) : null)
  for (const q of from) {
    const n = q.d.match(/-?[\d.]+/g).map(Number), p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i] * a + e, n[i + 1] * d + f])
    const pts = [], line = (u, v) => { for (let i = 0; i <= 40; i++) pts.push([u[0] + ((v[0] - u[0]) * i) / 40, u[1] + ((v[1] - u[1]) * i) / 40]) }
    if (q.d.includes('Q')) { const [A, B, K, D, E] = p; line(A, B); for (let i = 0; i <= 80; i++) { const s = i / 80, o = 1 - s; pts.push([o * o * B[0] + 2 * o * s * K[0] + s * s * D[0], o * o * B[1] + 2 * o * s * K[1] + s * s * D[1]]) } line(D, E) } else for (let i = 1; i < p.length; i++) line(p[i - 1], p[i])
    q.low = 0; for (const z of pts) if (Math.abs(z[1] - rest) > Math.abs(q.low)) q.low = z[1] - rest
    q.ends = Math.max(Math.abs(p[0][1] - rest), Math.abs(p.at(-1)[1] - rest)); q.curves = (q.d.match(/Q/g) ?? []).length
    q.near = 999; for (const w of [...fixed, ...(q.ask > 0.02 ? ask : []), ...(q.then > 0.02 ? then : [])]) for (const [x, y] of pts) { const g = Math.hypot(Math.max(w.l - x, 0, x - w.r), Math.max(w.t - y, 0, y - w.b)) - half; if (g < q.near) { q.near = g; q.who = w.who } }
  }
  const start = from[0].low, moving = from.findIndex((q) => Math.abs(q.low - start) > 0.6), tops = []
  for (const q of from.slice(moving)) { if (Math.abs(q.low) < 1 || (!tops.length && Math.sign(q.low) === Math.sign(start) && start)) continue; const t = tops.at(-1); if (!t || Math.sign(t.px) !== Math.sign(q.low)) tops.push({ ms: at(q), px: q.low }); else if (Math.abs(q.low) > Math.abs(t.px)) { t.px = q.low; t.ms = at(q) } }
  let last = from.length - 1; while (last > 0 && from[last - 1].d === from.at(-1).d) last--
  const tight = from.reduce((p, q) => (q.near < p.near ? q : p)), gaps = from.slice(1).map((q, i) => q.at - from[i].at).sort((x, y) => x - y)
  return { answers: at(from.find((q) => q.peg)), leaves: at(from[moving]), tops: tops.map((q) => ({ ms: q.ms, px: Math.round(q.px * 10) / 10 })), still: at(from[last]), gone: at(from.find((q) => q.ask < 0.02)), told: at(from.find((q) => q.then > 0.98)), end: Math.round(from.at(-1).low * 10) / 10, ends: Math.max(...from.map((q) => q.ends)), near: Math.floor(tight.near * 10) / 10, who: tight.who, whoAt: at(tight), curves: Math.max(...from.map((q) => q.curves)), pictures: from.length, between: Math.round(gaps[Math.floor(gaps.length / 2)] * 10) / 10 }
}
