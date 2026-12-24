// @local — the film of the marketplace screen (Roma to the core, Telegram 1609, 1612, 2026-12-23): the Personal HQ on a phone, a person asks for a fishing shop, ten templates drop down, and every template
// that is pressed sends its screens flying to the left of the phone; from there they fly one by one into its glass and make one long page, come out together and leave (1615). No library: `seek` draws any second. A stage of 750 × 880 pixels, scaled as one by the player (film-stage/). The screens of the shops
// are pictures drawn by the core's data/main-agent/market-section/shops.mjs with Roma's photographs; `words.shots` is the folder of their language.
import type { Film } from "../../app/[lang]/(publicLayer)/_widgets/static/widget-static-fractera-home/film-stage/films"
import type { MarketFilmWords } from "../../app/[lang]/(publicLayer)/_widgets/static/widget-static-fractera-home/words"
import "./film.css"

type El = HTMLElement
const DIR = "/home/market"
export const PICTURES = [`${DIR}/mark.webp`]
/** How many screens each shop has, and what its template costs. The first and the seventh are Fractera's own. */
const SCREENS = [5, 4, 4, 4, 5, 4, 5, 4, 4, 4] as const
const PRICE = [10, 4, 6, 5, 7, 3, 9, 6, 2, 8] as const
const OWN = [0, 6]
/** Seconds: the typing, the button, the list; then one shop after another. */
const K = { type: 0.9, find: 3.1, open: 3.5, shops: 4.5 }
/** One shop: its screens come to the side of the phone, 0.7 s after each other; fly into the glass one by one, the page scrolling up for the next; come out together; leave. The first is told slowly, the rest quicker. */
const shop = (n: number, a: number, v: number) => {
  const born = (j: number) => a + 0.3 + j * 0.7 * v
  const into = (j: number) => born(n - 1) + 1 * v + 0.45 + j * 1.4 * v
  const landed = (j: number) => into(j) + 0.7 * v
  const back = landed(n - 1) + 0.75 * v
  return { a, v, born, into, landed, scroll: (j: number) => landed(j) + 0.3 * v, back, end: back + 1.5 * v }
}
const PLAN = SCREENS.reduce<ReturnType<typeof shop>[]>((all, n, i) => [...all, shop(n, all.at(-1)?.end ?? K.shops, i ? 0.72 : 1)], [])
const END = PLAN.at(-1)!.end
const T = END + 2.4
/** Where a screen comes to rest: its corner, its turn, its layer. */
const REST: [x: number, y: number, turn: number, z: number][] = [[-8, 26, -7, 1], [168, 6, 5, 2], [-4, 428, 6, 3], [162, 420, -5, 4], [76, 224, -2, 5]]
/** The glass under the status bar, in pixels of the stage: its middle, and how much bigger than a resting card a screen is there. */
const GLASS = { x: 545.6, y: 456.4, scale: 1.676, step: 586.6 }

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const part = (t: number, a: number, d: number) => clamp((t - a) / d)
const soft = (x: number) => x * x * (3 - 2 * x)
const out = (x: number) => 1 - (1 - x) ** 3
const land = (x: number) => 1 + 1.9 * (x - 1) ** 3 + 0.9 * (x - 1) ** 2
/** A steady «random» number of a screen: the way it comes and goes is its own, the same every time. */
const dice = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }

const icon = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
const ICON = {
  menu: icon('<path d="M4 6h16M4 12h16M4 18h16"/>'), again: icon('<path d="M20 11a8 8 0 1 0-2.300 6.300M20 4v5h-5"/>'), look: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'), more: icon('<path d="m9 6 6 6-6 6"/>'),
  plan: icon('<path d="M8 3v3M16 3v3M4 9h16M20 11V6H4v14h7"/><circle cx="17" cy="17" r="4"/><path d="M17 15v2h1.500"/>'), deeds: icon('<path d="m3 6 2 2 3-3M3 13l2 2 3-3M12 6h9M12 13h9M12 20h9M4 20h2"/>'), map: icon('<path d="m9 4-6 3v13l6-3 6 3 6-3V4l-6 3zM9 4v13M15 7v13"/>'),
  site: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>'), grid: icon('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),
}

function drawing(L: MarketFilmWords): string {
  const shot = (i: number, j: number) => `${DIR}/${L.shots}/${i}-${j}.webp`
  const tiles = L.tiles.map(([name, line], i) => `<div><i class="t${i}">${[ICON.plan, ICON.deeds, ICON.map][i]}</i><b>${name}</b><small>${line}</small></div>`).join("")
  const list = L.shops.map(([name, line], i) => `<div class="mk-row"><img alt="" src="${shot(i, 0)}"><span><b>${name}</b><small>${OWN.includes(i) ? `<em><img alt="" src="${DIR}/mark.webp">${L.own}</em>` : line}</small></span><u>${L.money.replace("{n}", `${PRICE[i]}`)}</u></div>`).join("")
  const cards = SCREENS.map((n, i) => Array.from({ length: n }, (_, j) => `<img class="mk-card" alt="" src="${shot(i, j)}">`).join("")).join("")
  return `<div class="mk-scene"><div class="mk-cards">${cards}</div><div class="mk-tilt"><div class="mk-phone"><div class="mk-glass">
<div class="mk-os"><span>09:41</span><span>5G</span></div><span class="mk-isle"></span>
<div class="mk-head"><i>${ICON.menu}</i><span><b>${L.hq}</b><small>${L.hqSub}</small></span><i class="r">${ICON.again}</i></div>
<div class="mk-field">${ICON.look}<p><span class="mk-hint">${L.hint}</span><span class="mk-typed"></span><i class="mk-caret"></i></p><u class="mk-find">${L.find}</u></div>
<div class="mk-page"><h6>${L.today}</h6><div class="mk-tiles">${tiles}</div><div class="mk-talk">${L.talk.map((p) => `<p>${p}</p>`).join("")}</div>
<div class="mk-link"><i class="g">${ICON.site}</i><span><b>${L.site[0]}</b><small>${L.site[1]}</small></span>${ICON.more}</div><div class="mk-link"><i>${ICON.grid}</i><span><b>${L.projects[0]}</b><small>${L.projects[1]}</small></span>${ICON.more}</div></div>
<div class="mk-site">${REST.map(() => `<img alt="">`).join("")}</div>
<div class="mk-list"><h6>${L.found}</h6>${list}</div><i class="mk-finger"></i><span class="mk-glare"></span></div></div></div></div>`
}

export function mount(box: El, L: MarketFilmWords): Film {
  box.innerHTML = drawing(L)
  const $ = (s: string) => box.querySelector(s) as El
  const $$ = (s: string) => [...box.querySelectorAll<El>(s)]
  const [typed, hint, caret, find, page, list, finger, phone] = [$(".mk-typed"), $(".mk-hint"), $(".mk-caret"), $(".mk-find"), $(".mk-page"), $(".mk-list"), $(".mk-finger"), $(".mk-tilt")]
  const rows = $$(".mk-row")
  const cards = $$(".mk-card")
  const site = $(".mk-site")
  const pages = $$(".mk-site img") as HTMLImageElement[]
  const place = SCREENS.flatMap((n, i) => Array.from({ length: n }, (_, j) => ({ i, j })))

  function seek(t: number) {
    // the question is typed, and at the end of the round taken back
    const letters = Math.round(L.ask.length * (part(t, K.type, 1.9) - part(t, END + 1.3, 0.6)))
    typed.textContent = L.ask.slice(0, letters)
    hint.style.opacity = letters ? "0" : "1"
    caret.style.opacity = t > K.type - 0.4 && t < K.find && (letters < L.ask.length || (t * 1.8) % 1 < 0.6) ? "1" : "0"
    const push = part(t, K.find, 0.16) * (1 - part(t, K.find + 0.24, 0.2))
    find.style.transform = `scale(${(1 - 0.07 * push).toFixed(3)})`
    find.classList.toggle("on", t >= K.find && t < K.find + 0.45)
    const open = out(part(t, K.open, 0.75)) - soft(part(t, END + 0.7, 0.5))
    list.style.clipPath = `inset(0 0 ${(100 - 100 * open).toFixed(2)}% 0 round 16px)`
    list.style.opacity = open > 0.01 ? "1" : "0"
    page.style.opacity = (1 - 0.72 * open).toFixed(3)

    let now = -1
    for (const [i, p] of PLAN.entries()) if (t >= p.a && t < END + 0.4) now = i
    for (const [i, r] of rows.entries()) {
      const come = out(part(t, K.open + 0.12 + i * 0.055, 0.4))
      const press = i === now ? part(t, PLAN[i]!.a, 0.14) * (1 - part(t, PLAN[i]!.a + 0.2, 0.22)) : 0
      r.classList.toggle("on", i === now)
      r.style.opacity = come.toFixed(3)
      r.style.transform = `translateY(${((1 - come) * -10).toFixed(2)}px) scale(${(1 - 0.045 * press).toFixed(4)})`
    }
    // the finger: on the button, then from row to row
    const row = rows[Math.max(0, now)]
    const tap = now >= 0 ? PLAN[now]!.a : K.find
    const seen = part(t, tap - 0.05, 0.12) * (1 - part(t, tap + 0.3, 0.25))
    const [fx, fy] = now >= 0 && row ? [list.offsetLeft + row.offsetWidth * 0.62, list.offsetTop + row.offsetTop + row.offsetHeight * 0.55] : [243, 113]
    finger.style.opacity = seen.toFixed(3)
    finger.style.transform = `translate(${fx.toFixed(1)}px, ${fy.toFixed(1)}px) scale(${(1.5 - 0.5 * out(part(t, tap - 0.05, 0.25))).toFixed(3)})`

    // the page inside the glass: a screen stands where its card landed, the page goes up and leaves an empty place for the next one
    const p = PLAN[now]
    const inside = p !== undefined && t >= p.landed(0) && t < p.back
    site.style.visibility = p !== undefined && t >= p.into(0) + 0.45 * p.v && t < p.back ? "visible" : "hidden"
    site.style.opacity = p ? soft(part(t, p.into(0) + 0.45 * p.v, 0.25 * p.v)).toFixed(3) : "0"
    if (inside) {
      const n = SCREENS[now]!
      let up = 0
      for (let j = 0; j < n - 1; j++) up += soft(part(t, p.scroll(j), 0.65 * p.v))
      for (const [j, g] of pages.entries()) {
        const src = j < n ? `${DIR}/${L.shots}/${now}-${j}.webp` : ""
        if (src && g.getAttribute("src") !== src) g.setAttribute("src", src)
        g.style.visibility = j < n && t >= p.landed(j) ? "visible" : "hidden"
        g.style.transform = `translateY(${((j - up) * GLASS.step).toFixed(2)}px)`
      }
    }
    // the phone turns its face to us while the page is being put together
    const face = p ? soft(part(t, p.into(0) - 0.5 * p.v, 0.6 * p.v)) - soft(part(t, p.back, 0.7 * p.v)) : 0

    for (const [k, c] of cards.entries()) {
      const { i, j } = place[k]!
      const q = PLAN[i]!
      const gone = q.end + 0.02 + j * 0.13
      const come = part(t, q.born(j), 1 * q.v)
      const go = part(t, gone, 0.75)
      const enter = part(t, q.into(j), 0.7 * q.v)
      const leave = part(t, q.back + j * 0.07, 0.8 * q.v)
      if (come <= 0 || go >= 1 || (enter >= 1 && t < q.back)) { c.style.visibility = "hidden"; c.style.willChange = "auto"; continue }
      const [x, y, turn, z] = REST[j]!
      // it comes from its own side along an arc and leaves by another one
      const a1 = Math.PI * (0.62 + 0.76 * dice(i, j + 1))
      const a2 = Math.PI * (0.62 + 0.76 * dice(j + 7, i + 3))
      const w = 1 - land(come)
      const f = go * go * go
      const bow = Math.sin(Math.PI * come) * 70 * (dice(i + 2, j) > 0.5 ? 1 : -1)
      // `home` — 0 beside the phone, 1 in its glass
      const home = enter < 1 ? soft(enter) : 1 - out(leave)
      const float = Math.sin(t * 0.9 + j * 1.7) * 3 * (1 - home)
      const hop = Math.sin(Math.PI * home) * (enter < 1 ? -90 : 60) * (j % 2 ? 1 : -1)
      const dx = Math.cos(a1) * 640 * w + Math.cos(a2) * 760 * f - Math.sin(a1) * bow + (GLASS.x - 106 - x) * home
      const dy = -Math.sin(a1) * 560 * w - Math.sin(a2) * 640 * f + Math.cos(a1) * bow + float + (GLASS.y - 220.5 - y) * home + hop
      const spin = (turn + w * (dice(i, j + 5) - 0.5) * 70 + f * (dice(i + 4, j) - 0.5) * 60) * (1 - home)
      c.style.visibility = "visible"
      c.style.willChange = "transform, opacity"
      c.style.opacity = (soft(clamp(come * 2.6)) * (1 - soft(clamp(go * 1.5 - 0.5)))).toFixed(3)
      c.style.zIndex = `${home > 0.02 ? 20 + z : z}`
      c.style.borderRadius = `${(24 - 8 * home).toFixed(1)}px`
      c.style.transform = `translate3d(${(x + dx).toFixed(1)}px, ${(y + dy).toFixed(1)}px, 0) rotate(${spin.toFixed(2)}deg) scale(${((1 - 0.34 * w - 0.2 * f) * (1 + (GLASS.scale - 1) * home)).toFixed(4)})`
    }
    const lean = 1 - face
    phone.style.transform = `perspective(1700px) rotateX(${(5 * lean).toFixed(2)}deg) rotateY(${((-11 + Math.sin(t * 0.5) * 1.6) * lean).toFixed(2)}deg) rotateZ(${(2.4 * lean).toFixed(2)}deg)`
  }
  seek(0)
  return { seek, T, LOOP: 0 }
}
