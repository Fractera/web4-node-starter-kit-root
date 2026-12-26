// @local — the drawing of the scene «the core, the Pult, fifteen phones» on the first screen of «Launch» (Roma to the core, Telegram 2552): the film of the home drawn anew from transparent
// pieces, so nothing but the things themselves lies on the page. Back to front: what is mirrored in the floor, three rows of phones (the four that jump apart), the computer, the tablet
// with a live list. Made by the core's data/main-agent/launch-scene/; the numbers — geo.ts.
import type { TeamSceneWords } from "./words"
import { GEO, ORDER, STAGE } from "./geo"

export const FOLDER = "/home/team/scene/"
export const PICTURES = ({ lang }: TeamSceneWords) => [...ORDER.map((n) => `${FOLDER}${lang}/${n}.webp`), `${FOLDER}${lang}/icons.webp`]
/** the list on the tablet, in its own units: the glass is 220 wide */
export const LIST = { w: 220, h: 303.8, head: 41.25, row: 51.5625, rows: 15 }
/** the order of the phones' names: the seven in front, five, three */
const NUM = [1, 8, 0, 11, 5, 7, 9, 2, 3, 10, 13, 12, 14, 4, 6]
/** the callouts: the dot, the turn, the end of the shelf */
export const CALLS: { key: string; n?: number; turn: [number, number]; end: number }[] = [
  { key: "core", turn: [794, 770], end: 930 }, { key: "pult", turn: [146, 548], end: 40 },
  { key: "p2", n: 2, turn: [312, 222], end: 27 }, { key: "p5", n: 5, turn: [702, 172], end: 412 }, { key: "p9", n: 9, turn: [346, 146], end: 56 }, { key: "p14", n: 14, turn: [640, 76], end: 940 },
]
export const dotOf = (key: string): [number, number] => key === "core" ? GEO.macDot : key === "pult" ? GEO.tabDot : GEO.jump[key.slice(1)]!.dot

/** the matrix that lays a w × h sheet on four corners (clockwise from the top left) */
function onto(w: number, h: number, c: readonly (readonly [number, number])[]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = c as [[number, number], [number, number], [number, number], [number, number]]
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, k = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / k, q = (dx1 * sy - sx * dy1) / k
  const m = [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + q * x3) / h, (y3 - y0 + q * y3) / h, 0, q / h, 0, 0, 1, 0, x0, y0, 0, 1]
  return `matrix3d(${m.map((v) => +v.toFixed(8)).join(",")})`
}

export function drawing(L: TeamSceneWords) {
  const { lang } = L
  const piece = (n: string) => { const [x, y, w, h] = GEO.rect[n]!; return `<img class="l-p" data-p="${n}" src="${FOLDER}${lang}/${n}.webp" alt="" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">` }
  const row = (k: number) => `<div class="l-row"><i style="background-image:url(${FOLDER}${lang}/icons.webp);background-position:0 ${-36 * k}px"></i><p>${L.hq} ${k + 1}<small>${L.names[NUM[k]!]}</small></p><b><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></b></div>`
  const call = ({ key, n, turn, end }: (typeof CALLS)[number]) => { const [x, y] = dotOf(key), left = end < turn[0]
    return `<g data-c="${key}"><path class="l-up" pathLength="1" d="M${x} ${y}L${turn[0]} ${turn[1]}"/><path class="l-shelf" pathLength="1" d="M${turn[0]} ${turn[1]}H${end}"/><circle cx="${x}" cy="${y}" r="6.5"/><text x="${left ? end + 1 : end - 1}" y="${turn[1] - 13}" text-anchor="${left ? "start" : "end"}">${n ? `${L.hq} ${n}` : key === "core" ? L.core : L.pult}</text></g>` }
  return `<div class="l-scene">${ORDER.map(piece).join("")}
<div class="l-glass" style="width:${LIST.w}px;height:${LIST.h}px;transform:${onto(LIST.w, LIST.h, GEO.screen)}"><div class="l-list">${L.names.map((_, k) => row(k)).join("")}</div><div class="l-head">${L.pult}<span>● ${L.online}</span></div></div>
<svg class="l-calls" viewBox="0 0 ${STAGE.w} ${STAGE.h}">${CALLS.map(call).join("")}</svg></div>`
}
