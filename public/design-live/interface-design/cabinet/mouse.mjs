// The walk of a mouse, for measure.mjs. A script's click finds a button wherever it has gone. A person's hand does not: here a mouse walks from the
// corner of the window in 14 small steps, stops for half a second and presses the place where the button stood when it set off. The scene is looked at after every step: a scene
// that jumps away from under the mouse comes back when the mouse is no longer over it, so at rest it may stand in its place.
const NEXT = [['#yes', 'data-said', 'yes'], ['#undo', 'data-said', 'no'], ['#yes', 'data-said', 'yes'], ['#undo', 'data-said', 'no'], ['#yes', 'data-said', 'yes']]
export const MOST = 24
// A copy that is broken the way a page before this one was: the state «the mouse is here» is a class, and another rule moves things of that class.
export const SPOIL = `<style>.hop{left:300px!important}</style><script>document.addEventListener('pointermove',(e)=>{const s=document.querySelector('#scene');s.classList.toggle('hop',s.contains(e.target))})</script></body>`

const ready = () => document.fonts.ready.then(() => 0)
const place = (q) => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.left, y: r.top, cx: r.left + r.width / 2, cy: r.top + r.height / 2 } }

export async function walk(b, address, [width, height]) {
  const ctx = await b.newContext({ viewport: { width, height } }), tab = await ctx.newPage(), bad = [], m = tab.mouse
  await tab.goto(address); await tab.evaluate(ready)
  const box = (s) => tab.evaluate(place, s), home = await box('#scene')
  let x = 3, y = 3, most = 0
  const still = async (when) => { const now = await box('#scene'), d = Math.hypot(now.x - home.x, now.y - home.y); most = Math.max(most, d); if (d > MOST) bad.push(`${when}: the scene moved by ${Math.round(d)} px`) }
  await m.move(x, y)
  for (const [s, attr, want] of NEXT) {
    const to = await box(s), X = x, Y = y
    for (let i = 1; i <= 14; i++) { x = X + ((to.cx - X) * i) / 14; y = Y + ((to.cy - Y) * i) / 14; await m.move(x, y); await tab.waitForTimeout(16); await still(`step ${i} of 14 to ${s}`) }
    await tab.waitForTimeout(500); await still(`at rest on ${s}`)
    if (!(await tab.evaluate(([q, X, Y]) => document.querySelector(q).contains(document.elementFromPoint(X, Y)), [s, x, y]))) bad.push(`${s} is not under the mouse any more`)
    await m.down(); await m.up(); await tab.waitForTimeout(850); await still(`after ${s}`)
    if (s === '#yes' && (await tab.evaluate(() => getComputedStyle(document.querySelector('#yes')).visibility)) !== 'hidden') bad.push('Yes can still be pressed after the drawer went home')
    const got = await tab.getAttribute('#scene', attr)
    if (got !== want) bad.push(`${s} was pressed by a mouse: ${attr} is ${got}, not ${want}`)
  }
  await ctx.close()
  return { bad, most: +most.toFixed(1) }
}

// The mouse over every thing to press, down the whole page: neither the thing nor the page may give way under it.
export async function over(b, address) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), tab = await ctx.newPage(), bad = []
  await tab.goto(address); await tab.evaluate(ready)
  const all = await tab.$$('main a,main button:not([hidden]),main summary')
  for (const e of all) {
    if (!(await e.isVisible())) continue
    await e.scrollIntoViewIfNeeded({ timeout: 3000 })
    const at = () => e.evaluate((q) => { const r = q.getBoundingClientRect(), s = document.querySelector('#scene').getBoundingClientRect(); return [r.left, r.top, s.left, s.top + scrollY, document.body.scrollHeight] })
    const was = await at(), c = await e.boundingBox(), y = c.y + c.height / 2
    await tab.mouse.move(c.x + c.width / 2 - 9, y); await tab.mouse.move(c.x + c.width / 2, y); await tab.waitForTimeout(280)
    if ((await at()).some((v, i) => Math.abs(v - was[i]) > MOST)) bad.push(`something gives way under the mouse on «${(await e.textContent()).trim().slice(0, 30)}»`)
  }
  await ctx.close()
  return { bad, things: all.length }
}
