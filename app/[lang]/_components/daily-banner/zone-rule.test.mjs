// node --experimental-strip-types --no-warnings "app/[lang]/_components/daily-banner/zone-rule.test.mjs"
import assert from "node:assert/strict"
import { placeOf, stands, START, turn } from "./zone-rule.ts"

const go = (z, ...places) => places.reduce(turn, z), close = (z) => ({ ...z, closed: true })
assert.equal(placeOf(900, 4000, 1000), "above"); assert.equal(placeOf(800, 4000, 1000), "in"); assert.equal(placeOf(-3000, 801, 1000), "in"); assert.equal(placeOf(-3000, 800, 1000), "below")
assert.equal(stands(START), false, "before the section ends")
assert.equal(stands(go(START, "in")), true, "down: the section has ended")
assert.equal(stands(go(START, "in", "below")), false, "down: the marketplace is here")
assert.equal(stands(go(START, "in", "below", "in")), true, "up: it comes back at the marketplace")
assert.equal(stands(go(START, "in", "below", "in", "above")), false, "up: it leaves at the section")
const shut = close(go(START, "in"))
assert.equal(stands(go(shut, "in")), false, "closed: silent where it was closed")
assert.equal(stands(go(shut, "above", "in")), false, "closed: silent when it comes from above again")
assert.equal(stands(go(shut, "below", "in")), true, "closed: back on the way from below")
assert.equal(stands(go(close(go(shut, "below", "in")), "below", "in")), true, "closed twice: back from below once more")
console.log("zone-rule ok")
