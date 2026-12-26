// The contrast of two colours, by WCAG 2, and the grey of the same lightness as a colour.
const part = (v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
export const light = (hex) => { const [r, g, b] = rgb(hex).map(part); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const wcag = (a, b) => { const [x, y] = [light(a), light(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
