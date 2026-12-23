// @local — the twenty invented clients of the film in its order: the face (row and column on Roma's sheet, Telegram 1513), the state, six months of purchases (they add up to the
// sum), the difference from the half-year before; the three red ones carry the way they are brought back. Names and presents are words: `home.clientsFilm`.
export type Tone = "good" | "even" | "bad" | "sent"
export type Way = "call" | "chat" | "mail"
export type Person = { f: string; t: Tone; bars: number[]; delta: number; way?: Way }
export const PEOPLE: Person[] = [
  { f: "53", t: "good", bars: [16.3, 27.2, 17.4, 39.1, 48.2, 58.6], delta: 24 },
  { f: "35", t: "even", bars: [25, 25, 25, 25, 25, 25], delta: 0 },
  { f: "33", t: "good", bars: [21.4, 26.8, 24.1, 33.7, 41.5, 49.9], delta: 31 },
  { f: "12", t: "good", bars: [12.6, 15.2, 21.9, 19.4, 30.3, 38.1], delta: 19 },
  { f: "22", t: "sent", bars: [31.2, 27.6, 20.4, 16.9, 11.8, 8.3], delta: -26 },
  { f: "51", t: "good", bars: [18.8, 24.5, 31.6, 28.2, 44.7, 61.3], delta: 42 },
  { f: "15", t: "bad", bars: [23.7, 19.5, 15.8, 12, 8.6, 4.9], delta: -38, way: "call" },
  { f: "41", t: "good", bars: [14.1, 19.7, 23.6, 31.4, 29.8, 43.2], delta: 27 },
  { f: "14", t: "even", bars: [34, 34, 34, 34, 34, 34], delta: 0 },
  { f: "23", t: "good", bars: [28.3, 33.9, 30.2, 42.6, 51.1, 66.4], delta: 48 },
  { f: "44", t: "good", bars: [9.4, 12.8, 17.3, 15.1, 22.6, 27.9], delta: 16 },
  { f: "42", t: "even", bars: [41.5, 41.5, 41.5, 41.5, 41.5, 41.5], delta: 0 },
  { f: "45", t: "bad", bars: [36.4, 31.2, 22.5, 17.8, 11.3, 6.2], delta: -52, way: "chat" },
  { f: "25", t: "good", bars: [20.7, 18.9, 29.4, 36.2, 40.8, 52.5], delta: 33 },
  { f: "24", t: "good", bars: [15.9, 22.3, 27.7, 25.6, 37.2, 46.8], delta: 29 },
  { f: "43", t: "even", bars: [29, 29, 29, 29, 29, 29], delta: 0 },
  { f: "11", t: "good", bars: [17.2, 21.1, 19.8, 28.9, 35.4, 41.7], delta: 22 },
  { f: "54", t: "good", bars: [13.5, 20.6, 26.4, 32.8, 31.7, 47.3], delta: 36 },
  { f: "34", t: "bad", bars: [42.8, 34.1, 26.7, 19.3, 10.4, 7.6], delta: -61, way: "mail" },
  { f: "55", t: "good", bars: [22.9, 26.3, 34.8, 33.1, 45.6, 57.2], delta: 39 },
]
