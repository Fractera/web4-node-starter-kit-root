// The contrast of two colours, by WCAG 2, and the grey of the same lightness as a colour.
const part = (v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
export const light = (hex) => { const [r, g, b] = rgb(hex).map(part); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const wcag = (a, b) => { const [x, y] = [light(a), light(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
// how far from grey: the distance between the largest and the smallest channel, 0 to 255
export const hue = (hex) => { const c = rgb(hex); return Math.max(...c) - Math.min(...c) }
// the step between two greys of the page that is as light as the colour: what the colour is before it is a colour
export function greyOf(hex, greys) {
  const want = light(hex), i = greys.findIndex((g) => light(g) <= want), [a, b] = [rgb(greys[Math.max(0, i - 1)]), rgb(greys[i])]
  let best = greys[i]
  for (let t = 0; t <= 100; t++) { const c = '#' + a.map((v, k) => Math.round(v + ((b[k] - v) * t) / 100).toString(16).padStart(2, '0')).join('').toUpperCase(); if (Math.abs(light(c) - want) < Math.abs(light(best) - want)) best = c }
  return best
}
