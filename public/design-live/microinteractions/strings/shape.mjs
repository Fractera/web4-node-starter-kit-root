// The shape of a string between two ends. k is how far the peg pulls it, and round is how much of the corner has gone: 0 is two straight lines that
// meet at the peg in one point, 1 is one smooth arc from end to end. The page itself uses the same function, taken from this file by build.mjs.
export function bend(x1, y, x2, px, pull, round) {
  if (!pull) return `M${x1} ${y}L${x2} ${y}`
  const k = y + pull / (1 - round / 2), n = (v) => Math.round(v * 100) / 100
  if (!round) return `M${x1} ${y}L${px} ${n(k)}L${x2} ${y}`
  return `M${x1} ${y}L${n(px + (x1 - px) * round)} ${n(k + (y - k) * round)}Q${px} ${n(k)} ${n(px + (x2 - px) * round)} ${n(k + (y - k) * round)}L${x2} ${y}`
}
// Where the string is s ms after it left the peg: [share of the whole pull, how round]. Every half swing has the same share of the one before it.
export function swing(s, half, share, halves) {
  if (s >= half * halves) return [0, 1]
  return [Math.pow(share, s / half) * Math.cos((Math.PI * s) / half), Math.min(1, s / (half / 2))]
}
