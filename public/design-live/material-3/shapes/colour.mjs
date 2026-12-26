// Every colour of the page out of one seed. A tone is the lightness L* of CIE Lab, 0 to 100, as in Material Design 3; hue and strength are kept in OKLCH.
// This is our own count and not Google's HCT, so a number may differ a little from the official tool. Strength is lowered only as far as sRGB asks for it.
const line = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), curve = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
export const light = (hex) => { const [r, g, b] = rgb(hex).map(line); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const wcag = (a, b) => { const [x, y] = [light(a), light(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
export const toneOf = (hex) => { const y = light(hex); return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y }
export function lch(hex) {
  const [r, g, b] = rgb(hex).map(line)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { L, C: Math.hypot(A, B), H: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 }
}
function plain(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
}
const inside = (c) => c.every((v) => v > -0.0005 && v < 1.0005)
const hexOf = (c) => '#' + c.map((v) => Math.round(255 * curve(Math.min(1, Math.max(0, v)))).toString(16).padStart(2, '0')).join('').toUpperCase()
// one tone of one hue: the lightness is found first for a strength, then the strength is taken down until the colour can be shown
export function tone(hue, strength, T) {
  if (T >= 100) return '#FFFFFF'
  if (T <= 0) return '#000000'
  const at = (C) => { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const L = (lo + hi) / 2, c = plain(L, C, hue), y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], t = y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y; if (t < T) lo = L; else hi = L } return plain(lo, C, hue) }
  if (inside(at(strength))) return hexOf(at(strength))
  let lo = 0, hi = strength
  for (let i = 0; i < 40; i++) { const C = (lo + hi) / 2; if (inside(at(C))) lo = C; else hi = C }
  return hexOf(at(lo))
}
// the two rows of tones that this page uses: the seed's own hue, and the contrasting one sixty degrees further
export const TURN = 60
export const palette = (seed) => { const { C, H } = lch(seed); return { P: (T) => tone(H, C, T), T: (T) => tone((H + TURN) % 360, C, T), hue: H, strength: C, tone: toneOf(seed) } }
