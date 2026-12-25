// The drawings: every flag as the shapes of its pattern on a field of 125 x 100 (a pennant: 250 x 80), then cut to the outline of cloth
// with one flat darker fold. What each must look like stands apart, in words, in code.json; check.mjs compares the two.
export const INK = { red: '#E8372B', yellow: '#FFCE00', blue: '#0B3D9E', black: '#0A0B0D', white: '#FFFFFF' }
const { red, yellow, blue, black, white } = INK
const r = (x, y, w, h, c) => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h${-w}z"/>`
const p = (pts, c) => `<path fill="${c}" d="M${pts}z"/>`
const all = (c) => r(0, 0, 125, 100, c)
const cols = (...cs) => {
  let x = 0
  const t = cs.reduce((n, [, w]) => n + w, 0)
  return cs.map(([c, w]) => { const s = r(+x.toFixed(2), 0, +((w / t) * 125).toFixed(2), 100, c); x += (w / t) * 125; return s }).join('')
}
const rows = (...cs) => {
  let y = 0
  const t = cs.reduce((n, [, w]) => n + w, 0)
  return cs.map(([c, w]) => { const s = r(0, y, 125, (w / t) * 100, c); y += (w / t) * 100; return s }).join('')
}
const checks = (n, a, b) => {
  let d = ''
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i + j) % 2) d += `M${(i * 125) / n} ${(j * 100) / n}h${125 / n}v${100 / n}h${-125 / n}z`
  return all(a) + `<path fill="${b}" d="${d}"/>`
}
const mid = (w, h, c) => r(+((125 * (1 - w / 100)) / 2).toFixed(2), 50 - h / 2, (125 * w) / 100, h, c)
const stripes = () => {
  let d = ''
  for (let i = 1; i < 10; i += 2) { const a = i * 22.5, b = a + 22.5; d += `M${a} 0H${b}L${b - 100} 100H${a - 100}z` }
  return all(yellow) + `<path fill="${red}" d="${d}"/>`
}

export const PATTERN = {
  A: cols([white, 3], [blue, 7]),
  B: all(red),
  C: rows([blue, 1], [white, 1], [red, 1], [white, 1], [blue, 1]),
  D: rows([yellow, 1], [blue, 3], [yellow, 1]),
  E: rows([blue, 1], [red, 1]),
  F: all(white) + p('62.5 0L125 50 62.5 100 0 50', red),
  G: cols([yellow, 1], [blue, 1], [yellow, 1], [blue, 1], [yellow, 1], [blue, 1]),
  K: cols([yellow, 1], [blue, 1]),
  M: all(blue) + `<path stroke="${white}" stroke-width="18" fill="none" d="M-12.5 -10L137.5 110M137.5 -10L-12.5 110"/>`,
  N: checks(4, blue, white),
  O: all(yellow) + p('0 0H125V100', red),
  P: all(blue) + mid(58, 44, white),
  Q: all(yellow),
  R: all(red) + r(50, 0, 25, 100, yellow) + r(0, 37.5, 125, 25, yellow),
  S: all(white) + mid(58, 50, blue),
  T: cols([red, 1], [white, 1], [blue, 1]),
  U: checks(2, red, white),
  W: all(blue) + mid(58, 58, white) + mid(28, 28, red),
  X: all(white) + r(50, 0, 25, 100, blue) + r(0, 37.5, 125, 25, blue),
  Y: stripes(),
  Z: p('0 0H125L62.5 50', yellow) + p('125 0V100L62.5 50', blue) + p('125 100H0L62.5 50', red) + p('0 100V0L62.5 50', black),
  1: r(0, 0, 250, 80, white) + `<circle cx="57.5" cy="40" r="25" fill="${red}"/>`,
  2: r(0, 0, 250, 80, blue) + `<circle cx="60" cy="40" r="25" fill="${white}"/>`,
  3: r(0, 0, 75, 80, red) + r(75, 0, 75, 80, white) + r(150, 0, 100, 80, blue),
}
export const isPennant = (l) => /^\d$/.test(l)
export const box = (l) => (isPennant(l) ? [250, 80] : [125, 100])

// The cloth: the edge at the line is straight, the free edge is one slow curve.
export const CLOTH = {
  square: 'M0 0H122C127 30 117 62 123.5 97C84 100.5 42 95 0 98.5z',
  tail: 'M0 0H123L84 49 124 98C84 100.5 42 95 0 98.5z',
  pennant: 'M0 0C80 6 170 20 247 22C251 34 246 46 248 58C170 60 80 74 0 80z',
}
const FOLD = {
  square: 'M84 0C92 34 79 66 87 98.6L98 98.8C91 66 104 34 97 0z',
  tail: 'M66 0C73 34 61 66 68 97.4L78 98C72 66 84 34 78 0z',
  pennant: 'M150 15C156 34 146 50 152 65L166 63.5C161 50 170 34 164 17z',
}
export const cloth = (l) => (isPennant(l) ? 'pennant' : l === 'A' || l === 'B' ? 'tail' : 'square')
export const drawn = (l) => `<g clip-path="url(#k-${cloth(l)})">${PATTERN[l]}<path fill="${black}" fill-opacity=".15" d="${FOLD[cloth(l)]}"/></g>`
export const clips = () => Object.entries(CLOTH).map(([k, d]) => `<clipPath id="k-${k}"><path d="${d}"/></clipPath>`).join('')
