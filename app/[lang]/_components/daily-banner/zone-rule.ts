// WHEN THE STRIP «A NEW TEMPLATE EVERY DAY» STANDS ON THE SCREEN (Roma to the core, Telegram 2885, 2899, 2026-12-28): between the end of «Sales» and the marketplace, whichever way the page is turned. Closed with
// its cross, it is silent until the visitor comes into that part again from below. Pure, so it is tested without a browser (zone-rule.test.mjs).
export type Place = "above" | "in" | "below"
export type Zone = { place: Place; closed: boolean }
export const START: Zone = { place: "above", closed: false }

/** A section counts as reached when its edge has come this far up the window. */
const LINE = 0.8
/** `end` — the lower edge of the section before, `next` — the upper edge of the section after, both from the top of the window. */
export const placeOf = (end: number, next: number, height: number): Place => (next <= height * LINE ? "below" : end <= height * LINE ? "in" : "above")

export const turn = (z: Zone, place: Place): Zone => (z.place === place ? z : { place, closed: z.closed && z.place !== "below" })
export const stands = (z: Zone) => z.place === "in" && !z.closed
