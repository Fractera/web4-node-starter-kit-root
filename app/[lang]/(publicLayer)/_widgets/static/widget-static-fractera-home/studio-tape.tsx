// @local — the editor's tape of the scene «Студия ролика» (studio.tsx): frames of the run, and under them the three layers again as tracks —
// violet for the movement, teal for the voice, red for the titles. The tape is drawn twice, so it runs without a seam.
import type { CSSProperties } from "react"
import { Sparkles, Type } from "lucide-react"
import { wave } from "./studio-parts"

const VOICE = wave(140, 19, 5)
const FINISH = [9, 9, 9]
const RUN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
const MOVES: [number, number, number[]][] = [[206, 440, [64, 30]], [700, 330, [48]], [1078, 190, [36]]]
const VOICES: [number, number][] = [[40, 640], [724, 520]]
const TITLES: [number, number, number[]][] = [[300, 210, [88, 40]], [760, 250, [120]], [60, 150, [60]]]
const frame = (f: number) => ({ "--f": f }) as CSSProperties

function Loop() {
  return (
    <div data-block="m2m7b" className="vs-lp">
      <div data-block="nqgmw" className="vs-rl">{Array.from({ length: 15 }, (_, i) => <b key={i} style={{ left: i * 87 + 5 }}>{`0:${String(i * 2).padStart(2, "0")}`}</b>)}</div>
      <div data-block="o2o1c" className="vs-fr a">{FINISH.map((f, i) => <i key={i} style={frame(f)} />)}</div>
      <div data-block="x66cl" className="vs-fr b">{RUN.map((f) => <i key={f} style={frame(f)} />)}</div>
      {MOVES.map(([left, width, bars]) => <div data-block="fem66" key={left} className="vs-cl e" style={{ left, width }}><Sparkles size={12} />{bars.map((b) => <i key={b} style={{ width: b }} />)}</div>)}
      {VOICES.map(([left, width]) => (
        <div data-block="yo5md" key={left} className="vs-cl w" style={{ left, width }}>
          <svg width={width} height="23" fill="none" stroke="rgb(226 255 253 / .92)" strokeWidth="2.4" strokeLinecap="round"><path transform="translate(4 2)" d={VOICE} /></svg>
        </div>
      ))}
      {TITLES.map(([left, width, bars]) => <div data-block="b6r3z" key={left} className="vs-cl t" style={{ left, width }}><Type size={11} />{bars.map((b) => <i key={b} style={{ width: b }} />)}</div>)}
    </div>
  )
}

export function StudioTape() {
  return (
    <div data-block="fbd5d" className="vs-tl">
      <div data-block="yqi03" className="vs-run"><Loop /><Loop /></div>
      <span className="vs-hdl" />
    </div>
  )
}
