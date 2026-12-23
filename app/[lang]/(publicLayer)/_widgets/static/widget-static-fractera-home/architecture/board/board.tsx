// @local — the motherboard: a server component, whole without JavaScript. Every part is a real box of three faces (the top and the two sides the viewer
// sees) with a soft shadow under it, never a stack of slices. The camera is the one of `geometry.ts` (`HERO`): the CSS and `project()` do the same maths,
// so a gold line always ends on its part. The film is an attribute on the stage (`data-film`), its seconds are `film.ts`.
import type { CSSProperties, ReactNode } from "react"
import { CHIP, CHIPS, CHIP_T, CORE, H, HERO, LEGS, NEIGHBOURS, SIGNIN, TELEGRAM, W, anchorOf, between, project, thick, track, type Chip, type View } from "./geometry"
import { REST, STEPS, T, fallOf, filmCss, landOf, outOf, startOf } from "./film"
import { Laptop, type DesktopWords } from "./laptop"
import type { Shelf } from "./shelves"
import { ChipWindow, WindowDefs } from "./windows"
import { FilmControl, type ControlWords } from "./film.client"
import b from "./board.module.css"

export type BoardWords = {
  /** Engraved on the parts. */
  signin: string
  telegram: string
  core: string
  chips: Record<string, string[]>
  /** The gold lines carry the name alone (Roma, message 84); the sentence is for the machine copy. */
  notes: Record<string, { name: string; text: string }>
  era: string
  desktop: DesktopWords
  control: ControlWords
}

const u = (n: number) => `calc(${Math.round(n * 100) / 100} * var(--u))`
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({ left: u(x), top: u(y), width: u(w), height: u(h) })
const vars = (v: Record<string, string | number>) => v as CSSProperties
/** When a gold name comes and when it gives its place to the next but one. */
const when = (id: string) => vars({ "--land": landOf(id).toFixed(2), "--out": outOf(id).toFixed(2) })

/** A solid part: the top face, the near side (it can carry a name) and the left side. */
function Part({ x, y, w, h, z, t, kind, near, children, hue, id }: { x: number; y: number; w: number; h: number; z: number; t: number; kind: string; near?: ReactNode; children?: ReactNode; hue?: string; id: string }) {
  const time = vars({ "--at": startOf(id).toFixed(2), "--fall": `${fallOf(id)}s`, "--land": landOf(id).toFixed(2) })
  return (
    <>
      <span aria-hidden className={b.shadow} style={{ ...box(x - t * 0.5, y + t * 0.3, w, h), ...vars({ "--z": u(z + 0.6) }), ...time }} />
      <div data-block="n70tm" data-part={id} className={`${b.part} ${b[kind]}`} style={{ ...box(x, y, w, h), ...vars({ "--z": u(z + t), ...(hue ? { "--hue": hue } : {}) }), ...time }}>
        {(kind === "chip" || kind === "alive") && <span aria-hidden className={b.legs} style={{ transform: `translateZ(${u(1.5 - t)})` }} />}
        <span className={b.near} style={{ height: u(t) }}>{near}</span>
        <span aria-hidden className={b.left} style={{ width: u(t) }} />
        <div data-block="dzl5e" className={b.top}>{children}</div>
      </div>
    </>
  )
}

function ChipPart({ c, name }: { c: Chip; name: string[] }) {
  if (c.kind === "empty") return <div data-block="wyii5" className={b.empty} style={{ ...box(c.x + 6, c.y + 6, CHIP - 12, CHIP - 12), transform: `translateZ(${u(1)})` }}>{name.map((l) => <span key={l}>{l}</span>)}</div>
  return (
    <Part id={c.id} x={c.x + LEGS} y={c.y + LEGS} w={CHIP - 2 * LEGS} h={CHIP - 2 * LEGS} z={3} t={CHIP_T} kind={c.kind === "alive" ? "alive" : "chip"} hue={c.hue} near={<b className={b.chipName} style={{ fontSize: u(Math.min(17, 236 / name.join(" ").length)) }}>{name.join(" ")}</b>}>
      <div data-block="hkj3q" className={b.glass}><ChipWindow id={c.id} /></div>
    </Part>
  )
}

/** A current: a wide pale haze, three bright threads of different hues in it and a spark that runs while the film plays. No blur filter: it would be
 *  counted anew every frame. `d` gives the track by its place in the bundle. */
function Current({ id, d, hue, at, n }: { id: string; d: (k: number) => string; hue: string; at: number; n: number }) {
  return (
    <g className={b.current} style={vars({ "--land": at.toFixed(2), "--n": n % 5 })} data-current={id}>
      <path className={b.haze} d={d(0)} stroke={hue} />
      {[-1.6, 0, 1.6].map((k, i) => <path key={k} className={b.thread} d={d(k)} stroke={i === 1 ? hue : TINTS[(n + i) % TINTS.length]} />)}
      <path className={b.spark} d={d(n % 2 ? -1.6 : 1.6)} /><path className={b.spark} d={d(0)} />
    </g>
  )
}
const TINTS = ["#ff8fd0", "#b58cff", "#58e6b0", "#5cc8ff"]

/** `stage` — which moment the still shows: the bare board, the stack in the centre, everything in its place (the film starts from it) or the open laptop. */
export function Board({ words, shelves, view = HERO, stage = "whole", film = false }: { words: BoardWords; shelves: Shelf[]; view?: View; stage?: "bare" | "centre" | "whole" | "laptop"; film?: boolean }) {
  const v = view
  const chips = stage === "whole" ? CHIPS : []
  const live = chips.filter((c) => c.kind !== "empty")
  const some = (side: string) => live.filter((c) => c.side === side).map((c) => <ChipPart key={c.id} c={c} name={words.chips[c.id] ?? []} />)
  const times = film ? Object.fromEntries((["base", "deck", "lid", "open", "light", "desk", "hello", "many", "far", "out", "title"] as const).map((k) => [`--t-${k}`, T[k]])) : {}
  return (
    <div data-block="s36jx" data-stage className={b.stage} style={{ width: u(v.w), height: u(v.h), ...vars(times) }}>
      {film && <style dangerouslySetInnerHTML={{ __html: filmCss({ x: REST.x - v.cx, y: REST.y - v.cy, s: REST.s }) }} />}
      <WindowDefs />
      <div data-block="kbtvt" className={b.camera} style={{ perspective: u(v.p), perspectiveOrigin: `${u(v.ox)} ${u(v.oy)}` }}>
        <div data-block="obugj" data-rig className={b.rig} style={{ transformOrigin: `${u(v.cx)} ${u(v.cy)}` }}>
          <div data-block="racwt" className={b.board} style={{ width: u(W), height: u(H), left: u(v.cx - W / 2), top: u(v.cy - H / 2), transform: `scale3d(${v.k}, ${v.k}, ${v.k}) rotateX(${v.rx}deg) rotateZ(${v.rz}deg)` }}>
            {stage !== "laptop" && (
              <div data-block="l8n37" className={b.stack}>
                <span aria-hidden className={b.floor} style={{ transform: `translateZ(${u(-70)})` }} />
                <div data-block="h77t7" aria-hidden className={b.face} style={{ boxShadow: `inset 0 0 0 ${u(1.5)} rgb(190 255 220 / 0.35), ${thick(18, [214, 230, 172], [66, 88, 52], 8)}` }}><span className={b.sheen} /></div>
                {live.length > 0 && (
                  <svg aria-hidden className={b.currents} viewBox={`0 0 ${W} ${H}`} style={{ transform: `translateZ(${u(1)})` }}>
                    <g className={b.wave}>{CHIPS.map((c) => <path key={c.id} d={track(c, 0)} />)}</g>
                    {live.map((c, i) => <Current key={c.id} id={c.id} d={(k) => track(c, k)} hue={c.hue} at={landOf(c.id)} n={i} />)}
                    {NEIGHBOURS.filter(([p, q]) => p.kind !== "empty" && q.kind !== "empty").map(([p, q], i) => <Current key={p.id} id={`${p.id}-${q.id}`} d={(k) => between(p, q, k)} hue={i % 2 ? p.hue : q.hue} at={Math.max(landOf(p.id), landOf(q.id)) + 0.4} n={i + 2} />)}
                  </svg>
                )}
                {live.map((c) => <span key={c.id} aria-hidden className={b.pool} style={{ ...box(c.x - 34, c.y - 34, CHIP + 68, CHIP + 68), transform: `translateZ(${u(0.8)})`, ...vars({ "--hue": c.hue, "--land": landOf(c.id).toFixed(2) }) }} />)}
                {chips.filter((c) => c.kind === "empty").map((c) => <ChipPart key={c.id} c={c} name={words.chips[c.id] ?? []} />)}
                {some("top")}
                {some("right")}
                {stage !== "bare" && (
                  <>
                    <Part id="signin" {...SIGNIN} kind="dark" near={<b className={b.stamp}>{words.signin}</b>}><Screws /></Part>
                    <Part id="telegram" {...TELEGRAM} kind="blue" near={<b className={b.stampThin}>{words.telegram}</b>}><Screws /><div data-block="iz6xq" className={b.plate}><Plane /><p data-block="gpqfm" className={b.plateName}>{words.telegram}</p></div></Part>
                    <Part id="core-base" x={CORE.x - 16} y={CORE.y - 16} w={CORE.w + 32} h={CORE.h + 32} z={CORE.z} t={9} kind="substrate" />
                    <Part id="core" {...CORE} z={CORE.z + 9} t={CORE.t - 9} kind="nickel" near={<b className={b.stampCore}>Fractera · {words.core}</b>}><span aria-hidden className={b.ring} /><p data-block="ebnz9" className={b.coreName}><b>Fractera</b><span>{words.core}</span></p></Part>
                  </>
                )}
                {some("left")}
                {some("bottom")}
              </div>
            )}
            {film && <Laptop words={words.desktop} stage="film" />}
            {stage === "laptop" && <Laptop words={words.desktop} stage="open" />}
          </div>
        </div>
      </div>
      <div data-block="a41ch" data-names className={b.notes}>
        <svg aria-hidden className={b.lines} viewBox={`0 0 ${v.w} ${v.h}`}>
          {shelves.map((n) => {
            const [ax, ay] = project(v, ...anchorOf(n.at))
            return <g key={n.at} className={n.main ? undefined : b.extra} style={when(n.at)}><path pathLength={1} d={`M${ax.toFixed(1)} ${ay.toFixed(1)}L${n.x} ${n.y}`} /><circle cx={ax.toFixed(1)} cy={ay.toFixed(1)} r="5" /></g>
          })}
        </svg>
        {shelves.map((n) => (
          <div data-block="q03cc" key={n.at} className={[b.note, n.side === "l" ? b.toLeft : b.toRight, n.hang ? b.hang : b.stand, n.main ? "" : b.extra].join(" ")} style={{ top: u(n.y), ...(n.side === "r" ? { left: u(n.x) } : { right: u(v.w - n.x) }), ...when(n.at) }}>{words.notes[n.at]?.name}</div>
        ))}
      </div>
      {film && (
        <>
          <p data-block="pedhu" className={b.era}>{words.era}</p>
          <FilmControl words={words.control} steps={STEPS.map(({ id, at }) => ({ id, at }))} end={T.end} far={T.far} bend={T.bend} />
        </>
      )}
    </div>
  )
}

/** The paper plane of Telegram, ordered by Roma (message 82); Telegram lets anyone use it who does not speak in its name (telegram.org/tour/screenshots). */
const Plane = () => (
  <svg aria-hidden viewBox="0 0 24 24" className={b.plane}>
    <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#37bbfe" /><stop offset="1" stopColor="#007dbb" /></linearGradient></defs>
    <circle cx="12" cy="12" r="12" fill="url(#tg)" />
    <path fill="#fff" d="M5.43 11.87c3.5-1.52 5.83-2.53 7-3.01 3.33-1.39 4.02-1.63 4.47-1.64.1 0 .32.02.47.14.12.1.15.23.17.33.02.1.04.31.02.48-.18 1.9-.96 6.5-1.36 8.62-.17.9-.5 1.2-.82 1.23-.7.06-1.22-.46-1.9-.9-1.06-.69-1.65-1.12-2.68-1.8-1.19-.78-.42-1.21.26-1.91.18-.18 3.25-2.98 3.31-3.23.01-.03.02-.15-.06-.21-.07-.06-.18-.04-.26-.02-.11.02-1.89 1.2-5.33 3.52-.5.35-.96.52-1.37.51-.45-.01-1.32-.26-1.96-.47-.8-.26-1.43-.4-1.37-.83.03-.23.34-.46.93-.7z" />
  </svg>
)

const Screws = () => <>{["tl", "tr", "bl", "br"].map((k, i) => <i key={k} aria-hidden className={`${b.screw} ${b[k]}`} style={vars({ "--i": i })} />)}</>
