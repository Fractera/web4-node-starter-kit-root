// @local — one square chip with legs, the picture of a section of the page «Starters» (Roma to the core, Telegram 1977). The chip of the motherboard, but as ONE flat SVG: no 3D layers, so a phone gets a
// plain still drawing. The faces of the body are laid by matrices, an orthographic look from above; `flip` turns the near corner to the other side, towards the words. Motion — starters.module.css.
import type { CSSProperties, ReactNode } from "react"
import { Face } from "./faces"
import type { PartId } from "./words"
import s from "./starters.module.css"

const BODY = 148, THICK = 34, LEG = 15, HALF = BODY / 2
const AX = 0.848, AY = 0.341, BX = 0.53, BY = 0.545, DOWN = 0.766

/** The colours the chips share, once per page. */
export function ChipDefs() {
  const grad = (id: string, stops: [number, string][], to: { x2: string; y2: string } = { x2: "0", y2: "1" }) => <linearGradient id={id} x1="0" y1="0" {...to}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
  return (
    <svg aria-hidden width="0" height="0" className={s.defs}>
      <defs>
        {grad("st-top", [[0, "#3b4052"], [0.5, "#262a37"], [1, "#1a1d28"]], { x2: "1", y2: "1" })}
        {grad("st-near", [[0, "#4a4f60"], [0.34, "#1b1e28"], [1, "#0c0d13"]])}
        {grad("st-side", [[0, "#646a7d"], [0.4, "#282b36"], [1, "#131520"]])}
        {grad("st-steel", [[0, "#f4f6fa"], [0.45, "#c3c9d5"], [0.7, "#e6e9ef"], [1, "#aab1bf"]], { x2: "1", y2: "1" })}
        {grad("st-steel-near", [[0, "#ffffff"], [0.24, "#b3bac7"], [1, "#6a7182"]])}
        {grad("st-dusk", [[0, "#3b1a72"], [1, "#7a2a63"]])}
        {grad("st-card", [[0, "#8f8bff"], [1, "#5cc8ff"]], { x2: "1", y2: "1" })}
        {grad("st-shine", [[0, "rgb(255 255 255 / 0.3)"], [0.3, "rgb(255 255 255 / 0.04)"], [0.45, "rgb(255 255 255 / 0)"]], { x2: "1", y2: "1" })}
        <radialGradient id="st-spark" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="165"><stop offset=".6" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <clipPath id="st-glass"><rect width="100" height="100" rx="5" /></clipPath>
      </defs>
    </svg>
  )
}

/** The tracks of the board that run from the legs into the night: three on each side, bent as on a real board. */
const RUNS = [-34, 0, 34].flatMap((k) => {
  const bend = k * 1.5, a = HALF + LEG, m = a + 14, n = m + Math.abs(bend - k), e = 200
  return [`M${k} ${a}V${m}L${bend} ${n}V${e}`, `M${a} ${k}H${m}L${n} ${bend}H${e}`, `M${k} ${-a}V${-m}L${bend} ${-n}V${-e}`, `M${-a} ${k}H${-m}L${-n} ${bend}H${-e}`]
})

export function Chip({ id, name, hue, label, flip = false, slot, className }: { id: PartId; name: string; hue: string; label: string; flip?: boolean; /** an empty place in the board, with these words in it */ slot?: string[]; className?: string }) {
  const f = flip ? -1 : 1
  const plane = `matrix(${AX} ${-f * AY} ${f * BX} ${BY} 0 0)`
  const steel = id === "core"
  // the corner the two visible sides grow from, on the plane of the top
  const near = `matrix(${AX} ${-f * AY} 0 ${DOWN} ${-HALF * AX + f * HALF * BX} ${f * HALF * AY + HALF * BY})`
  const side = flip ? `matrix(${-BX} ${BY} 0 ${DOWN} ${HALF * AX + HALF * BX} ${HALF * AY - HALF * BY})` : `matrix(${BX} ${BY} 0 ${DOWN} ${-HALF * AX - HALF * BX} ${HALF * AY - HALF * BY})`
  const ground = (inner: ReactNode) => <g transform={`translate(0 ${THICK * DOWN})`}><g transform={plane}>{inner}</g></g>
  const legs = [[-HALF + 7, -HALF - LEG / 2, HALF - 7, -HALF - LEG / 2], [-HALF + 7, HALF + LEG / 2, HALF - 7, HALF + LEG / 2], [-HALF - LEG / 2, -HALF + 7, -HALF - LEG / 2, HALF - 7], [HALF + LEG / 2, -HALF + 7, HALF + LEG / 2, HALF - 7]]
  return (
    <svg role="img" aria-label={label} viewBox="-150 -98 300 232" className={className} style={{ "--hue": hue } as CSSProperties}>
      <defs>
        <radialGradient id={`st-run-${id}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="178"><stop offset=".45" stopColor={hue} stopOpacity=".9" /><stop offset="1" stopColor={hue} stopOpacity="0" /></radialGradient>
        <radialGradient id={`st-pool-${id}`}><stop offset=".3" stopColor={hue} stopOpacity=".42" /><stop offset="1" stopColor={hue} stopOpacity="0" /></radialGradient>
      </defs>
      {ground(<>
        <circle r="160" fill={`url(#st-pool-${id})`} />
        <g fill="none" stroke={`url(#st-run-${id})`} strokeWidth="4" strokeLinejoin="round">{RUNS.map((d) => <path key={d} d={d} />)}</g>
        {slot ? null : <g data-m="sparks" fill="none" stroke="url(#st-spark)" strokeWidth="4" strokeLinecap="round">{[RUNS[1], RUNS[4], RUNS[7], RUNS[10]].map((d, i) => <path key={d} data-m="spark" pathLength={100} style={{ "--i": i } as CSSProperties} d={d} />)}</g>}
        {slot ? <>
          <rect x={-HALF} y={-HALF} width={BODY} height={BODY} rx="12" fill="#06251a" stroke="#ffd9a4" strokeWidth="3" strokeDasharray="9 7" />
          <text textAnchor="middle" fontSize="25" fontWeight="650" fill="#ffd9a4">{slot.map((l, i) => <tspan key={l} x="0" y={i * 30 - (slot.length - 1) * 15 + 9}>{l}</tspan>)}</text>
        </> : <g strokeWidth={LEG}>
          {legs.map(([x1, y1, x2, y2]) => <g key={`${x1}${y1}`}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9aa3b3" strokeDasharray="5.4 3.85" /><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fdfefe" strokeDasharray="1.9 7.35" /></g>)}
        </g>}
      </>)}
      {slot ? null : <>
        <g transform={side}><rect width={BODY} height={THICK} fill={steel ? "url(#st-steel-near)" : "url(#st-side)"} /><rect width={BODY} height={THICK} fill={steel ? "#39404f" : hue} opacity=".22" /></g>
        <g transform={near}><rect width={BODY} height={THICK} fill={steel ? "url(#st-steel-near)" : "url(#st-near)"} /><rect width={BODY} height="2.4" fill={hue} opacity=".8" />
          <text x={HALF} y={THICK / 2 + 6.2} textAnchor="middle" fontSize={Math.min(18, 200 / name.length)} fontWeight="680" fill={steel ? "#2d3340" : "#f6f8fd"}>{name}</text></g>
        <g transform={plane}><g transform={`translate(${-HALF} ${-HALF})`}>
          <rect width={BODY} height={BODY} rx="5" fill={steel ? "url(#st-steel)" : "url(#st-top)"} />
          <rect x="1.2" y="1.2" width={BODY - 2.4} height={BODY - 2.4} rx="4.5" fill="none" stroke={steel ? "#ffffff" : hue} strokeWidth="2.4" />
          {steel ? <>
            <rect data-m="ring" x="14" y="14" width={BODY - 28} height={BODY - 28} rx="9" fill="none" stroke="#e8a94e" strokeWidth="4" />
            <text x={HALF} y={HALF + 3} textAnchor="middle" fontSize="28" fontWeight="780" letterSpacing="-1" fill="#39404f">Fractera</text><text x={HALF} y={HALF + 26} textAnchor="middle" fontSize="18" fontWeight="600" fill="#39404f">{name.toLowerCase()}</text>
          </> : <g transform="translate(11 11) scale(1.26)" clipPath="url(#st-glass)"><Face id={id} /><rect width="100" height="100" fill="url(#st-shine)" /></g>}
        </g></g>
      </>}
    </svg>
  )
}
