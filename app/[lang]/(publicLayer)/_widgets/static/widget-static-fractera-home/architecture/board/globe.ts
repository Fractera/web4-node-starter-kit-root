// @local — the Earth of dots: land as bands of longitude for every five degrees of latitude, drawn from memory of the map, not from a picture.
// The same points serve the still (`globe-still.tsx`, on the server) and the moving canvas of the film.
const LAND: Record<number, [number, number][]> = {
  80: [[-92, -68], [-58, -22], [94, 106]], 75: [[-122, -80], [-58, -18], [55, 62], [92, 114], [138, 150]],
  70: [[-162, -140], [-134, -66], [-54, -22], [18, 30], [66, 180]], 65: [[-167, -88], [-84, -62], [-52, -38], [-24, -14], [10, 180]],
  60: [[-165, -96], [-78, -64], [-48, -43], [5, 16], [22, 164]], 55: [[-132, -84], [-79, -60], [-8, -1], [8, 160]],
  50: [[-128, -56], [-5, 1], [2, 140], [142, 144]], 45: [[-124, -62], [-1, 135], [140, 146]],
  40: [[-124, -74], [-9, 0], [8, 9], [14, 18], [20, 125], [139, 142]], 35: [[-121, -77], [-6, 11], [23, 26], [32, 120], [126, 129], [132, 141]],
  30: [[-115, -82], [-10, 48], [49, 122], [130, 132]], 25: [[-112, -98], [-81, -79], [-15, 50], [52, 57], [62, 119], [120, 122]],
  20: [[-105, -88], [-79, -74], [-72, -68], [-17, 38], [40, 58], [72, 88], [92, 109], [120, 122]], 15: [[-98, -84], [-17, 40], [43, 52], [74, 80], [95, 109], [120, 123]],
  10: [[-85, -83], [-76, -62], [-15, 50], [76, 80], [98, 100], [104, 108], [122, 126]], 5: [[-77, -52], [-9, 48], [80, 82], [100, 104], [114, 119], [125, 127]],
  0: [[-80, -50], [9, 43], [98, 105], [109, 118], [119, 122], [128, 133]], [-5]: [[-81, -35], [12, 40], [103, 107], [112, 116], [119, 122], [132, 147]],
  [-10]: [[-78, -36], [13, 40], [106, 117], [120, 125], [142, 150]], [-15]: [[-76, -39], [12, 40], [46, 50], [125, 137], [142, 146]],
  [-20]: [[-70, -40], [13, 36], [44, 49], [118, 149]], [-25]: [[-70, -46], [14, 34], [44, 47], [113, 153]], [-30]: [[-71, -50], [17, 31], [115, 153]],
  [-35]: [[-73, -55], [18, 26], [116, 120], [135, 151], [173, 176]], [-40]: [[-73, -62], [144, 148], [173, 178]], [-45]: [[-74, -66], [167, 172]], [-50]: [[-75, -67]], [-55]: [[-71, -66]],
}

export type Dot = { lat: number; lon: number; warm: boolean }
const isLand = (lat: number, lon: number) => (LAND[Math.round(lat / 5) * 5] ?? []).some(([a, b]) => lon >= a - 1 && lon <= b + 1)

/** Dots at an even distance over the sphere, land only; every seventh one is a warm light of a city. */
export function dots(step = 3): Dot[] {
  const out: Dot[] = []
  let n = 0
  for (let lat = -56; lat <= 82; lat += step) {
    const around = Math.max(1, Math.round((360 * Math.cos((lat * Math.PI) / 180)) / step))
    for (let i = 0; i < around; i++) {
      const lon = -180 + ((i + (Math.round(lat / step) % 2 ? 0.5 : 0)) * 360) / around
      if (isLand(lat, lon)) out.push({ lat, lon, warm: (n++ * 7919) % 23 < 3 })
    }
  }
  return out
}

/** Nodes that hold hands on the globe. */
export const PLACES: [number, number][] = [[40.4, -3.7], [51.5, -0.1], [52.5, 13.4], [41, 29], [25.2, 55.3], [28.6, 77.2], [1.3, 103.8], [35.7, 139.7], [-33.9, 151.2], [-33.9, 18.4], [6.5, 3.4], [-23.5, -46.6], [40.7, -74], [37.8, -122.4], [19.4, -99.1], [59.9, 10.7]]
export const ARCS: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [9, 10], [10, 0], [0, 12], [12, 11], [12, 13], [12, 14], [2, 15], [3, 9], [11, 10], [1, 12]]

const rad = (d: number) => (d * Math.PI) / 180
/** A point of the sphere as the viewer sees it: x and y in radii, z toward the viewer. `tilt` leans the north toward us. */
export function onSphere(lat: number, lon: number, turn: number, tilt = 18, lift = 1): [number, number, number] {
  const a = rad(lat)
  const o = rad(lon - turn)
  const x = Math.cos(a) * Math.sin(o)
  const y = Math.sin(a)
  const z = Math.cos(a) * Math.cos(o)
  const [c, s] = [Math.cos(rad(tilt)), Math.sin(rad(tilt))]
  return [x * lift, -(y * c - z * s) * lift, (y * s + z * c) * lift]
}
/** The line between two places, lifted over the ground in the middle. */
export function arc(from: number, to: number, turn: number, n = 22): [number, number, number][] {
  const v = ([lat, lon]: [number, number]) => [Math.cos(rad(lat)) * Math.cos(rad(lon)), Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat))]
  const [p, q] = [v(PLACES[from]), v(PLACES[to])]
  const w = Math.acos(Math.min(1, Math.max(-1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))) || 1e-6
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n
    const [a, b] = [Math.sin((1 - t) * w) / Math.sin(w), Math.sin(t * w) / Math.sin(w)]
    const [x, y, z] = [0, 1, 2].map((k) => p[k] * a + q[k] * b)
    return onSphere((Math.asin(Math.max(-1, Math.min(1, z))) * 180) / Math.PI, (Math.atan2(y, x) * 180) / Math.PI, turn, 18, 1 + Math.sin(Math.PI * t) * 0.06 * (0.6 + w))
  })
}
