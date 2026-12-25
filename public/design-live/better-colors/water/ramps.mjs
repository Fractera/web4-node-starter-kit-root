// The two ramps, computed and never drawn by eye: OKLCH in, sRGB hex out, with WCAG 2 and APCA beside them.
// One hue from end to end; the chroma peaks in the middle; the light end steps by 0.042-0.045, the rest by 0.063-0.095.
// A chroma that leaves sRGB is lowered until it fits, with the hue and the lightness held.
export const HUE = { ice: 228, cherry: 15 }
export const L = { 1: 0.935, 2: 0.893, 3: 0.848, 4: 0.785, 5: 0.71, 6: 0.645, 7: 0.55, 8: 0.475, 9: 0.395, 10: 0.32, 11: 0.235, 12: 0.165 }
// the share of the most colour the hue can hold at that lightness in sRGB
const ICE = { 1: 0.019, 2: 0.025, 3: 0.03, 4: 0.034, 5: 0.037, 6: 0.039, 7: 0.04, 8: 0.039, 9: 0.037, 10: 0.034, 11: 0.03, 12: 0.024 }
const CHERRY = { 2: 0.055, 3: 0.08, 4: 0.115, 5: 0.15, 6: 0.18, 7: 0.195, 8: 0.19, 9: 0.16 }
const CALM = 0.76 // the night accent keeps this share of the day's chroma

const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), gam = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
function rgb(l, c, h) {
  const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180)
  const [p, q, r] = [l + 0.3963377774 * a + 0.2158037573 * b, l - 0.1055613458 * a - 0.0638541728 * b, l - 0.0894841775 * a - 1.291485548 * b].map((v) => v ** 3)
  return [4.0767416621 * p - 3.3077115913 * q + 0.2309699292 * r, -1.2684380046 * p + 2.6097574011 * q - 0.3413193965 * r, -0.0041960863 * p - 0.7034186147 * q + 1.707614701 * r]
}
const fits = (v) => v.every((x) => x > -0.0002 && x < 1.0002)
export const toHex = (v) => '#' + v.map((x) => Math.round(gam(Math.min(1, Math.max(0, x))) * 255).toString(16).padStart(2, '0')).join('').toUpperCase()
export function step(l, c, h) { let k = c; while (!fits(rgb(l, k, h))) k -= 0.001; return { l, c: +k.toFixed(3), h, asked: c, hex: toHex(rgb(l, k, h)), css: `oklch(${l} ${+k.toFixed(3)} ${h})` } }

export const RAMPS = { ice: {}, cherry: {}, 'cherry-night': {} }
for (const n of Object.keys(L)) RAMPS.ice[n] = step(L[n], ICE[n], HUE.ice)
for (const n of Object.keys(CHERRY)) RAMPS.cherry[n] = step(L[n], CHERRY[n], HUE.cherry)
RAMPS['cherry-night'][7] = step(L[7], +(CHERRY[7] * CALM).toFixed(3), HUE.cherry)
export const WHITE = { l: 1, c: 0, h: 0, hex: '#FFFFFF', css: 'oklch(1 0 0)' }

export const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const lum = (hex) => channels(hex).map((v) => lin(v / 255)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
export const wcag = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
// APCA 0.1.9 (the published constants of apca-w3); positive: dark words on a light ground
export function apca(text, ground) {
  const y = (hex) => { const v = channels(hex).reduce((s, c, i) => s + (c / 255) ** 2.4 * [0.2126729, 0.7151522, 0.072175][i], 0); return v > 0.022 ? v : v + (0.022 - v) ** 1.414 }
  const t = y(text), g = y(ground)
  if (Math.abs(g - t) < 0.0005) return 0
  if (g > t) { const s = (g ** 0.56 - t ** 0.57) * 1.14; return s < 0.1 ? 0 : (s - 0.027) * 100 }
  const s = (g ** 0.65 - t ** 0.62) * 1.14
  return s > -0.1 ? 0 : (s + 0.027) * 100
}
// what a ramp has to hold; a broken one stops the page
export function broken() {
  const no = [], hues = Object.values(HUE)
  let d = Math.abs(hues[0] - hues[1]); d = Math.min(d, 360 - d)
  if (d < 15) no.push('two hues nearer than 15 degrees are one colour')
  for (const [name, r] of Object.entries(RAMPS)) {
    const s = Object.entries(r).map(([n, v]) => ({ n: +n, ...v }))
    if (new Set(s.map((v) => v.h)).size > 1) no.push(`${name}: the hue wanders`)
    for (let i = 1; i < s.length; i++) {
      const gap = s[i - 1].l - s[i].l
      if (gap < 0.03) no.push(`${name} ${s[i].n}: too near its neighbour`)
      if (s[i].n <= 3 && (gap < 0.0399 || gap > 0.0501)) no.push(`${name} ${s[i].n}: the light end steps by ${gap.toFixed(3)}`)
      if (gap > 0.1) no.push(`${name} ${s[i].n}: too far from its neighbour`)
    }
    const top = s.findIndex((v) => v.c === Math.max(...s.map((q) => q.c)))
    if (s.length > 2 && (top === 0 || top === s.length - 1)) no.push(`${name}: the colour does not peak in the middle`)
  }
  return no
}
