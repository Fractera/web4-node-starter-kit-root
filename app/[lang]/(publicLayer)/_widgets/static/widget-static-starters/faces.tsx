// @local — what lives in the window of every chip on the page «Starters» (Roma to the core, Telegram 1977: «на ней есть анимация минимальная примерно в том стиле»). The motifs are
// those of the motherboard (development-docs/home-board/scene/windows.tsx), redrawn for a square window of 100 × 100; core, sign-in, projects, Geochron, design, payments and the template are
// new. Each picture is whole without motion; what may move carries data-m, and only starters.module.css moves it.
import type { CSSProperties, ReactNode } from "react"
import type { PartId } from "./words"

const at = (i: number) => ({ "--i": i }) as CSSProperties
const ink = (c: string) => <rect width="100" height="100" fill={c} />

const matter = (y: number, w: number, i: number) => (
  <g key={y}>
    <rect x="9" y={y} width="82" height="20" rx="6" fill="#fff" opacity=".12" />
    <circle cx="21" cy={y + 10} r="6" fill="none" stroke="#ffd9a4" strokeWidth="2" />
    <path data-m="tick" style={at(i)} d={`M17.6 ${y + 10.2}l2.6 2.8 5-6`} fill="none" stroke="#58e6b0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="33" y={y + 5} width={w} height="4.4" rx="2.2" fill="#fff" opacity=".9" /><rect x="33" y={y + 12} width={w * 0.62} height="3.4" rx="1.7" fill="#fff" opacity=".45" />
  </g>
)
const row = (y: number, on: boolean, i: number) => (
  <g key={y} data-m="blink" style={at(i)} fill={on ? "#58e6b0" : "#8fb6d8"} opacity={on ? 1 : 0.62}>
    <rect x="8" y={y} width="17" height="9" rx="2.4" /><rect x="29" y={y} width="38" height="9" rx="2.4" opacity=".72" /><rect x="71" y={y} width="21" height="9" rx="2.4" opacity=".5" />
  </g>
)
const sheet = (x: number, y: number, a: number, inner: ReactNode) => <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x="-30" y="-23" width="60" height="46" rx="5" fill="#f6f1e6" stroke="#0a0d1c" strokeWidth="1" />{inner}</g>
const cloud = (cx: number, cy: number, c: string, i: number, pts: [number, number][]) => (
  <g key={c} data-m="blink" style={at(i)} fill={c}><circle cx={cx} cy={cy} r="19" opacity=".16" />{pts.map(([x, y]) => <circle key={`${x}${y}`} cx={cx + x} cy={cy + y} r="3.2" />)}</g>
)
const note = (x: number, y: number, a: number, c: string, date: string, i: number) => (
  <g key={date} transform={`translate(${x} ${y}) rotate(${a})`}><g data-m="lift" style={at(i)}><rect x="-20" y="-28" width="40" height="56" rx="4.5" fill={c} /><text x="-16.5" y="-15" fontSize="8.4" fontWeight="700" fill="#2b0f16">{date}</text>
    <g fill="#2b0f16" opacity=".42"><rect x="-13" y="-6" width="26" height="3.6" rx="1.8" /><rect x="-13" y="2" width="20" height="3.6" rx="1.8" /><rect x="-13" y="10" width="24" height="3.6" rx="1.8" /></g></g></g>
)
const WARES = ["#5cc8ff", "#ff8fd0", "#ffd46b", "#b58cff", "#58e6b0", "#ff9a6b", "#ffd46b", "#5cc8ff", "#ff8fd0"]
const card = (x: number, y: number, c: string) => <g key={`${x}-${y}`}><rect x={x} y={y} width="23" height="17" rx="3.5" fill={c} /><rect x={x + 4} y={y + 5} width="14" height="2.8" rx="1.4" fill="#12091f" opacity=".5" /><rect x={x + 4} y={y + 10} width="9" height="2.8" rx="1.4" fill="#12091f" opacity=".35" /></g>
const track = (x: number, y: number, w: number, c: string) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height="9" rx="4.5" fill={c} />

const FACES: Partial<Record<PartId, ReactNode>> = {
  hq: <>{ink("url(#st-dusk)")}{matter(11, 46, 0)}{matter(40, 36, 1)}{matter(69, 50, 2)}</>,
  auth: <>{ink("#08211f")}<path data-m="shackle" d="M35 42V29a15 15 0 0 1 30 0V42" fill="none" stroke="#d7ffe9" strokeWidth="7" strokeLinecap="round" /><rect x="25" y="40" width="50" height="36" rx="8" fill="#58e6b0" />
    <circle cx="50" cy="55" r="5" fill="#08211f" /><path d="M50 57v9" stroke="#08211f" strokeWidth="4.4" strokeLinecap="round" />{[32, 44, 56, 68].map((x, i) => <circle key={x} data-m="blink" style={at(i)} cx={x} cy="88" r="3.4" fill="#ffd9a4" />)}</>,
  data: <>{ink("#0b1730")}{[10, 27, 44, 61, 78].map((y, i) => row(y, i === 2, i))}</>,
  storage: <>{ink("#0e1a36")}{sheet(38, 62, -14, <g fill="#8b93a8"><rect x="-22" y="-13" width="36" height="4" rx="2" /><rect x="-22" y="-4" width="28" height="4" rx="2" /></g>)}{sheet(49, 53, -4, <rect x="-25" y="-18" width="50" height="36" rx="2.6" fill="#7fb7e8" />)}
    <g data-m="lift">{sheet(60, 43, 7, <><rect x="-25" y="-18" width="50" height="36" rx="2.6" fill="#9fd0f5" /><path d="M-25 12L-10 -5L1 8L11 -1L25 13V15A3 3 0 0 1 22 18H-22A3 3 0 0 1 -25 15Z" fill="#3c8f63" /><circle cx="12" cy="-8" r="4.6" fill="#ffd46b" /></>)}</g></>,
  embeddings: <>{ink("#08182a")}<g fontFamily="ui-monospace, Menlo, monospace" fontSize="13.4" fill="#58e6b0">{["0.12 −0.80", "−0.03 0.91", "0.65  0.08", "−0.71 0.33", "0.48 −0.27"].map((t, i) => <text key={t} data-m="blink" style={at(i)} x="9" y={19 + i * 17.6} xmlSpace="preserve">{t}</text>)}</g></>,
  vectors: <>{ink("#0b1230")}{cloud(29, 30, "#5cc8ff", 0, [[-8, -5], [3, -9], [7, 3], [-3, 6], [-11, 7]])}{cloud(74, 28, "#ff8fd0", 1, [[-7, -6], [5, -8], [9, 4], [-1, 7]])}{cloud(52, 73, "#ffd46b", 2, [[-10, 0], [0, -8], [8, 3], [-2, 9], [12, -7]])}</>,
  graph: <>{ink("#120e2e")}<g stroke="#b58cff" strokeWidth="2.6">{["M20 26L50 50", "M50 50L82 22", "M50 50L30 82", "M50 50L80 74", "M82 22L80 74"].map((d, i) => <path key={d} data-m="blink" style={at(i)} d={d} />)}</g>
    <circle cx="20" cy="26" r="7.6" fill="#5cc8ff" /><circle cx="82" cy="22" r="8.6" fill="#ff8fd0" /><circle cx="30" cy="82" r="6.8" fill="#58e6b0" /><circle cx="80" cy="74" r="8" fill="#ffd46b" /><circle cx="50" cy="50" r="11.4" fill="#efe6ff" /></>,
  memory: <>{ink("#171033")}{note(25, 57, -10, "#cdbff2", "03.09", 0)}{note(50, 52, -2, "#e6ddfb", "12.10", 1)}{note(75, 49, 7, "#fffaf0", "22.12", 2)}</>,
  config: <>{ink("#1b1030")}{[[20, 64], [40, 34], [60, 78], [80, 50]].map(([y, x], i) => <g key={y}><rect x="9" y={y - 2.8} width="82" height="5.6" rx="2.8" fill="#fff" opacity=".18" /><rect x="9" y={y - 2.8} width={x - 9} height="5.6" rx="2.8" fill="#ff8fd0" /><circle data-m="knob" style={at(i)} cx={x} cy={y} r="8" fill="#fff" /></g>)}</>,
  market: <>{ink("#08211f")}{WARES.map((c, i) => <g key={i} transform={`translate(${8 + (i % 3) * 29.5} ${8 + Math.floor(i / 3) * 29.5})`}><g data-m={i % 4 ? undefined : "lift"} style={at(i / 4)}><rect width="25" height="25" rx="5" fill={c} /><rect x="5" y="16" width="15" height="3.4" rx="1.7" fill="#06121a" opacity=".5" /></g></g>)}</>,
  browser: <>{ink("#0a1836")}<rect x="8" y="10" width="84" height="80" rx="7" fill="#f3f6fd" /><path d="M8 27V17a7 7 0 0 1 7-7h70a7 7 0 0 1 7 7v10Z" fill="#c9d6f2" />{["#ff8f8f", "#ffd46b", "#58e6b0"].map((c, i) => <circle key={c} cx={16 + i * 7.4} cy="18.5" r="2.5" fill={c} />)}<rect x="40" y="14.5" width="46" height="8" rx="4" fill="#fff" />
    {[34, 49].map((y, i) => <g key={y}><rect x="16" y={y} width="68" height="10.5" rx="3" fill="#fff" stroke="#9db4e6" strokeWidth="1.4" /><rect data-m="blink" style={at(i)} x="20" y={y + 3.4} width={i ? 30 : 44} height="3.8" rx="1.9" fill="#3d63c4" /></g>)}
    <rect x="16" y="67" width="38" height="14" rx="4.5" fill="#ffb45c" /><rect x="23" y="72" width="24" height="4" rx="2" fill="#3b1f05" opacity=".75" /><g data-m="lift"><path d="M58 66l17 8-7.2 2.2-2.6 7.2Z" fill="#12182c" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /></g></>,
  mail: <>{ink("#2a1530")}{[12, 30].map((y, i) => <g key={y}><rect x="9" y={y} width="82" height="14" rx="4.5" fill="#fff" opacity=".13" /><circle data-m="blink" style={at(i)} cx="18" cy={y + 7} r="3.4" fill={i ? "#5cc8ff" : "#ffb45c"} /><rect x="27" y={y + 3.4} width={i ? 34 : 46} height="3.4" rx="1.7" fill="#fff" opacity=".85" /><rect x="27" y={y + 8.4} width={i ? 48 : 30} height="2.6" rx="1.3" fill="#fff" opacity=".42" /></g>)}
    <g data-m="lift"><rect x="17" y="50" width="66" height="42" rx="6" fill="#fff4e0" /><path d="M19.5 53.5L50 75L80.5 53.5" fill="none" stroke="#e0913a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 89L40 70M80 89L60 70" stroke="#e0913a" strokeOpacity=".5" strokeWidth="2.4" strokeLinecap="round" /></g>
    <circle cx="80" cy="84" r="11" fill="#58e6b0" /><path data-m="tick" d="M74.6 84.4l3.9 4 7-8" fill="none" stroke="#06231a" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  posts: <>{ink("#2a0f2c")}<rect x="8" y="9" width="58" height="82" rx="7" fill="#fff4fa" /><circle cx="19" cy="20" r="5.4" fill="#ff8fd0" /><rect x="28" y="15.4" width="27" height="3.6" rx="1.8" fill="#2b0f1f" opacity=".75" /><rect x="28" y="21.6" width="17" height="2.8" rx="1.4" fill="#2b0f1f" opacity=".4" />
    <rect x="14" y="31" width="46" height="27" rx="4" fill="#5cc8ff" /><path d="M14 54L28 41L38 50L46 44L60 55V54a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4Z" fill="#3d63c4" /><circle cx="50" cy="38.6" r="3.6" fill="#ffd46b" />{[65, 72, 79].map((y, i) => <rect key={y} data-m="blink" style={at(i)} x="14" y={y} width={[46, 40, 25][i]} height="3.6" rx="1.8" fill="#2b0f1f" opacity=".6" />)}
    <g data-m="lift"><rect x="54" y="52" width="38" height="36" rx="6" fill="#12091f" stroke="#ff8fd0" strokeWidth="1.8" />{[[60, 10], [68, 15], [76, 13], [84, 24]].map(([x, h]) => <rect key={x} x={x - 1} y={83 - h} width="5" height={h} rx="1.6" fill={h > 20 ? "#58e6b0" : "#ff8fd0"} />)}</g></>,
  rivals: <>{ink("#06231d")}{[9, 53].map((x, i) => <g key={x}><rect x={x} y="12" width="38" height="58" rx="5" fill="#eefaf5" opacity={i ? 1 : 0.55} /><rect x={x + 5} y="18" width="20" height="4" rx="2" fill="#0c3a2f" opacity=".8" />{[28, 36, 60].map((y) => <rect key={y} x={x + 5} y={y} width={y === 36 ? 20 : 28} height="3.4" rx="1.7" fill="#0c3a2f" opacity=".32" />)}</g>)}
    <rect x="14" y="45" width="28" height="9" rx="3" fill="#8fb6a8" /><g data-m="lift"><rect x="58" y="44" width="28" height="11" rx="3" fill="#ffb45c" /><path d="M66 52l5.4-5.4 5.4 5.4" fill="none" stroke="#3b1f05" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>
    <g data-m="blink"><circle cx="66" cy="72" r="13" fill="#58e6b0" fillOpacity=".22" stroke="#58e6b0" strokeWidth="4" /><path d="M76 82l12 11" stroke="#58e6b0" strokeWidth="6" strokeLinecap="round" /></g></>,
  projects: <>{ink("#1d1240")}{[8, 38.5, 69].map((x) => <g key={x}><rect x={x - 3} y="8" width="29" height="84" rx="6" fill="#fff" opacity=".09" /><rect x={x + 3} y="13" width="13" height="3.6" rx="1.8" fill="#fff" opacity=".6" /></g>)}
    {card(8, 44, "#ffd46b")}{card(8, 65, "#5cc8ff")}{card(38.5, 44, "#b58cff")}{card(69, 23, "#58e6b0")}{card(69, 44, "#58e6b0")}<g data-m="card">{card(38.5, 23, "#ff8fd0")}</g></>,
  geochron: <>{ink("#1a0f3a")}<rect width="30" height="100" fill="#05000f" opacity=".45" /><g stroke="#fff" strokeOpacity=".3" strokeWidth="1.4">{[12, 26, 40, 54, 68, 82].map((x) => <path key={x} d={`M${x} 8v6`} />)}</g>
    {track(6, 24, 46, "#fb923c")}{track(34, 38, 58, "#60a5fa")}{track(10, 52, 30, "#34d399")}{track(48, 52, 40, "#f472b6")}{track(24, 66, 66, "#a78bfa")}{track(56, 80, 32, "#fbbf24")}<path data-m="now" d="M44 6V94" stroke="#fff" strokeWidth="2.4" /></>,
  design: <>{ink("#101a3c")}<rect x="9" y="9" width="82" height="60" rx="5" fill="#f6f1e6" /><rect x="14" y="14" width="72" height="26" rx="3" fill="#5cc8ff" /><rect data-m="look" style={at(0)} x="14" y="14" width="72" height="26" rx="3" fill="#ff8fd0" opacity="0" /><rect data-m="look" style={at(1)} x="14" y="14" width="72" height="26" rx="3" fill="#ffb45c" opacity="0" />
    <rect x="19" y="21" width="34" height="4.6" rx="2.3" fill="#12091f" opacity=".75" /><rect x="19" y="29" width="22" height="3.6" rx="1.8" fill="#12091f" opacity=".45" />{[14, 39.5, 65].map((x) => <rect key={x} x={x} y="45" width="21" height="19" rx="3" fill="#12091f" opacity=".16" />)}
    {["#5cc8ff", "#ff8fd0", "#ffb45c", "#58e6b0"].map((c, i) => <circle key={c} cx={20 + i * 20} cy="82" r="6.6" fill={c} />)}</>,
  stripe: <>{ink("#0f1033")}<g transform="rotate(-7 50 46)"><rect x="12" y="22" width="76" height="48" rx="7" fill="url(#st-card)" /><rect x="12" y="32" width="76" height="9" fill="#0f1033" opacity=".55" /><rect x="20" y="52" width="26" height="4.4" rx="2.2" fill="#fff" opacity=".8" /><rect x="20" y="60" width="16" height="3.6" rx="1.8" fill="#fff" opacity=".5" /></g>
    <circle cx="74" cy="74" r="13" fill="#58e6b0" /><path data-m="tick" d="M67.6 74.4l4.6 4.8 8.4-9.6" fill="none" stroke="#06231a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></>,
  native: <>{ink("#0c1c44")}<g stroke="#8fb6ff" strokeOpacity=".22" strokeWidth="1">{[20, 40, 60, 80].flatMap((n) => [<path key={`v${n}`} d={`M${n} 0V100`} />, <path key={`h${n}`} d={`M0 ${n}H100`} />])}</g><rect x="22" y="22" width="56" height="56" rx="7" fill="none" stroke="#cfe0ff" strokeWidth="2.4" strokeDasharray="6 5" />
    <path data-m="blink" d="M50 38V62M38 50H62" stroke="#ffd9a4" strokeWidth="5" strokeLinecap="round" /><path data-m="scan" d="M4 50H96" stroke="#5cc8ff" strokeWidth="2.6" strokeLinecap="round" opacity=".85" /></>,
}

export const Face = ({ id }: { id: PartId }) => FACES[id] ?? null
