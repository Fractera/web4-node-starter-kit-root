// Reads the headline font's own WOFF file: the widths and outlines of its letters, so that a script knows where every word lies.
import { readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'

export function openFont(file) {
  const b = readFileSync(file), T = {}
  for (let i = 0; i < b.readUInt16BE(12); i++) {
    const o = 44 + i * 20, off = b.readUInt32BE(o + 4), packed = b.readUInt32BE(o + 8), full = b.readUInt32BE(o + 12), raw = b.subarray(off, off + packed)
    T[b.toString('latin1', o, o + 4)] = packed < full ? inflateSync(raw) : raw
  }
  const { cmap, loca, glyf, hmtx } = T
  const upm = T.head.readUInt16BE(18), long = T.head.readInt16BE(50), nH = T.hhea.readUInt16BE(34)
  let sub = 0
  for (let i = 0; i < cmap.readUInt16BE(2); i++) { const o = cmap.readUInt32BE(8 + i * 8); if (cmap.readUInt16BE(o) === 4) sub = o }
  const seg = cmap.readUInt16BE(sub + 6) / 2

  const gid = (c) => {
    for (let i = 0; i < seg; i++) {
      if (c > cmap.readUInt16BE(sub + 14 + i * 2)) continue
      const sa = sub + 16 + seg * 2 + i * 2, start = cmap.readUInt16BE(sa)
      if (c < start) return 0
      const delta = cmap.readUInt16BE(sa + seg * 2), ra = sa + seg * 4, ro = cmap.readUInt16BE(ra)
      if (!ro) return (c + delta) & 65535
      const g = cmap.readUInt16BE(ra + ro + (c - start) * 2)
      return g ? (g + delta) & 65535 : 0
    }
    return 0
  }
  const at = (g) => (long ? loca.readUInt32BE(g * 4) : loca.readUInt16BE(g * 2) * 2)
  const advance = (g) => hmtx.readUInt16BE(Math.min(g, nH - 1) * 4)

  const contours = (g) => {
    const s = at(g)
    if (s === at(g + 1)) return []
    const n = glyf.readInt16BE(s)
    let o = s + 10
    if (n < 0) {
      const out = []
      let flag
      do {
        flag = glyf.readUInt16BE(o)
        const part = glyf.readUInt16BE(o + 2)
        o += 4
        let dx, dy
        if (flag & 1) { dx = glyf.readInt16BE(o); dy = glyf.readInt16BE(o + 2); o += 4 } else { dx = glyf.readInt8(o); dy = glyf.readInt8(o + 1); o += 2 }
        if (flag & 0xc8) throw new Error('a scaled part of a letter is not read here')
        out.push(...contours(part).map((c) => c.map((q) => ({ ...q, x: q.x + dx, y: q.y + dy }))))
      } while (flag & 32)
      return out
    }
    const ends = []
    for (let i = 0; i < n; i++, o += 2) ends.push(glyf.readUInt16BE(o))
    o += 2 + glyf.readUInt16BE(o)
    const N = ends[n - 1] + 1, F = []
    while (F.length < N) { const f = glyf[o++]; F.push(f); if (f & 8) for (let k = glyf[o++]; k--;) F.push(f) }
    const line = (short, same) => {
      let v = 0
      return F.map((f) => {
        if (f & short) { const d = glyf[o++]; v += f & same ? d : -d } else if (!(f & same)) { v += glyf.readInt16BE(o); o += 2 }
        return v
      })
    }
    const X = line(2, 16), Y = line(4, 32)
    let a = 0
    return ends.map((e) => { const c = []; for (let i = a; i <= e; i++) c.push({ x: X[i], y: Y[i], on: F[i] & 1 }); a = e + 1; return c })
  }

  /** One line of text: its outline and the box of its ink. x, y — where its baseline begins. No kerning. */
  const text = (str, x, y, size) => {
    const k = size / upm
    let pen = x, d = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9
    const P = (q) => {
      const px = pen + q.x * k, py = y - q.y * k
      x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py)
      return `${px.toFixed(1)} ${py.toFixed(1)}`
    }
    const half = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, on: 1 })
    for (const ch of str) {
      const g = gid(ch.codePointAt(0))
      if (!g) throw new Error(`no letter «${ch}» in the font`)
      for (const c of contours(g)) {
        const f = c.findIndex((q) => q.on)
        const L = f < 0 ? [half(c[0], c[c.length - 1]), ...c] : [...c.slice(f), ...c.slice(0, f)]
        d += 'M' + P(L[0])
        for (let i = 1; i <= L.length; i++) {
          const q = L[i % L.length]
          if (q.on) { d += 'L' + P(q); continue }
          const next = L[(i + 1) % L.length], end = next.on ? next : half(q, next)
          d += 'Q' + P(q) + ' ' + P(end)
          if (next.on) i++
        }
        d += 'z'
      }
      pen += advance(g) * k
    }
    return { d, x: x0, y: y0, w: x1 - x0, h: y1 - y0, advance: pen - x }
  }
  return { text }
}
