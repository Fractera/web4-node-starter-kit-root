// One press, picture by picture, for measure.mjs. The clock starts when the finger comes down. The depth of the waves is read from the outline that is drawn.
export function film(ms) {
  const scene = document.querySelector('#scene'), edge = document.querySelector('#edge'), op = (q) => +getComputedStyle(document.querySelector(q)).opacity, all = []
  window.filmed = null; let t0 = null
  document.addEventListener('pointerdown', () => { t0 = performance.now() }, { once: true, capture: true })
  const shot = () => { const t = t0 === null ? -1 : performance.now() - t0, y = document.querySelector('#yes').getBoundingClientRect(); all.push({ t, d: edge.getAttribute('d'), fill: getComputedStyle(edge).fill, yes: getComputedStyle(document.querySelector('#yes')).backgroundColor, ask: op('#ask'), then: op('#then'), x: y.left, y: y.top, said: scene.dataset.said }); if (t < ms) requestAnimationFrame(shot); else window.filmed = all }
  requestAnimationFrame(shot)
}
export function read(all, r, amp, points) {
  const before = all.filter((q) => q.t < 0).at(-1), run = all.filter((q) => q.t >= 0), last = run.at(-1), at = (f) => { const q = run.find(f); return q ? Math.round(q.t) : null }
  for (const q of all) { const far = points(q.d, 6).map(([x, y]) => Math.hypot(x, y)); q.top = (Math.max(...far) - r) / amp; q.low = Math.min(...far) }
  const from = before.top, to = last.top, falls = run.map((q) => q.top), steps = falls.slice(1).map((v, i) => (v - falls[i]) * Math.sign(to - from))
  return { answers: at((q) => q.d !== before.d || q.fill !== before.fill || q.yes !== before.yes), shape: at((q) => q.d !== before.d), half: at((q) => Math.abs(q.top - from) >= 0.5), gone: at((q) => (to < from ? q.ask : q.then) < 0.02), told: at((q) => (to < from ? q.then : q.ask) > 0.98), still: Math.round(run.findLast((q, i) => i && (q.d !== run[i - 1].d || q.fill !== run[i - 1].fill || q.then !== run[i - 1].then || q.ask !== run[i - 1].ask))?.t ?? 0), ends: +to.toFixed(3), wrong: steps.filter((v) => v < -0.02).length, low: +Math.min(...all.map((q) => q.low)).toFixed(1), jumps: Math.max(...all.map((q) => Math.hypot(q.x - before.x, q.y - before.y))), both: run.filter((q) => q.ask > 0.05 && q.then > 0.05).length, pictures: run.filter((q) => q.t <= 600).length, depths: [0, 50, 100, 150, 200, 300, 400, 600].map((ms) => { const q = run.findLast((k) => k.t <= ms) ?? run[0]; return [ms, +Math.max(0, q.top).toFixed(2)] }) }
}
