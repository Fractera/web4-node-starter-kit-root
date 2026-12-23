// @local — what lives in the glass window of every chip (Roma, message 70: a man runs on the video chip, flowers open on the photo one, an equalizer
// jumps, candles grow, a funnel sifts). Each is one flat SVG of 124 × 78; the still frame is whole without motion.
import type { ReactNode } from "react"

const bar = (i: number, h: number) => <rect key={i} data-eq={i} x={9 + i * 9.8} y={70 - h} width="6.6" height={h} rx="2" fill="url(#w-eq)" />
const petal = (a: number, c: string, r = 15, l = 11.5, w = 7) => <ellipse key={a} cx={0} cy={-r} rx={w} ry={l} transform={`rotate(${a})`} fill={c} />
const flower = (x: number, y: number, k: number, c: string, d: string, n: number, i: number) => (
  <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><g data-flower={i} style={{ ["--i" as string]: i }}>
    {Array.from({ length: n }, (_, j) => petal((360 / n) * j, j % 2 ? c : d))}
    <circle r="6.4" fill="#ffd46b" /><circle r="3" fill="#e0912f" />
  </g></g>
)
/** A runner, eight frames of one stride: thigh and knee from the phase of the step, the arms against the legs. */
const FRAMES = 8
const limb = (x: number, y: number, a: number, l: number): [number, number] => [x + l * Math.sin((a * Math.PI) / 180), y + l * Math.cos((a * Math.PI) / 180)]
const p1 = (n: number) => Math.round(n * 10) / 10
function stride(phase: number) {
  const wave = (k: number, p: number) => Math.cos(2 * Math.PI * k * p)
  const hip: [number, number] = [59, 40 - 1.8 * wave(2, phase)]
  const neck = limb(...hip, 168, 18)
  const leg = (p: number) => {
    const thigh = 10 + 40 * wave(1, p)
    const bend = 44.75 + 13.5 * wave(1, p) - 40 * Math.sin(2 * Math.PI * p) - 13.25 * wave(2, p)
    const knee = limb(...hip, thigh, 13)
    const foot = limb(...knee, thigh - bend, 13.4)
    const toe = limb(...foot, thigh - bend + 84, 5)
    return `M${[hip, knee, foot, toe].map((q) => q.map(p1).join(" ")).join("L")}`
  }
  const arm = (p: number) => {
    const upper = -6 + 42 * wave(1, p)
    const elbow = limb(neck[0], neck[1] + 2, upper, 9)
    const hand = limb(...elbow, upper + 84, 9)
    return `M${p1(neck[0])} ${p1(neck[1] + 2)}L${elbow.map(p1).join(" ")}L${hand.map(p1).join(" ")}`
  }
  return { body: `M${hip.map(p1).join(" ")}L${neck.map(p1).join(" ")}`, head: [p1(neck[0] + 2.6), p1(neck[1] - 7.4)], near: [leg(phase), arm(phase + 0.5)], far: [leg(phase + 0.5), arm(phase)] }
}
const runner = (i: number) => {
  const s = stride(i / FRAMES)
  return (
    <g key={i} data-run={i} opacity={i === 7 ? 1 : 0} fill="none" stroke="#fff6e6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" style={{ ["--i" as string]: i }}>
      <g stroke="#e9b98a">{s.far.map((d) => <path key={d} d={d} />)}</g>
      <path d={s.body} strokeWidth="8" /><circle cx={s.head[0]} cy={s.head[1]} r="5.4" fill="#fff6e6" stroke="none" />{s.near.map((d) => <path key={d} d={d} />)}
    </g>
  )
}
const candle = (i: number, o: number, c: number, h: number, l: number) => {
  const up = c < o
  const col = up ? "#3fe08f" : "#ff5c7a"
  return <g key={i} data-candle={i} stroke={col} fill={col} style={{ ["--i" as string]: i }}><line x1={11 + i * 11.4} x2={11 + i * 11.4} y1={h} y2={l} strokeWidth="1.5" /><rect x={7.4 + i * 11.4} y={Math.min(o, c)} width="7.2" height={Math.max(3, Math.abs(o - c))} rx="1" stroke="none" /></g>
}
const dots = (cx: number, cy: number, c: string, pts: [number, number][]) => <g fill={c}><circle cx={cx} cy={cy} r="15" fill={c} opacity=".14" />{pts.map(([x, y], i) => <circle key={i} cx={cx + x} cy={cy + y} r="2.5" />)}</g>
const row = (y: number, on: boolean) => (
  <g key={y} data-row fill={on ? "#58e6b0" : "#8fb6d8"} opacity={on ? 1 : 0.62}>
    <rect x="8" y={y} width="20" height="7.6" rx="2" /><rect x="32" y={y} width="50" height="7.6" rx="2" opacity=".72" /><rect x="86" y={y} width="30" height="7.6" rx="2" opacity=".5" />
  </g>
)
const sheet = (x: number, y: number, a: number, inner: ReactNode) => <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x="-26" y="-19" width="52" height="38" rx="4" fill="#f6f1e6" stroke="#0a0d1c" strokeWidth=".8" />{inner}</g>
const note = (x: number, y: number, a: number, c: string, date: string) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x="-21" y="-25" width="42" height="50" rx="4" fill={c} /><text x="0" y="-12" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#2b0f16">{date}</text>
    <g fill="#2b0f16" opacity=".42"><rect x="-14" y="-5" width="28" height="3.4" rx="1.7" /><rect x="-14" y="2" width="22" height="3.4" rx="1.7" /><rect x="-14" y="9" width="26" height="3.4" rx="1.7" /></g></g>
)

const SCENES: Record<string, ReactNode> = {
  video: (<><rect width="124" height="78" fill="url(#w-dusk)" /><g fill="#fff" opacity=".5">{Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={3 + i * 10.4} y="2" width="5.4" height="3.6" rx="1" /><rect x={3 + i * 10.4} y="72.4" width="5.4" height="3.6" rx="1" /></g>)}</g>
    <path d="M0 66H124" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" /><g data-wind stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".6"><path d="M8 24H28" /><path d="M2 40H24" /><path d="M12 54H34" /></g>{Array.from({ length: FRAMES }, (_, i) => runner(i))}</>),
  photo: (<><rect width="124" height="78" fill="url(#w-garden)" />{flower(27, 44, 0.86, "#ff8fd0", "#ff6bb8", 8, 0)}{flower(66, 36, 1.12, "#fff0f7", "#ffc2e2", 10, 1)}{flower(103, 47, 0.8, "#c9a3ff", "#a77bff", 7, 2)}
    <g fill="none" stroke="#fff" strokeWidth="2" opacity=".85"><path d="M6 17V6H17" /><path d="M107 6H118V17" /><path d="M118 61V72H107" /><path d="M17 72H6V61" /></g></>),
  music: (<><rect width="124" height="78" fill="#170f33" />{[24, 42, 58, 36, 50, 64, 46, 30, 54, 38, 22].map((h, i) => bar(i, h))}<path d="M4 71.4H120" stroke="#fff" strokeOpacity=".3" strokeWidth="1.2" /></>),
  trading: (<><rect width="124" height="78" fill="#0a1b22" /><g stroke="#fff" strokeOpacity=".1" strokeWidth="1">{[18, 36, 54].map((y) => <path key={y} d={`M0 ${y}H124`} />)}</g>
    {candle(0, 62, 52, 48, 68)}{candle(1, 52, 58, 46, 64)}{candle(2, 58, 44, 40, 62)}{candle(3, 44, 38, 32, 50)}{candle(4, 38, 48, 34, 54)}{candle(5, 48, 34, 28, 52)}{candle(6, 34, 26, 20, 40)}{candle(7, 26, 32, 22, 38)}{candle(8, 32, 18, 12, 36)}{candle(9, 18, 12, 7, 24)}
    <path d="M6 64C28 60 36 56 48 48S76 42 88 32S108 22 120 14" fill="none" stroke="#ffd46b" strokeWidth="2" /></>),
  sales: (<><rect width="124" height="78" fill="#0c1838" /><g data-funnel><path d="M20 21H104L92 35H32Z" fill="#5cc8ff" /><path d="M34 37.5H90L79 51H45Z" fill="#8f8bff" /><path d="M47 53.5H77L69 66H55Z" fill="#ff8fd0" /></g>
    <g fill="#cfe9ff">{[24, 34, 43, 52, 61, 70, 79, 88, 98].map((x, i) => <circle key={x} data-drop={i} cx={x} cy={i % 2 ? 8 : 13} r="2.6" />)}</g><g fill="#ffd46b"><circle cx="58" cy="72" r="2.8" /><circle cx="66" cy="72" r="2.8" /></g></>),
  data: (<><rect width="124" height="78" fill="#0b1730" />{[9, 21.5, 34, 46.5, 59].map((y, i) => row(y, i === 2))}</>),
  storage: (<><rect width="124" height="78" fill="#0e1a36" />{sheet(44, 45, -13, <g fill="#8b93a8"><rect x="-19" y="-11" width="32" height="3.6" rx="1.8" /><rect x="-19" y="-3" width="26" height="3.6" rx="1.8" /></g>)}{sheet(62, 41, -3, <rect x="-21" y="-14" width="42" height="28" rx="2" fill="#7fb7e8" />)}
    {sheet(80, 38, 8, <><rect x="-21" y="-14" width="42" height="28" rx="2" fill="#9fd0f5" /><path d="M-21 9L-8 -4L1 6L9 -1L21 10V12A2 2 0 0 1 19 14H-19A2 2 0 0 1 -21 12Z" fill="#3c8f63" /><circle cx="10" cy="-7" r="3.8" fill="#ffd46b" /></>)}</>),
  vectors: (<><rect width="124" height="78" fill="#0b1230" />{dots(30, 28, "#5cc8ff", [[-7, -4], [2, -8], [6, 2], [-2, 5], [-9, 6]])}{dots(84, 24, "#ff8fd0", [[-6, -5], [4, -7], [8, 3], [-1, 6]])}{dots(62, 57, "#ffd46b", [[-9, 0], [0, -6], [7, 2], [-2, 7], [10, -6]])}</>),
  embeddings: (<><rect width="124" height="78" fill="#08182a" /><g fontFamily="ui-monospace, Menlo, monospace" fontSize="11.4" fill="#58e6b0">{["0.12 −0.80  0.44", "−0.03 0.91 −0.27", "0.65  0.08 −0.52", "−0.71 0.33  0.19"].map((t, i) => <text key={t} data-digits={i} x="7" y={18 + i * 16.4} opacity={1 - i * 0.18} xmlSpace="preserve">{t}</text>)}</g></>),
  graph: (<><rect width="124" height="78" fill="#120e2e" /><g stroke="#b58cff" strokeWidth="2" opacity=".85"><path data-edge="0" d="M22 22L56 40" /><path data-edge="1" d="M56 40L98 20" /><path data-edge="2" d="M56 40L38 64" /><path data-edge="3" d="M56 40L90 58" /><path data-edge="4" d="M98 20L90 58" /></g>
    <circle cx="22" cy="22" r="6" fill="#5cc8ff" /><circle cx="98" cy="20" r="7" fill="#ff8fd0" /><circle cx="38" cy="64" r="5.4" fill="#58e6b0" /><circle cx="90" cy="58" r="6.4" fill="#ffd46b" /><circle cx="56" cy="40" r="9" fill="#efe6ff" /></>),
  memory: (<><rect width="124" height="78" fill="#171033" />{note(34, 43, -13, "#cdbff2", "03.09")}{note(62, 40, -2, "#e6ddfb", "12.10")}{note(90, 38, 9, "#fffaf0", "22.12")}</>),
  config: (<><rect width="124" height="78" fill="#1b1030" />{[[18, 78], [39, 44], [60, 96]].map(([y, x], i) => <g key={y}><rect x="10" y={y - 2.4} width="104" height="4.8" rx="2.4" fill="#fff" opacity=".18" /><rect x="10" y={y - 2.4} width={x - 10} height="4.8" rx="2.4" fill="#ff8fd0" /><circle data-knob={i} cx={x} cy={y} r="7" fill="#fff" /></g>)}</>),
  market: (<><rect width="124" height="78" fill="#08211f" />{[["#5cc8ff", 10, 9], ["#ff8fd0", 47, 9], ["#ffd46b", 84, 9], ["#b58cff", 10, 43], ["#58e6b0", 47, 39], ["#ff9a6b", 84, 43]].map(([c, x, y], i) => <g key={i} data-ware={i} transform={`translate(${x} ${y})`}><rect width="30" height="27" rx="4" fill={c as string} /><rect x="5" y="17" width="20" height="3.4" rx="1.7" fill="#06121a" opacity=".5" /></g>)}</>),
}

/** The colours the windows share, once per board. */
export function WindowDefs() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="w-eq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8fd0" /><stop offset=".5" stopColor="#b58cff" /><stop offset="1" stopColor="#5cc8ff" /></linearGradient>
        <linearGradient id="w-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b2a86" /><stop offset=".62" stopColor="#d8566b" /><stop offset="1" stopColor="#ffb45c" /></linearGradient>
        <linearGradient id="w-garden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d5a4c" /><stop offset="1" stopColor="#0c3130" /></linearGradient>
      </defs>
    </svg>
  )
}

export function ChipWindow({ id }: { id: string }) {
  const scene = SCENES[id]
  return scene ? <svg aria-hidden viewBox="0 0 124 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">{scene}</svg> : null
}
