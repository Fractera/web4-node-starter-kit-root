// node --experimental-strip-types --no-warnings "app/[lang]/_components/follow-banner/follow-rule.test.mjs"
import assert from "node:assert/strict"
import { isPublicPath, mayShow, readMemory } from "./follow-rule.ts"

const DAY = 24 * 60 * 60 * 1000, now = new Date(2027, 0, 20, 12).getTime()
const at = (closed, ago, gone = false) => mayShow({ closed, at: now - ago, gone }, now)
assert.equal(mayShow(readMemory(null), now), true, "first visit")
assert.equal(mayShow(readMemory("{broken"), now), true, "unreadable memory")
for (const n of [1, 2]) assert.equal(at(n, 1000), true, `reload ${n}`)
assert.equal(at(3, 1000), false, "closed the third time: not on the same day")
assert.equal(at(3, 11 * 3600e3), false, "the same day still")
assert.equal(at(3, 13 * 3600e3), true, "the next day")
for (const n of [4, 5, 6]) { assert.equal(at(n, 7 * DAY - 1), false, `closed ${n} times, not a week yet`); assert.equal(at(n, 7 * DAY), true, `closed ${n} times, a week later`) }
for (const n of [7, 8]) { assert.equal(at(n, 30 * DAY - 1), false, `closed ${n} times, not a month yet`); assert.equal(at(n, 30 * DAY), true, `closed ${n} times, a month later`) }
assert.equal(at(9, DAY * 900), false, "closed the ninth time")
assert.equal(at(0, 0, true), false, "went to the channel")
assert.equal(isPublicPath("/ru"), true)
assert.equal(isPublicPath("/ru/launch"), true)
assert.equal(isPublicPath("/ru/admin/users"), false)
console.log("follow-rule ok")
