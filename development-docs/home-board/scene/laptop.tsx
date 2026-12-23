// @local — the laptop the board goes into: the lower case, the top with the keys, the lid on its hinge and the screen. It stands in the coordinates of the
// board itself, so the board sinks into it without a jump. Our own laptop, no foreign mark (LAW — names and logos).
import { H, W, thick } from "./geometry"
import { ChipWindow } from "./windows"
import b from "./laptop.module.css"

/** `lid` stands well over `deck`: two planes at one height fight for the pixel, and the keys come through the closed lid. */
export const LAP = { mx: 52, my: 44, base: -16, deck: 34, lid: 46, open: 106 }
const u = (n: number) => `calc(${Math.round(n * 100) / 100} * var(--u))`

export type DesktopWords = { agent: string; me: string; reply: string; card: string; cardText: string; hello: string[] }

const DOCK = ["data", "storage", "graph", "memory", "video", "photo", "music", "trading", "sales"]

/** The screen: our own desktop, the names of the board as icons, then the greeting. */
function Desktop({ w }: { w: DesktopWords }) {
  return (
    <div data-block="xiykc" className={b.display}>
      <span aria-hidden className={b.boot} />
      <div data-block="uldeb" className={b.desk}>
        <p data-block="t7m83" className={b.bar}><b>Fractera</b><span>07:00</span></p>
        <div data-block="wrktf" className={b.window}>
          <p data-block="xly3t" className={b.windowHead}>{w.agent}</p>
          <p data-block="vkppd" className={b.mine}>{w.me}</p>
          <p data-block="ozoil" className={b.theirs}>{w.reply}</p>
        </div>
        <div data-block="ltq16" className={b.card}><b>{w.card}</b><span>{w.cardText}</span><i /><i /><i /></div>
        <div data-block="vnvt5" className={b.dock}>{DOCK.map((id) => <span key={id}><ChipWindow id={id} /></span>)}</div>
      </div>
      <p data-block="iqi1q" className={b.hello}>{w.hello.map((l) => <span key={l}>{l}</span>)}</p>
      <span aria-hidden className={b.gloss} />
    </div>
  )
}

export function Laptop({ words, stage }: { words: DesktopWords; stage: "film" | "open" }) {
  const box = { left: u(-LAP.mx), top: u(-LAP.my), width: u(W + 2 * LAP.mx), height: u(H + 2 * LAP.my) }
  return (
    <div data-block="t8y0m" className={`${b.laptop} ${stage === "film" ? b.film : b.open}`} style={{ ["--lw" as string]: u(W + 2 * LAP.mx), ["--lh" as string]: u(H + 2 * LAP.my) }}>
      <div data-block="u9en1" data-lap="base" className={b.base} style={{ ...box, ["--z" as string]: u(LAP.base), boxShadow: thick(14, [196, 202, 213], [96, 104, 122], 7) }}><span aria-hidden className={b.tray} /></div>
      <div data-block="av7fn" data-lap="deck" className={b.deck} style={{ ...box, ["--z" as string]: u(LAP.deck), boxShadow: thick(LAP.deck - LAP.base, [246, 248, 252], [150, 157, 171], 20) }}>
        <span aria-hidden className={b.face} /><span aria-hidden className={b.underlight} /><span aria-hidden className={b.screenlight} />
      </div>
      <div data-block="de91b" data-lap="lid" className={b.lid} style={{ ...box, ["--z" as string]: u(LAP.lid), ["--open" as string]: `${LAP.open}deg` }}>
        <div data-block="s936h" className={b.hinge}>
          <div data-block="t1sa8" className={b.back} style={{ boxShadow: `inset 0 0 0 ${u(1.6)} rgb(255 255 255 / 0.8), ${thick(13, [250, 251, 253], [160, 167, 180], 7)}` }}><b>Fractera</b></div>
          {[2.6, 5.2, 7.8, 10.4, 12.6].map((z) => <span key={z} aria-hidden className={b.rim} style={{ transform: `translateZ(${u(z)})` }} />)}
          {["near", "far", "west", "east"].map((e) => <span key={e} aria-hidden className={`${b.edge} ${b[e]}`} />)}
          <div data-block="ddgv8" className={b.front}><Desktop w={words} /></div>
        </div>
      </div>
    </div>
  )
}
