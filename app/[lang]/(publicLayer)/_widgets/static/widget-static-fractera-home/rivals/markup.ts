// @local — the drawing of the film «competitors» (Roma to the core, Telegram 2831, 2860): his laptop with the site of a rival cake shop, its double after some time, a clock between them, a phone with the chat and the
// same words large beside it. One HTML string on a stage of 900 × 1056, built only on a computer (film-stage/player.client.tsx).
type Say = { me?: boolean; at: string; text: string; head?: string; big?: string; hot?: string }
export type RivalsFilmWords = {
  alt: string; app: string; hq: string
  site: { brand: string; nav: string[]; title: string[]; sub: string; choose: string; cake: string; price: string[]; add: string; sale: string; off: string[]; look: string; ship: string[]; shipSub: string; order: string; plan: string; each: string; join: string }
  chat: { back: string; name: string; sub: string; hint: string; day: string; you: string }
  say: Say[]
}
export const W = 900, H = 1056, LAP_W = 1012, PAGE = 488
const DIR = "/home/rivals"
export const PICTURES = ["laptop", "old", "next", "slice", "box", "many"].map((n) => `${DIR}/${n}.webp`)
const seeds = [[-9, -4], [0, -6], [9, -4], [-5, 5], [5, 5], [0, 14]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.300" ry="2.100" fill="#ffd98a"/>`).join("")
const berry = (x: number, y: number, k: number, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0 24C-13 15-18 3-16-6c2-8 10-9 16-6 6-3 14-2 16 6 2 9-3 21-16 30z" fill="#e0263c"/><path d="M-12-3c1-5 5-6 8-5" fill="none" stroke="#ff8d97" stroke-width="2.600" stroke-linecap="round"/>${seeds}<path d="M0-10c-4-7-10-6-13-4 2 5 7 7 13 4zM0-10c4-7 10-6 13-4-2 5-7 7-13 4zM0-10c-2-5-1-9 1-12 3 4 2 8-1 12z" fill="#3f9b4f"/></g>`
type Art = "old" | "next" | "slice" | "box" | "many"
/** his five photographs for the shop of the rival (Roma to the core, Telegram 2883) */
const page = (left: string, right: Art) => `<div class="r-two">${left}</div><img alt="" src="${DIR}/${right}.webp">`
const lines = (x: string[]) => x.map((s) => `<span>${s}</span>`).join("")
/** the four screens of the site: at the first visit and after some time */
const visit = (L: RivalsFilmWords["site"], i: 0 | 1) => {
  const cake = i ? "next" : "old", mark = `<i class="${i ? "r-hot" : "r-was"}"></i>`, btn = (t: string) => `<i class="r-btn">${t}</i>`
  return [
    page(`<h1>${lines(L.title)}</h1><p class="r-sub">${L.sub}</p>${btn(L.choose)}`, cake),
    page(`<h2>${L.cake}</h2><p class="r-price">${mark}<b>${L.price[i]}</b></p>${btn(L.add)}`, cake),
    page(`<h2>${L.sale}</h2><p class="r-price">${mark}<b>${L.off[i]}</b></p>${btn(L.look)}`, "slice"),
    i ? page(`<h2>${L.plan}</h2><p class="r-price">${mark}<b>${L.each}</b></p>${btn(L.join)}`, "many") : page(`<h1>${lines(L.ship)}</h1><p class="r-sub">${L.shipSub}</p>${btn(L.order)}`, "box"),
  ].map((x) => `<section>${x}</section>`).join("")
}
const laptop = (L: RivalsFilmWords["site"], both: boolean) => `<div class="r-lap"><b class="r-glow"></b><img alt="" src="${DIR}/laptop.webp"><div class="r-view"><div class="r-fit"><div class="r-roll">${visit(L, 0)}</div>${both ? `<div class="r-roll r-new">${visit(L, 1)}</div>` : ""}<nav><p><svg viewBox="-22 -26 44 54">${berry(0, 0, 1)}</svg>${L.brand}</p><span>${L.nav[0]}</span><span>${L.nav[1]}</span><b>${L.nav[2]}</b></nav>
<div class="r-roll r-dark">${"<u></u>".repeat(4)}</div><s></s></div></div><i class="r-glare"></i></div>`
const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M50 ${i % 3 ? 10 : 9}v${i % 3 ? 4 : 8}" stroke="${i % 3 ? "#8c90ad" : "#1c1f3d"}" stroke-width="${i % 3 ? 2 : 3.4}" stroke-linecap="round" transform="rotate(${i * 30} 50 50)"/>`).join("")
const clock = `<svg class="r-clock" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#0a0a0f"/><circle cx="50" cy="50" r="44.500" fill="#fff"/><path class="r-trail" fill="#ff5fd2"/>${ticks}<path class="r-hour" d="M50 54L50 27" stroke="#1c1f3d" stroke-width="5" stroke-linecap="round"/><path class="r-minute" d="M50 57L50 16" stroke="#e0263c" stroke-width="3.400" stroke-linecap="round"/><circle cx="50" cy="50" r="4.500" fill="#1c1f3d"/></svg>`
const call = (cls: string, word: string, dot: number[], knee: number[], long: number) => `<g class="${cls}"><circle cx="${dot[0]}" cy="${dot[1]}" r="4.500"/><path pathLength="1" d="M${dot}L${knee}H${knee[0]! + long}"/><text x="${knee[0]! + 2}" y="${knee[1]! - 10}">${word}</text></g>`
export const drawing = (L: RivalsFilmWords) => {
  const chat = L.say.map((m) => `<div class="r-bub${m.me ? " r-me" : ""}">${m.text}<em>${m.at}</em></div>`); chat.splice(2, 0, `<p class="r-bub r-day">${L.chat.day}</p>`)
  return `<div class="r-stage"><i class="r-dusk"></i>${laptop(L.site, false)}${laptop(L.site, true)}${clock}
<div class="r-phone"><div class="r-glass"><s></s><header><u>‹ ${L.chat.back}</u><p><b>${L.chat.name}</b><small>${L.chat.sub}</small></p><q>🧭</q></header><main>${chat.join("")}</main><footer><span>${L.chat.hint}</span></footer></div></div>
${L.say.map((m) => `<div class="r-push${m.me ? " r-mine" : ""}"><small>${m.head ?? (m.me ? L.chat.you : L.chat.name)}</small>${m.big ? `${m.big}<b>${m.hot}</b>` : m.text}</div>`).join("")}
<svg class="r-call" viewBox="0 0 ${W} ${H}">${call("r-one", L.app, [176, 118], [198, 66], 340)}${call("r-two-c", L.hq, [355, 526], [404, 486], 246)}</svg></div>`
}
