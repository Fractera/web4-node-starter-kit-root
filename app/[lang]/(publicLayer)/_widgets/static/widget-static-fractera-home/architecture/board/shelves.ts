// @local — where the gold names stand around the board, inside its half of the screen (720 × 900). Roma, message 93: they come one after another, the
// third takes the first away, so there are never more than three; and a word never touches its line. `ORDER` in `film.ts` is the order they come in,
// `shelves.check.mjs` holds the rest: no line crosses a name that stands at the same moment, nothing leaves the half.
export type Shelf = {
  at: string
  /** The end of the line. The shelf goes from it to the right or to the left; its length is the word's own. */
  x: number
  y: number
  side: "r" | "l"
  /** The name stands on the shelf or hangs under it: under, when the line comes from above. */
  hang?: true
  /** One of the three names of the still picture. */
  main?: true
}

export const SHELVES: Shelf[] = [
  { at: "signin", x: 150, y: 108, side: "r", main: true },
  { at: "telegram", x: 474, y: 246, side: "r", main: true },
  { at: "core", x: 330, y: 177, side: "r", main: true },
  { at: "data", x: 28, y: 716, side: "r", hang: true },
  { at: "storage", x: 296, y: 786, side: "r", hang: true },
  { at: "graph", x: 58, y: 116, side: "r" },
  { at: "vectors", x: 166, y: 182, side: "r" },
  { at: "embeddings", x: 262, y: 246, side: "r" },
  { at: "config", x: 334, y: 300, side: "r" },
  { at: "market", x: 606, y: 212, side: "l" },
  { at: "memory", x: 704, y: 148, side: "l" },
  { at: "video", x: 262, y: 780, side: "r", hang: true },
  { at: "photo", x: 414, y: 728, side: "r", hang: true },
  { at: "music", x: 540, y: 690, side: "r", hang: true },
  { at: "trading", x: 572, y: 612, side: "r", hang: true },
  { at: "sales", x: 700, y: 322, side: "l" },
]
