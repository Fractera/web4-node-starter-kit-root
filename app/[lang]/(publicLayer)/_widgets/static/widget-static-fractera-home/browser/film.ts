// @local — the clock of the film «the agent in the browser» (Roma to the core, Telegram 1540): no library, one function `seek` draws any second, so the
// film stands, goes on and begins again from anywhere. The phone is always seen whole: beside the laptop, or away to the right (1563); the card under the
// laptop says who holds the browser (1571). A stage of 750 × 880 pixels, scaled as one by the player. Ported from the core's film.mjs by site/port.mjs.
import type { BrowserFilmWords } from "../words"
import { CH, CW, GAP, ORDER, PRICE, QTY, WHERE, drawing, money } from "./markup"
import { CORNERS } from "./places"
import "./film.css"

export type Film = { seek: (t: number) => void; T: number; LOOP: number; measure: () => void }
const T = 45.6
const K = { phone: 2.2, type: 3.1, send: 6, dots: 6.4, card: 7.2, press: 8.9, sheet: 9.2, s1: 10, s1ok: 11.2, s2: 11.7, s2ok: 13, need: 13.5, part: 14, each: 1.55, body: 20.3, mode: 22.6, tab: 24, shop: 24.4, find: 25.2, step: 2.1, buy: 33.8, order: 35.3, act: 36.2, free: 36.9, field: 37.8, digits: 38.3, pay: 40.2, paid: 41, ok: 41.6, end: 44.7 }
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (t: number, a: number, d: number) => clamp((t - a) / d), soft = (x: number) => x * x * (3 - 2 * x), out = (x: number) => 1 - (1 - x) ** 3, back = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2, mix = (a: number, b: number, k: number) => a + (b - a) * k
/** a value that waits and then glides: [[second, value, how long], …] */
const glide = (t: number, list: [number, number, number?][]) => { let v = list[0]![1]; for (const [at, to, d = .8] of list.slice(1)) if (t >= at) v = mix(v, to, soft(part(t, at, d))); return v }

export function mount(box: HTMLElement, L: BrowserFilmWords): Film {
  const keyOf = (c: string) => (c === ' ' ? 'space' : /\p{L}/u.test(c) ? c.toLowerCase().replace('ё', 'е') : '123')
  box.innerHTML = drawing(L)
  type El = HTMLElement; const $ = (s: string, r: Element = box) => r.querySelector(s) as El, $$ = (s: string, r: Element = box) => [...r.querySelectorAll(s)] as El[], show = (e: El, o: number) => { e.style.opacity = o.toFixed(3); e.style.visibility = o < .004 ? 'hidden' : 'visible' }
  const lap = $('.b-lap'), phone = $('.b-phone'), its = $$('.b-feed>.b-it'), talk = $$('.b-talk>.b-it'), keys = new Map($$('[data-k]').map((e) => [e.dataset.k ?? "", e])), typed = $('.b-typed'), low = $('.sc-low'), sheet = $('.b-sheet'), roll = $('.b-roll'), list = $('.b-talk'), goods = $$('.b-good[data-i]'), lots = $$('.b-lot p'), flies = $$('.b-fly'), cur = $('.b-cur'), hum = $('.b-hum'), form = $('.b-form'), field = $('.b-field'), pay = $('.b-pay'), buy = $('.b-buy'), wids = $$('.b-wid')
  // the page lies on the laptop's screen: the four corners of the picture tell how (a homography, solved once)
  { const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = CORNERS.map(([x, y]) => [x * 750, y * 640]), w = 612, h = 382, sx = x0 - x1 + x3 - x2, sy = y0 - y1 + y3 - y2, a1 = x1 - x3, a2 = x2 - x3, b1 = y1 - y3, b2 = y2 - y3, D = a1 * b2 - a2 * b1, g = (sx * b2 - a2 * sy) / D, k = (a1 * sy - sx * b1) / D
    $('.b-view').style.transform = `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x2 - x0 + k * x2) / h, (y2 - y0 + k * y2) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].map((n) => n.toFixed(9)).join(',')})` }
  let H: number[] = [], G: number[] = [], view = 0; const measure = () => { H = its.map((e) => (e.firstChild as El).offsetHeight); G = talk.map((e) => (e.firstChild as El).offsetHeight); view = roll.clientHeight }; measure()
  const grow = (e: El, h: number, x: number, gap = 10) => { e.style.height = `${((h + gap) * out(x)).toFixed(1)}px`; (e.firstChild as El).style.transform = `translateY(${(14 * (1 - out(x))).toFixed(1)}px)`; show(e, x) }
  const text = `${L.ask}`, chars = [...text], shelfY = ORDER.map((k) => Math.max(0, Math.min(WHERE[k][0] * (CH + GAP) - 42, 5 * (CH + GAP) - GAP - 262))), at = (i: number) => K.find + i * K.step
  const SX = 12, SY = 40, centre = (i: number): [number, number] => [SX + WHERE[ORDER[i]][1] * (CW + GAP) + CW / 2, SY + WHERE[ORDER[i]][0] * (CH + GAP) + CH / 2 - shelfY[i]]

  function seek(t: number) {
    t = clamp(t, 0, T); const bye = soft(part(t, K.end, .7))
    // the two bodies: [second, value, length]
    // the phone is always seen whole (Roma 1563): it stands beside the laptop or goes away to the right and melts, it never sinks below the edge
    const lx = glide(t, [[0, 0], [K.phone, -28, .9], [K.need - .3, -14, .9], [K.mode + 1.2, -18, .9], [K.act - .1, -14, .8], [K.end, 0]]), ly = glide(t, [[0, 120], [K.phone, 60, .9], [K.need - .3, 0, .9], [K.mode + 1.2, 88, .9], [K.act - .1, 0, .8], [K.end, 120, .8]]), ls = glide(t, [[0, 1], [K.phone, .9, .9], [K.need - .3, .98, .9], [K.mode + 1.2, 1.04, .9], [K.act - .1, .98, .8], [K.end, 1, .8]])
    const here = glide(t, [[0, 0], [K.phone, 1, .8], [K.mode + 1.2, 0, .7], [K.act - .1, 1, .8], [K.end, 0, .6]])
    const px = glide(t, [[0, 352], [K.need - .3, 462, .9]]) + 150 * (1 - here), py = glide(t, [[0, 58], [K.need - .3, 306, .9]]), ps = glide(t, [[0, 1.17], [K.need - .3, .87, .9]])
    const dim = glide(t, [[0, 0], [K.phone + .2, 1, .7], [K.s1, .35, .8], [K.need - .3, 0, .9]])
    lap.style.transform = `translate3d(${lx.toFixed(2)}px,${ly.toFixed(2)}px,0) scale(${ls.toFixed(4)})`; lap.style.filter = dim > .01 ? `brightness(${(1 - dim * .42).toFixed(3)})` : ''
    phone.style.transform = `translate3d(${px.toFixed(2)}px,${py.toFixed(2)}px,0) scale(${ps.toFixed(4)})`; show(phone, clamp(here * 1.5 - .3))
    // the video plays; the agent reads it
    const video = part(t, 0, K.need) * .24 + .3; $('.b-line>i').style.transform = `scaleX(${(bye ? mix(.54, .3, bye) : video).toFixed(4)})`; $('.b-frame img').style.transform = `scale(${(1.03 + .02 * Math.sin(t * .7)).toFixed(4)})`
    const scan = t > K.s1 && t < K.s2ok ? ((t - K.s1) * .55) % 1 : -1; $('.b-scan').style.opacity = scan < 0 ? "0" : (Math.min(1, 6 * scan, 6 * (1 - scan)) * .9).toFixed(2); $('.b-scan').style.transform = `translateX(${(scan * 600).toFixed(1)}px)`
    $$('.b-lines g').forEach((g, i) => { const s = t - (K.part + i * K.each), on = part(s, 0, .4), off = 1 - part(t, K.mode, .5); g.style.opacity = (on ? off * (i === 3 || s < K.each ? 1 : .55) : 0).toFixed(2); $$('path', g).forEach((p) => { p.style.strokeDashoffset = (1 - out(on)).toFixed(3) }); $$('circle', g).forEach((c) => { c.setAttribute('r', (5 * back(part(s, .2, .35))).toFixed(2)) }) })
    $$('.b-tag').forEach((b, i) => { const s = t - (K.part + i * K.each), x = part(s, 0, .3); b.style.transform = `translate(-50%,-50%) scale(${mix(.6, 1, back(x)).toFixed(3)})`; show(b, x * (1 - part(t, K.mode, .5))) })
    // the chat
    const n = Math.round(chars.length * part(t, K.type, K.send - K.type - .35)), sent = t >= K.send; typed.innerHTML = sent ? '' : chars.slice(0, n).join('').replace(/^(.*)$/, '$1') + (n === chars.length ? ` <u>${L.link}</u>` : ''); $('.sc-hint').style.display = n && !sent ? 'none' : ''; $('.sc-caret').style.opacity = (t * 1.6) % 1 < .6 ? "1" : "0"; $('.sc-send').dataset.on = n && !sent ? '1' : '0'
    const hot = t > K.type && n < chars.length && (t * 30) % 3 < 2 ? keyOf(chars[Math.max(0, n - 1)]) : ''; for (const [k, e] of keys) if (k === hot) e.dataset.hot = ''; else delete e.dataset.hot
    const down = soft(part(t, K.send + .15, .45)); low.style.transform = `translateY(${(down * 206).toFixed(1)}px)`; $('.b-feed').style.bottom = `${mix(268, 62, down).toFixed(1)}px`
    grow(its[0], H[0], part(t, K.send, .35)); grow(its[1], H[1], part(t, K.dots, .25) * (1 - part(t, K.card - .1, .15))); grow(its[2], H[2], part(t, K.card, .45)); $$('.pf-dot').forEach((d, i) => { const q = ((t * .95 - i * .15) % 1 + 1) % 1; d.style.transform = `translateY(${q < .6 ? (-7 * Math.sin(Math.PI * q / .6)).toFixed(1) : 0}px)` })
    const pr = part(t, K.press, .12) * (1 - part(t, K.press + .4, .2)); $('.b-open').style.background = pr ? `color-mix(in srgb,#f28c28 ${(pr * 100).toFixed(0)}%,rgb(255 255 255 / .12))` : ''; $('.b-open').style.transform = `scale(${(1 - .04 * pr).toFixed(3)})`
    // the project
    sheet.style.transform = `translateY(${(102 * (1 - out(part(t, K.sheet, .7)))).toFixed(2)}%)`; const when = [K.s1, K.s2, K.need, ...ORDER.map((_, i) => K.part + i * K.each + .12), K.body]
    talk.forEach((e, i) => grow(e, G[i], part(t, when[i], .4), 8)); [[K.s1, K.s1ok], [K.s2, K.s2ok]].forEach(([, ok], i) => { const o = part(t, ok, .25), e = talk[i], [a, b] = $$('p>span', e); show(a, 1 - o); show(b, o); show($('.b-spin', e), 1 - o); show($('.b-done', e), o); $('.b-spin', e).style.transform = `rotate(${(t * 400) % 360}deg)`; $('.b-done', e).style.transform = `scale(${mix(.4, 1, back(o)).toFixed(3)})` })
    const tall = when.reduce((a, w, i) => a + (G[i] + 8) * out(part(t, w, .4)), 24); list.style.transform = `translateY(${Math.min(0, view - tall).toFixed(1)}px)`
    // the browser in the agent's hands
    const tab = soft(part(t, K.tab, .5)) * (1 - bye), own = part(t, K.tab + .2, .4) * (1 - part(t, K.free, .5)), shop = part(t, K.shop, .35) * (1 - bye)
    $('.b-t2').style.maxWidth = $('.b-group').style.maxWidth = `${(tab * 150).toFixed(1)}px`; show($('.b-t2'), tab); show($('.b-group'), tab ); $('.b-t1').dataset.on = tab < .5 ? '1' : '0'; $('.b-t2').dataset.on = tab < .5 ? '0' : '1'; $('.b-view').style.setProperty('--own', own.toFixed(3)); show($('.b-u1'), 1 - shop); show($('.b-u2'), shop); show($('.b-shop'), shop); show($('.b-edge'), own * (.82 + .18 * Math.sin(t * 3.2))); show($('.b-pill'), own * (1 - part(t, K.buy - .5, .3))); $('.b-pill').style.transform = `translate(-50%,${(24 * (1 - out(own))).toFixed(1)}px)`
    // it goes along the shelf and takes what we need
    let y = 0; ORDER.forEach((_, i) => { y = mix(y, shelfY[i], soft(part(t, at(i), .7))) }); $('.b-shelf').style.transform = `translateY(${(-y).toFixed(1)}px)`
    let cx = 300, cy = 200, press = 0; const go = (x: number, yy: number, a: number, d = .55) => { const q = soft(part(t, a, d)); cx = mix(cx, x, q); cy = mix(cy, yy, q) }, tap = (a: number) => { press = Math.max(press, Math.sin(Math.PI * part(t, a, .28))) }
    goods.forEach((g) => { const i = +(g.dataset.i ?? 0), a = at(i), on = part(t, a + .85, .2) * (1 - part(t, a + K.step + .1, .3)); g.style.setProperty('--on', on.toFixed(3)); g.style.transform = `scale(${(1 + .05 * on).toFixed(3)})` })
    let got = 0; ORDER.forEach((_, i) => { const a = at(i), [x, yy] = centre(i); go(x + 22, yy + 30, a + .35, .6); tap(a + 1.15); const f = part(t, a + 1.3, .55), q = soft(f), fly = flies[i], tx = 517, ty = 116 + i * 33; show(fly, f > 0 && f < 1 ? 1 : 0); fly.style.transform = `translate3d(${(mix(x, tx, q) - 24).toFixed(1)}px,${(mix(yy, ty, q) - 70 * Math.sin(Math.PI * q) - 24).toFixed(1)}px,0) scale(${mix(1.3, .55, q).toFixed(3)})`; const inn = part(t, a + 1.82, .25); got += inn > 0 ? QTY[i]! : 0; show(lots[i], inn); lots[i].style.transform = `scale(${mix(.7, 1, back(inn)).toFixed(3)})`; const bump = Math.sin(Math.PI * part(t, a + 1.8, .3)); if (bump) $('.b-cartic').style.transform = `scale(${(1 + .14 * bump).toFixed(3)})` })
    const cnt = $('.b-cartic em'); cnt.textContent = `${got}`; show(cnt, got ? 1 : 0); $('.b-sum').textContent = got ? money(L, QTY.reduce((a: number, q, i) => a + (t >= at(i) + 1.82 ? q * PRICE[i]! : 0), 0)) : ''
    const b = part(t, K.buy - .3, .3); show(buy, b); go(548, 268, K.buy + .1, .6); tap(K.buy + .85); const lit = part(t, K.buy + .8, .12) * (1 - part(t, K.order + .1, .3)); buy.style.setProperty('--on', lit.toFixed(3)); buy.style.transform = `scale(${(mix(.8, 1, back(b)) * (1 - .07 * Math.sin(Math.PI * part(t, K.buy + .85, .28)))).toFixed(3)})`
    // the order: the agent lets go, the person pays
    const f = out(part(t, K.order, .4)) * (1 - bye); show(form, f); form.style.transform = `translateY(${(26 * (1 - f)).toFixed(1)}px)`; show(cur, own); cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${(1 - .2 * press).toFixed(3)})`
    const man = part(t, K.free + .35, .3) * (1 - part(t, K.paid + .6, .4)); cx = 420; cy = 250; press = 0; go(250, 168, K.free + .4, .55); tap(K.field); go(236, 272, K.pay - .75, .6); tap(K.pay); show(hum, man); hum.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${(1 - .18 * press).toFixed(3)})`
    const fo = part(t, K.field, .15) * (1 - part(t, K.pay - .5, .3)), dg = Math.floor(16 * part(t, K.digits, 1.3)); field.style.setProperty('--on', fo.toFixed(3)); $('span', field).textContent = Array.from({ length: dg }, (_, i) => (i > 11 ? '4242'[i - 12] : '•') + (i % 4 === 3 ? ' ' : '')).join(''); $('i', field).style.opacity = fo && (t * 1.8) % 1 < .6 ? "1" : "0"
    const go2 = part(t, K.pay, .12), done = part(t, K.paid, .25); pay.style.setProperty('--on', (go2 * (1 - done)).toFixed(3)); pay.style.setProperty('--ok', done.toFixed(3)); show(pay.children[0] as El, 1 - done); show(pay.children[1] as El, done); pay.style.transform = `scale(${(1 - .05 * Math.sin(Math.PI * part(t, K.pay, .3))).toFixed(3)})`
    // the card under the laptop: who holds the browser (Roma 1571): orange and softly breathing, then dark grey when the person takes the card out
    { const r = $('.b-rule'), x = part(t, K.tab + .3, .45), gone = part(t, K.end - .1, .3), off = soft(part(t, K.field - .35, .4)), beat = .5 - .5 * Math.cos((t - K.tab) * 3.1); show(r, x * (1 - gone)); r.style.transform = `translate3d(${glide(t, [[0, 150], [K.act - .1, 12, .8]]).toFixed(1)}px,${(glide(t, [[0, 732], [K.act - .1, 668, .8]]) + 26 * (1 - out(x))).toFixed(1)}px,0) scale(${(mix(.9, 1, back(x)) * (1 + .008 * beat * (1 - off))).toFixed(4)})`
      r.style.setProperty('--off', off.toFixed(3)); r.style.setProperty('--beat', (beat * (1 - off)).toFixed(3)); const [a, b] = $$('p b', r), [i, j] = $$('svg', r); show(a, 1 - part(off, 0, .5)); show(b, part(off, .5, .5)); show(i, 1 - off); show(j, off) }
    // the widgets come out of the phone
    ;[[K.mode, K.mode + 2.1], [K.act, K.ok - .15], [K.ok, K.end - .1]].forEach(([a, z], i) => { const x = part(t, a, .4), o = part(t, a, .2) * (1 - part(t, z, .25)); show(wids[i], o); wids[i].style.transform = `translate3d(0,${(40 * (1 - out(x))).toFixed(1)}px,60px) scale(${mix(.86, 1, back(x)).toFixed(3)})` }); const sw = part(t, K.mode + .8, .25); $('.b-wid u').style.setProperty('--on', sw.toFixed(3))
  }
  seek(0); return { seek, T, LOOP: 0, measure: () => { measure(); seek(0) } }
}

