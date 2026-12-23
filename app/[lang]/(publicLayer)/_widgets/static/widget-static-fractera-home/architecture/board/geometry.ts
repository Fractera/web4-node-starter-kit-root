// @local — the motherboard of the home: ONE source of places for the drawing, the engraved names, the gold callouts, the currents and the
// textures (`textures.mjs` reads this file too). Units are pixels of the board itself; the stage scales them with `--u`.
export const W = 1200
export const H = 920
export const CHIP = 176
/** The body of a chip stands inside its place, the legs fill the rest. */
export const LEGS = 14

export type Side = "top" | "right" | "bottom" | "left"
export type Kind = "native" | "alive" | "empty"
export type Chip = { id: string; x: number; y: number; side: Side; slot: number; kind: Kind; hue: string }

const X = [40, 276, 512, 748, 984]
const TOP = 36
const BOTTOM = H - 36 - CHIP
const Y = [260, 484]

/** Clockwise from the corner of the graph. The near edge of the board (bottom) carries the living chips: what the board is for. */
export const CHIPS: Chip[] = [
  { id: "graph", x: X[0], y: TOP, side: "top", slot: 0, kind: "native", hue: "#b58cff" },
  { id: "vectors", x: X[1], y: TOP, side: "top", slot: 1, kind: "native", hue: "#5cc8ff" },
  { id: "embeddings", x: X[2], y: TOP, side: "top", slot: 2, kind: "native", hue: "#58e6b0" },
  { id: "config", x: X[3], y: TOP, side: "top", slot: 3, kind: "native", hue: "#ff8fd0" },
  { id: "payments", x: X[4], y: TOP, side: "top", slot: 4, kind: "empty", hue: "#ffd9a4" },
  { id: "market", x: X[4], y: Y[0], side: "right", slot: 0, kind: "native", hue: "#58e6b0" },
  { id: "memory", x: X[4], y: Y[1], side: "right", slot: 1, kind: "native", hue: "#b58cff" },
  { id: "sales", x: X[4], y: BOTTOM, side: "bottom", slot: 4, kind: "alive", hue: "#5cc8ff" },
  { id: "trading", x: X[3], y: BOTTOM, side: "bottom", slot: 3, kind: "alive", hue: "#58e6b0" },
  { id: "music", x: X[2], y: BOTTOM, side: "bottom", slot: 2, kind: "alive", hue: "#b58cff" },
  { id: "photo", x: X[1], y: BOTTOM, side: "bottom", slot: 1, kind: "alive", hue: "#ff8fd0" },
  { id: "video", x: X[0], y: BOTTOM, side: "bottom", slot: 0, kind: "alive", hue: "#ffb45c" },
  { id: "storage", x: X[0], y: Y[1], side: "left", slot: 1, kind: "native", hue: "#5cc8ff" },
  { id: "data", x: X[0], y: Y[0], side: "left", slot: 0, kind: "native", hue: "#58e6b0" },
]

/** Two mounting plates of one size, the lower one thicker, and the core on top of them. `t` is the height of a part, `z` where it stands. */
export const PLATE = { x: 280, y: 264, w: 640, h: 392 }
export const SIGNIN = { ...PLATE, z: 0, t: 38 }
export const TELEGRAM = { ...PLATE, z: 38, t: 22 }
export const CORE = { x: 460, y: 320, w: 280, h: 280, z: 60, t: 40 }
export const CHIP_T = 31

/** A track from a chip to the plate: `k` is its place in the bundle (−2…2). Chamfered bends, as on a real board. */
export function track(c: Chip, k = 0, step = 8): string {
  const n = 7
  const nest = (sign: number) => (sign > 0 ? 2 - k : k + 2) * 6
  const cx = c.x + CHIP / 2 + k * step
  const cy = c.y + CHIP / 2 + k * step
  if (c.side === "top" || c.side === "bottom") {
    const tx = PLATE.x + (PLATE.w * (c.slot + 0.5)) / 5 + k * step
    const up = c.side === "top"
    const y0 = up ? c.y + CHIP : c.y
    const y1 = up ? PLATE.y : PLATE.y + PLATE.h
    const d = up ? 1 : -1
    const sign = Math.sign(tx - cx)
    if (Math.abs(tx - cx) < 2 * n) return `M${cx} ${y0}V${y1}`
    const my = y0 + d * (12 + nest(sign))
    return `M${cx} ${y0}V${my - d * n}L${cx + sign * n} ${my}H${tx - sign * n}L${tx} ${my + d * n}V${y1}`
  }
  const ty = PLATE.y + (PLATE.h * (c.slot + 0.5)) / 2 + k * step
  const left = c.side === "left"
  const x0 = left ? c.x + CHIP : c.x
  const x1 = left ? PLATE.x : PLATE.x + PLATE.w
  const d = left ? 1 : -1
  const sign = Math.sign(ty - cy)
  if (Math.abs(ty - cy) < 2 * n) return `M${x0} ${cy}L${x0 + d * 22} ${cy}L${x1 - d * 18} ${ty}H${x1}`
  const mx = x0 + d * (14 + nest(sign))
  return `M${x0} ${cy}H${mx - d * n}L${mx} ${cy + sign * n}V${ty - sign * n}L${mx + d * n} ${ty}H${x1}`
}

/** Straight tracks between neighbours along the edge of the board; `m` is the place in the bundle. */
export function between(a: Chip, b: Chip, m = 0): string {
  const o = m * 9
  if (a.y === b.y) {
    const [l, r] = a.x < b.x ? [a, b] : [b, a]
    return `M${l.x + CHIP} ${l.y + CHIP / 2 + o}H${r.x}`
  }
  const [t, d] = a.y < b.y ? [a, b] : [b, a]
  return `M${t.x + CHIP / 2 + o} ${t.y + CHIP}V${d.y}`
}
export const NEIGHBOURS: [Chip, Chip][] = CHIPS.map((c, i) => [c, CHIPS[(i + 1) % CHIPS.length]])

/** The camera of the film: one half of the first screen, 720 × 900 at 1440, and nothing of it leaves that half (Roma, message 84). The near corner looks at
 *  the viewer as on his photo of a laptop (rotateZ −39); the look is a little more from above than there, so the windows of the chips stay readable. */
export type View = { w: number; h: number; cx: number; cy: number; k: number; rx: number; rz: number; p: number; ox: number; oy: number }
export const HERO: View = { w: 720, h: 900, cx: 370, cy: 456, k: 0.45, rx: 56, rz: -39, p: 810, ox: 370, oy: 456 }

const rad = (deg: number) => (deg * Math.PI) / 180

/** Where a point of the board lands on the stage: the same maths the browser does with the CSS of `board.module.css`. */
export function project(v: View, x: number, y: number, z = 0): [number, number] {
  const dx = x - W / 2
  const dy = y - H / 2
  const [cz, sz, ca, sa] = [Math.cos(rad(v.rz)), Math.sin(rad(v.rz)), Math.cos(rad(v.rx)), Math.sin(rad(v.rx))]
  const x1 = dx * cz - dy * sz
  const y1 = dx * sz + dy * cz
  const X2 = v.cx + x1 * v.k
  const Y2 = v.cy + (y1 * ca - z * sa) * v.k
  const f = v.p / (v.p - (y1 * sa + z * ca) * v.k)
  return [v.ox + (X2 - v.ox) * f, v.oy + (Y2 - v.oy) * f]
}

/** The point of a part a gold line starts from: on the face that looks toward the name. */
export function anchorOf(id: string): [number, number, number] {
  if (id === "signin") return [SIGNIN.x, SIGNIN.y + 46, SIGNIN.z + SIGNIN.t * 0.5]
  if (id === "telegram") return [TELEGRAM.x + TELEGRAM.w - 70, TELEGRAM.y + 70, TELEGRAM.z + TELEGRAM.t]
  if (id === "core") return [CORE.x + CORE.w * 0.6, CORE.y + 40, CORE.z + CORE.t]
  const c = CHIPS.find((k) => k.id === id)
  if (!c) return [0, 0, 0]
  if (c.side === "bottom" && id !== "sales") return [c.x + CHIP * 0.4, c.y + CHIP - LEGS, 12]
  if (c.side === "left") return [c.x + LEGS, c.y + CHIP * 0.6, 12]
  return [c.x + CHIP * 0.6, c.y + 30, CHIP_T + 3]
}

/**
 * The thickness of a plate as its own box-shadow: the same rounded shape repeated downwards, step by step, from the light edge to the dark one. The camera
 * never turns, so «down» is one fixed direction in the plane of the board; a rounded corner closes by itself, which flat side faces cannot do.
 */
export function thick(t: number, light: [number, number, number], dark: [number, number, number], steps = 10): string {
  const run = t * Math.tan(rad(HERO.rx))
  const [dx, dy] = [run * Math.sin(rad(HERO.rz)), run * Math.cos(rad(HERO.rz))]
  return Array.from({ length: steps }, (_, i) => {
    const k = (i + 1) / steps
    const mix = light.map((c, n) => Math.round(c + (dark[n] - c) * k)).join(" ")
    return `calc(${(dx * k).toFixed(2)} * var(--u)) calc(${(dy * k).toFixed(2)} * var(--u)) 0 rgb(${mix})`
  }).join(", ")
}
