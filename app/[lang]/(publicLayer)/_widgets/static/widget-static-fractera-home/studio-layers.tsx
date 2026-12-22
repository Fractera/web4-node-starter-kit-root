// @local — the four layers of the scene «Студия ролика» (studio.tsx), bottom up: the photo, the photo comes alive (where the runner was a
// moment ago and the joints the movement is counted by), the voice, the whole clip. The photo is Roma's (Telegram 1295, made in Nano
// Banana to our prompt); its outline and joints were traced on it (studio-pose.json, css pixels of the layer, 236 × 520), so they lie
// exactly on the runner under them; the player's frame and the tape are cut from the same photo (public/home/studio/).
import type { CSSProperties } from "react"
import { AudioLines, Clapperboard, ImageIcon, Mic, Sparkles, ThumbsUp } from "lucide-react"
import { StaticImage } from "@/components/media/static-image.server"
import pose from "./studio-pose.json"
import { wave } from "./studio-parts"
import type { HomeWords } from "./words"

type Joint = keyof typeof pose.joints
const J = pose.joints
const line = (...k: Joint[]) => `M${k.map((n) => J[n].join(" ")).join("L")}`
const BONES = [line("neck", "rs", "re", "rw", "rf"), line("neck", "ls", "le", "lw", "lf"), line("head", "neck", "chest", "hip"), line("hip", "rh", "rk", "ra", "rt"), line("hip", "lh", "lk", "la", "lt")].join("")
const HIDDEN: Joint[] = ["neck", "chest", "rf", "lf", "rt", "lt", "rh", "lh"]
const SHOWN = (Object.keys(J) as Joint[]).filter((k) => !HIDDEN.includes(k))
const PAST = [0.4, 0.26, 0.14]
/** The channel's other clips on the top layer, in the order they land, each at its last place in the row, px (Roma, Telegram 1300, 1305):
 *  the start goes half behind the edge, the water stands in the middle, the fortieth kilometre is the last to come. */
const MORE = [191, 104, 17]
const VOICE = wave(32, 96, 236 / 32)
const at = (n: number) => ({ "--n": n }) as CSSProperties

export function StudioLayers({ w }: { w: HomeWords["studio"] }) {
  const [photo, alive, voice, clip] = w.tags
  return (
    <div data-block="yg667" className="vs-ex">
      <div data-block="sqkxf" className="vs-py vs-p0" style={at(0)}>
        <StaticImage src="/home/studio/photo.webp" alt="" sizes="236px" />
        <span className="vs-tg"><ImageIcon size={17} />{photo}</span>
      </div>
      <div data-block="q8gfm" className="vs-py vs-p1" style={at(1)}>
        <svg viewBox="0 0 236 520">
          <defs><path id="vs-self" d={pose.self} /></defs>
          {PAST.map((o, i) => (
            <g key={o} transform={`translate(${-(i + 1) * 19} ${(i + 1) * 3})`}><use href="#vs-self" className="vs-gh" style={{ "--k": i, fillOpacity: o } as CSSProperties} /></g>
          )).reverse()}
          <use href="#vs-self" className="vs-se" />
          <path className="vs-bn" d={BONES} />
          {SHOWN.map((k) => <circle key={k} className="vs-jt" cx={J[k][0]} cy={J[k][1]} r={k === "head" ? 6.5 : 4.4} />)}
        </svg>
        <span className="vs-tg"><Sparkles size={17} />{alive}</span>
      </div>
      <div data-block="vdk23" className="vs-py vs-p2" style={at(2)}>
        <span className="vs-mc"><Mic size={26} /></span>
        <div data-block="d2drm" className="vs-wv">
          <svg viewBox="0 0 472 106" fill="none" stroke="#eafffd" strokeWidth="4" strokeLinecap="round">
            <g transform="translate(0 5)"><path d={VOICE} /><path transform="translate(236)" d={VOICE} /></g>
          </svg>
        </div>
        <span className="vs-tg"><AudioLines size={17} />{voice}</span>
      </div>
      <div data-block="maiag" className="vs-py vs-p3" style={at(3)}>
        <div data-block="r4fs0">
          <p data-block="z3sbr" className="vs-t">{w.title}</p>
          <p data-block="uld3u" className="vs-s">{w.sub}</p>
          <div data-block="bvixy" className="vs-fm"><StaticImage src="/home/studio/player.webp" alt="" sizes="213px" /><span className="vs-ps" /><span className="vs-ln"><i /><u /></span></div>
          <p data-block="fgdmd" className="vs-x">{w.text}</p>
          <div data-block="gtaef" className="vs-bt"><b>{w.subscribe}</b><span><ThumbsUp size={24} /></span></div>
        </div>
        <span className="vs-tg"><Clapperboard size={17} />{clip}</span>
      </div>
      <div data-block="lkt31" className="vs-cr">
        {MORE.map((x, i) => <span key={x} className={`m${i + 1}`} style={{ "--x": `${x}px` } as CSSProperties}><StaticImage src={`/home/studio/more-${i + 1}.webp`} alt="" sizes="80px" /></span>)}
      </div>
    </div>
  )
}
