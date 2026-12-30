// @local — the window of the native starter's chip: one jigsaw piece that changes its form, and in it one after another a picture, a photo, a video, a sound, a voice, an exchange and a sale (Roma to the
// core, Telegram 3157, 2026-12-30). A knob or a notch on each side: discs of ONE mask that grow and shrink, so the form changes in every browser. Without motion (a phone) the piece is whole and shows four at once.
import type { CSSProperties, ReactNode } from "react"

const at = (i: number) => ({ "--i": i }) as CSSProperties
const GOLD = "#ffd46b", ROSE = "#ff8fd0", SKY = "#5cc8ff", MINT = "#58e6b0", LILAC = "#b58cff", SUN = "#ffb45c", NIGHT = "#12182c"

/** The sides: the middle of the side, the way out, the first step of its form in the common pattern. The still piece: knobs on the top, the right and the left, a notch at the bottom. */
const SIDES = [{ x: 50, y: 21, dx: 0, dy: -1, step: 0, knob: true }, { x: 79, y: 50, dx: 1, dy: 0, step: 2, knob: true }, { x: 50, y: 79, dx: 0, dy: 1, step: 5, knob: false }, { x: 21, y: 50, dx: -1, dy: 0, step: 3, knob: true }]

/** The piece as a mask; `rim` makes it a little larger: the bright edge under the picture. */
const piece = (id: string, rim: number) => (
  <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
    <rect x={21 - rim} y={21 - rim} width={58 + rim * 2} height={58 + rim * 2} rx={4 + rim} fill="#fff" />
    {SIDES.map((s) => <circle key={`k${s.step}`} data-m="knob-out" style={at(s.step)} cx={s.x + s.dx * 6.4} cy={s.y + s.dy * 6.4} r={9.6 + rim} fill="#fff" opacity={s.knob ? 1 : 0} />)}
    {SIDES.map((s) => <circle key={`n${s.step}`} data-m="notch-in" style={at(s.step)} cx={s.x - s.dx * 6.4} cy={s.y - s.dy * 6.4} r={9.6 - rim} fill="#000" opacity={s.knob ? 0 : 1} />)}
  </mask>
)

const hills = (c: string, d: string) => <><path d="M0 74L24 50L42 66L62 42L100 78V100H0Z" fill={c} /><path d="M0 84L30 68L58 82L78 70L100 84V100H0Z" fill={d} /></>
const bars = (h: number[], x: number, step: number, w: number, c: string, mid: number) => h.map((v, i) => <rect key={i} data-m="blink" style={at(i)} x={x + i * step} y={mid - v / 2} width={w} height={v} rx={w / 2} fill={c} />)
const candle = (x: number, top: number, h: number, up: boolean) => <g key={x} fill={up ? MINT : "#ff7d7d"}><rect x={x + 2.4} y={top - 5} width="1.8" height={h + 10} rx=".9" /><rect x={x} y={top} width="6.6" height={h} rx="1.4" /></g>

const SCENES: ReactNode[] = [
  // a picture: a painted one, with the brush that has just made the stroke
  <><rect width="100" height="100" fill="#3a1a5e" /><circle cx="38" cy="40" r="15" fill={GOLD} /><path d="M8 72C26 50 40 86 58 64S84 52 94 66V100H8Z" fill={ROSE} /><path d="M8 84C28 70 46 94 66 80S88 76 94 82V100H8Z" fill={LILAC} /><path d="M46 60C52 52 60 50 64 44" fill="none" stroke={MINT} strokeWidth="6" strokeLinecap="round" /><path d="M65 43L78 27" stroke="#fff4e0" strokeWidth="5" strokeLinecap="round" /></>,
  // a photo: mountains between the corners of a viewfinder
  <><rect width="100" height="100" fill="#8fd0f5" /><circle cx="68" cy="35" r="7" fill="#fff6d8" />{hills("#3f7f9c", "#2f8a58")}<path d="M29 37V30H36M64 30H71V37M71 63V70H64M36 70H29V63" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
  // a video
  <><rect width="100" height="100" fill="#241046" />{hills("#5b2d8f", "#7a2a63")}<circle cx="50" cy="47" r="14.5" fill="#fff" /><path d="M46 39.6L58.4 47L46 54.4Z" fill="#241046" stroke="#241046" strokeWidth="2" strokeLinejoin="round" /><rect x="31" y="68" width="38" height="3.4" rx="1.7" fill="#fff" opacity=".4" /><rect x="31" y="68" width="21" height="3.4" rx="1.7" fill={ROSE} /><circle cx="52" cy="69.7" r="3.6" fill="#fff" /></>,
  // a sound: a note over its bars
  <><rect width="100" height="100" fill="#0b2f3f" /><path d="M43 52V31L62 27V47" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><ellipse cx="38.6" cy="52.6" rx="6" ry="4.8" fill="#fff" /><ellipse cx="57.6" cy="47.6" rx="6" ry="4.8" fill="#fff" />{bars([7, 13, 9, 15, 8, 12, 6], 30, 6, 3.6, SKY, 67)}</>,
  // a voice: a microphone and its waves
  <><rect width="100" height="100" fill="#4a1530" /><rect x="42.5" y="28" width="15" height="26" rx="7.5" fill="#fff" /><path d="M36.5 47a13.5 13.5 0 0 0 27 0M50 60.5V69M42.5 69.5H57.5" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" /><g data-m="blink" fill="none" stroke={SUN} strokeWidth="3.4" strokeLinecap="round"><path d="M31 35a16 16 0 0 0 0 14M69 35a16 16 0 0 1 0 14" /></g></>,
  // an exchange: candles that rise
  <><rect width="100" height="100" fill="#071f1c" /><g stroke="#fff" strokeOpacity=".14" strokeWidth="1">{[34, 48, 62].map((y) => <path key={y} d={`M10 ${y}H90`} />)}</g>{candle(27, 57, 10, true)}{candle(37, 54, 11, false)}{candle(47, 46, 14, true)}{candle(57, 42, 9, false)}{candle(67, 32, 16, true)}<path d="M28 52L41 47L51 38L60 34L70 25" fill="none" stroke={GOLD} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></>,
  // a sale: a bag, bought
  <><rect width="100" height="100" fill="#7a3a10" /><path d="M41 43V37a9 9 0 0 1 18 0V43" fill="none" stroke="#fff4e0" strokeWidth="3.6" strokeLinecap="round" /><path d="M32 42H68L71 70a3 3 0 0 1-3 3H32a3 3 0 0 1-3-3Z" fill={SUN} /><text x="47" y="64" textAnchor="middle" fontSize="20" fontWeight="750" fill="#5a2706">$</text><circle cx="65" cy="65" r="9" fill={MINT} /><path d="M60.6 65.2l3.2 3.3 5.8-6.6" fill="none" stroke={NIGHT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
]

/** Four scenes at once: what a phone sees, the whole answer without motion. A tile: the scene, the middle of its place, its scale, its ground up to the edge. */
const TILES = [{ k: 1, x: 32, y: 32, s: 0.72 }, { k: 2, x: 68, y: 33, s: 0.72 }, { k: 4, x: 33, y: 64, s: 0.58 }, { k: 5, x: 68, y: 66, s: 0.72 }]

export function Puzzle() {
  return (
    <>
      <defs>
        {piece("st-piece", 0)}{piece("st-piece-rim", 1.8)}
        {TILES.map((t) => <clipPath key={t.k} id={`st-tile-${t.k}`}><rect x={t.x < 50 ? 0 : 50.5} y={t.y < 50 ? 0 : 50.5} width="49.5" height="49.5" /></clipPath>)}
      </defs>
      <rect width="100" height="100" fill="#0c1c44" />
      <g fill="none" stroke="#8fb6ff" strokeOpacity=".2" strokeWidth="1.2">{[21, 79].flatMap((n) => [<path key={`v${n}`} d={`M${n} 0V100`} />, <path key={`h${n}`} d={`M0 ${n}H100`} />])}</g>
      <rect width="100" height="100" fill="#fff1d6" mask="url(#st-piece-rim)" />
      <g mask="url(#st-piece)">
        <rect width="100" height="100" fill={NIGHT} />
        {TILES.map((t) => <g key={t.k} data-m="four" clipPath={`url(#st-tile-${t.k})`}><g transform={`translate(${t.x - 50 * t.s} ${t.y - 48 * t.s}) scale(${t.s})`}>{SCENES[t.k]}</g></g>)}
        {SCENES.map((scene, i) => <g key={i} data-m="scene" style={at(i)} opacity="0">{scene}</g>)}
      </g>
    </>
  )
}
