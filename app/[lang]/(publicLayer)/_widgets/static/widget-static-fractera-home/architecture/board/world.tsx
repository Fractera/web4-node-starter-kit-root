// @local — the many laptops: our own laptop as a picture (`textures-field.mjs`), seen by the same camera, with other people's work on the screens. Ours is
// the nearest and the largest, the others go away to the horizon, smaller and paler; threads run from one to another over the ground. It is mounted by
// `film.client.tsx` only where the film plays: a phone never loads these pictures.
import { H, HERO, W, project, type View } from "./geometry"
import { REST, T } from "./film"
import w from "./world.module.css"

const GROUND: View = { ...HERO, cx: REST.x, cy: REST.y, ox: REST.x + 6, oy: 292, k: HERO.k * REST.s, p: 540 }
/** The box of a picture and the point in it where the middle of the laptop stands: `BOX` of `textures-field.mjs`, drawn at k = 0.3. */
const BOX = { w: 660, x: 330, y: 420, k: 0.3 }
const WORK = ["chat", "table", "chart", "shop", "video"]
const HUES = ["#ff8fd0", "#b58cff", "#58e6b0", "#5cc8ff", "#ffd9a4"]

type Spot = { i: number; j: number; x: number; y: number; f: number; far: number }
const SPOTS: Spot[] = []
const turn = (HERO.rz * Math.PI) / 180
for (let i = -11; i <= 11; i++) for (let j = -14; j <= 11; j++) {
  const [dx, dy] = [i * 2050, j * 2050]
  if (dx * Math.sin(turn) + dy * Math.cos(turn) > 40) continue
  const [x, y] = project(GROUND, W / 2 + dx, H / 2 + dy)
  const [x2, y2] = project(GROUND, W / 2 + dx + 10, H / 2 + dy)
  const f = Math.hypot(x2 - x, y2 - y) / (10 * GROUND.k)
  if (f < 0.2 || x < -70 || x > 790 || y < 96) continue
  SPOTS.push({ i, j, x, y, f, far: Math.hypot(i, j) })
}
const at = (i: number, j: number) => SPOTS.find((s) => s.i === i && s.j === j)
const LINES = SPOTS.flatMap((s) => [at(s.i + 1, s.j), at(s.i, s.j + 1)].filter((o): o is Spot => !!o).map((o) => [s, o] as const))
/** Two, then six, then twenty, then all the rest. */
const delay = (far: number) => (T.many + 1.5 + Math.min(1.9, (far - 1) * 0.27)).toFixed(2)
const pale = (f: number) => Math.min(1, 0.34 + f * 0.8).toFixed(2)

export function World() {
  return (
    <svg aria-hidden className={w.world} viewBox="0 0 720 900">
      <g className={w.back}>
        <g fill="none" strokeLinecap="round">
          {LINES.map(([a, c], n) => {
            const d = `M${a.x.toFixed(0)} ${a.y.toFixed(0)}L${c.x.toFixed(0)} ${c.y.toFixed(0)}`
            const hue = HUES[n % HUES.length]
            return (
              <g key={`${a.i}.${a.j}.${c.i}.${c.j}`} className={w.thread} opacity={pale(a.f)} style={{ ["--d" as string]: delay(Math.max(a.far, c.far) + 0.4) }}>
                <path d={d} stroke={hue} strokeWidth={Math.max(0.8, 3.2 * a.f).toFixed(1)} opacity=".62" />
                {n % 2 === 0 && <path className={w.pulse} d={d} pathLength={1} stroke="#ffffff" strokeWidth={Math.max(1, 3.8 * a.f).toFixed(1)} style={{ ["--p" as string]: `${(n % 7) * -0.23}s` }} />}
              </g>
            )
          })}
        </g>
        {SPOTS.filter((s) => s.far > 0).sort((a, c) => a.y - c.y).map((s) => {
          const k = (GROUND.k / BOX.k) * s.f
          return (
            <g key={`${s.i}.${s.j}`} className={w.lap} style={{ ["--d" as string]: delay(s.far) }}>
              {[WORK[Math.abs(s.i * 3 + s.j * 7) % WORK.length], "night"].map((name) => (
                <image key={name} href={`/home/board/lap-${name}.webp`} opacity={name === "night" ? (1 - Number(pale(s.f))).toFixed(2) : undefined} x={(s.x - BOX.x * k).toFixed(1)} y={(s.y - BOX.y * k).toFixed(1)} width={(BOX.w * k).toFixed(1)} height={(BOX.w * k).toFixed(1)} />
              ))}
            </g>
          )
        })}
      </g>
    </svg>
  )
}
