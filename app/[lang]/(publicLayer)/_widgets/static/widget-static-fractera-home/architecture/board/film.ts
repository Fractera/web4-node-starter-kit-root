// @local — the clock of the film: one minute, one source. The parts, the gold lines, the currents, the case, the laptops and the globe all take their
// seconds from here, and so do the buttons that jump to a step. Seconds of the film, not of the page.
export const T = {
  board: 0.3,
  signin: 3.0,
  telegram: 5.6,
  core: 8.1,
  native: 11.4,
  nativeStep: 1.2,
  alive: 21.0,
  aliveStep: 1.4,
  whole: 28.0,
  out: 33.0,
  base: 33.7,
  deck: 35.0,
  lid: 36.5,
  open: 38.8,
  light: 40.0,
  desk: 41.0,
  hello: 43.2,
  many: 46.6,
  far: 50.6,
  bend: 51.9,
  title: 53.2,
  end: 58,
} as const

export const NATIVE = ["data", "storage", "graph", "vectors", "embeddings", "config", "market", "memory"]
export const ALIVE = ["video", "photo", "music", "trading", "sales"]
/** How long a part comes down. */
export const FALL: Record<string, number> = { signin: 1.05, telegram: 1, core: 1.5 }
export const fallOf = (id: string) => FALL[id] ?? 0.82

/** The second a part starts to come down. */
export function startOf(id: string): number {
  if (id === "core-base") return T.core
  if (id in T) return T[id as "signin" | "telegram" | "core"]
  const n = NATIVE.indexOf(id)
  if (n >= 0) return T.native + n * T.nativeStep
  const a = ALIVE.indexOf(id)
  return a >= 0 ? T.alive + a * T.aliveStep : T.native
}
/** The second it touches the board: the line, the current and the small shake of the board begin here. */
export const landOf = (id: string) => startOf(id) + fallOf(id) * 0.8

/** The order the gold names come in: the third takes the first away (Roma, message 93). */
export const ORDER = ["signin", "telegram", "core", ...NATIVE, ...ALIVE]
export function outOf(id: string): number {
  const next = ORDER[ORDER.indexOf(id) + 2]
  return next ? landOf(next) : T.whole + (id === ORDER.at(-1) ? 1.6 : 0.8)
}

/** The steps of the film a visitor may jump to. */
export const STEPS = [
  { id: "board", at: 0 },
  { id: "signin", at: T.signin },
  { id: "telegram", at: T.telegram },
  { id: "core", at: T.core },
  { id: "native", at: T.native },
  { id: "alive", at: T.alive },
  { id: "case", at: T.out },
  { id: "hello", at: T.open },
  { id: "many", at: T.many },
  { id: "globe", at: T.bend },
] as const

const pct = (s: number) => `${Math.round((s / T.end) * 100000) / 1000}%`

/** Key frames that need the whole minute: the shakes of the board at every touch and the camera that steps back for the case and the laptops.
 *  `rest` — how far the big laptop goes from the middle to its place in the field. */
export function filmCss(rest: { x: number; y: number; s: number }): string {
  const touches = [...["signin", "telegram", "core"].map((id) => ({ at: landOf(id), d: id === "core" ? 5.5 : 4.5 })), ...[...NATIVE, ...ALIVE].map((id) => ({ at: landOf(id), d: 2 }))].sort((a, b) => a.at - b.at)
  const shake = touches.map(({ at, d }) => `${pct(at - 0.01)}{translate:0 0}${pct(at + 0.07)}{translate:0 calc(${d}*var(--u))}${pct(at + 0.34)}{translate:0 0}`).join("")
  const move = (x: number, y: number, s: number) => `transform:translate3d(calc(${x}*var(--u)),calc(${y}*var(--u)),0) scale3d(${s},${s},${s})`
  const ease = "animation-timing-function:cubic-bezier(.6,0,.2,1)"
  const near = move(CASE.x, CASE.y, CASE.s)
  return `[data-film="on"] [data-rig]{animation:board-rig ${T.end}s linear both,board-shake ${T.end}s linear both}@keyframes board-shake{0%{translate:0 0}${shake}100%{translate:0 0}}@keyframes board-rig{0%{${move(0, 0, 1)}}${pct(T.out + 0.3)}{${move(0, 0, 1)};${ease}}${pct(T.out + 2.2)}{${near}}${pct(T.many)}{${near};${ease}}${pct(T.many + 2)},100%{${move(rest.x, rest.y, rest.s)}}}`
}
/** Where the big laptop comes to rest in the field of the others: the nearest and the largest of them. */
export const REST = { x: 354, y: 676, s: 0.31 }
/** The open laptop fills the same half: how far the camera steps back when the case comes. */
const CASE = { x: 50, y: 50, s: 0.76 }
