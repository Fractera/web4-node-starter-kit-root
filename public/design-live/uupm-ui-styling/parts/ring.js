// The ring: one closed line on the whole page. It is the page's focus outline, so it goes where the keyboard or the finger goes. While a
// person only reads, it stands round the thing that waits in the section on the screen (`read`, below). It never scrolls the page and
// never moves the keyboard.
(() => {
  const d = document, $ = (s, n = d) => n.querySelector(s), $$ = (s, n = d) => [...n.querySelectorAll(s)]
  const svg = $('#ring'), path = svg.firstElementChild
  const still = matchMedia('(max-width:68rem),(hover:none),(prefers-reduced-motion:reduce)')
  const TIME = 340
  let cur = null, now = null, from = null, t0 = 0, raf = 0, opening = false, mine = null // mine: what a person reached last

  // What the ring stands around when `el` is reached: a command box shows its active answer, a summary its whole item.
  const held = (el) => el.id === 'req' ? $('[role=option][aria-selected=true]:not([hidden])') || el
    : el.tagName === 'SUMMARY' ? el.parentElement : el

  function shape(el) {
    const cs = getComputedStyle(el), v = (n) => parseFloat(cs.getPropertyValue(n))
    const w = v('--line'), D = v('--gap') + w / 2
    let { left: l, top: t, right: r, bottom: b } = el.getBoundingClientRect()
    let rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, (b - t) / 2), ya = t, ye = t, gap = 0
    if (el.dataset.rad) rad = +el.dataset.rad
    if (el.type === 'range') { // the thumb, not the track
      const th = v('--thumb'), k = (el.value - el.min) / (el.max - el.min)
      l += k * (r - l - th); r = l + th; t = (t + b - th) / 2; b = t + th; ya = ye = t; rad = th / 2
    }
    if (el.dataset.roof) ye = t + (b - t) * el.dataset.roof
    const a = Math.atan2(ye - ya, (r - l) / 2)
    ya -= D / Math.cos(a); ye += D * Math.tan(a) - D / Math.cos(a); l -= D; r += D; b += D
    if ('bleed' in el.dataset) l = -w * 3
    if ('door' in el.dataset) gap = $('.door', el).offsetWidth
    const y = scrollY
    return { l: l + scrollX, r: r + scrollX, ya: ya + y, ye: ye + y, b: b + y, rad: Math.max(rad + D, 16), gap, w }
  }

  function draw(s) {
    const o = svg.parentElement.getBoundingClientRect(), cs = getComputedStyle(svg.parentElement)
    const ox = o.left + scrollX + parseFloat(cs.borderLeftWidth), oy = o.top + scrollY + parseFloat(cs.borderTopWidth), m = (s.l + s.r) / 2
    const P = [[m, s.b], [s.l, s.b], [s.l, s.ye], [m, s.ya], [s.r, s.ye], [s.r, s.b]].map(([x, y]) => [x - ox, y - oy])
    const f = (n) => n.toFixed(1), top = 1 - Math.min(1, (s.ye - s.ya) / 40) / 2 // a flat top is one edge: its corners may use all of it
    let p = `M${f(P[0][0])} ${f(P[0][1])}`
    for (let i = 1; i < 6; i++) {
      const [q, c, n] = [P[i - 1], P[i], P[(i + 1) % 6]]
      const u = [q[0] - c[0], q[1] - c[1]], z = [n[0] - c[0], n[1] - c[1]], U = Math.hypot(...u), Z = Math.hypot(...z)
      if (!U || !Z) continue
      const an = Math.acos(Math.max(-1, Math.min(1, (u[0] * z[0] + u[1] * z[1]) / U / Z)))
      const T = Math.min(s.rad / Math.tan(an / 2), U * (i === 1 ? 1 : i === 4 ? top : .5), Z * (i === 5 ? 1 : i === 2 ? top : .5)), R = T * Math.tan(an / 2)
      if (an > 3.13) { p += `L${f(c[0])} ${f(c[1])}`; continue }
      p += `L${f(c[0] + u[0] / U * T)} ${f(c[1] + u[1] / U * T)}A${f(R)} ${f(R)} 0 0 1 ${f(c[0] + z[0] / Z * T)} ${f(c[1] + z[1] / Z * T)}`
    }
    path.setAttribute('d', p + 'Z')
    path.setAttribute('stroke-width', f(s.w))
    if (s.gap > 1) {
      const L = path.getTotalLength(), g = Math.min(s.gap + s.w, L)
      path.setAttribute('stroke-dasharray', `${f(L - g)} ${f(g + 1)}`); path.setAttribute('stroke-dashoffset', f(-g / 2)); path.setAttribute('stroke-linecap', 'round')
    } else for (const n of ['stroke-dasharray', 'stroke-dashoffset', 'stroke-linecap']) path.removeAttribute(n)
  }

  function frame(t) {
    raf = 0
    if (!cur) return
    const k = from && !still.matches ? Math.min(1, (t - t0) / TIME) : 1, e = 1 - (1 - k) ** 3
    const to = shape(cur)
    if (opening) to.gap = 2 * (to.r - to.l + to.b - to.ya)
    now = {}
    for (const n in to) now[n] = k < 1 ? from[n] + (to[n] - from[n]) * e : to[n]
    draw(now)
    if (k < 1) raf = requestAnimationFrame(frame)
    else if (opening) hide()
  }
  const start = (slide) => { from = slide && now; t0 = performance.now(); cancelAnimationFrame(raf); frame(t0) }

  function hide() {
    cur?.classList.remove('held'); cur = now = mine = null; opening = false
    svg.style.display = 'none'
  }
  function go(el, byHand = true) {
    if (!el) return hide()
    mine = byHand ? el : null
    const next = held(el)
    svg.style.display = ''; opening = false
    if (next !== cur) { cur?.classList.remove('held'); next.classList.add('held'); cur = next }
    svg.classList.toggle('on-ring', !!next.closest('[data-on-ring]'))
    start(true)
  }
  const again = () => cur && !raf && start(false)

  const LIVE = 'a[href],button,input,summary,[role=option],[role=tabpanel]'
  d.addEventListener('focusin', (e) => {
    if (e.target.closest('.fxcta')) return hide() // the studio's band below the page brings its own outline
    if (e.target.matches(LIVE)) go(e.target)
  })
  // Safari does not focus a pressed button, and a phone does not focus a pressed answer: a press moves the ring too.
  d.addEventListener('click', (e) => {
    const el = e.target.closest?.(LIVE)
    if (el && !(dlg.open && !dlg.contains(el)) && !el.closest('.fxcta') && el.isConnected && el.getClientRects().length && el.role !== 'tabpanel' && !box.classList.contains('is-done')) go(el)
  })
  new ResizeObserver(again).observe(d.body)
  addEventListener('resize', again)
  d.fonts.ready.then(again)

  // --- the command box
  const box = $('.scene'), req = $('#req'), also = $('#also'), yes = $('#yes'), said = $('#said'), then = $('#then'), more = $('#again'), opts = $$('[role=option]')
  const shown = () => opts.filter((o) => !o.hidden)
  const pick = (o) => { opts.forEach((x) => x.setAttribute('aria-selected', x === o)); o ? req.setAttribute('aria-activedescendant', o.id) : req.removeAttribute('aria-activedescendant'); go(req) }
  req.addEventListener('keydown', (e) => {
    const L = shown(), i = L.findIndex((o) => o.getAttribute('aria-selected') === 'true')
    if (e.key === 'ArrowDown') { e.preventDefault(); i + 1 < L.length ? (pick(L[i + 1]), L[i + 1].scrollIntoView({ block: 'nearest' })) : also.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); if (i > 0) { pick(L[i - 1]); L[i - 1].scrollIntoView({ block: 'nearest' }) } }
    if (e.key === 'Enter' && L.length) { e.preventDefault(); yes.focus() }
  })
  req.addEventListener('input', () => {
    const words = req.value.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    opts.forEach((o) => { const hay = (o.dataset.words + ' ' + o.textContent.toLowerCase()).split(/[^\p{L}\p{N}]+/u); o.hidden = !words.every((w) => hay.some((h) => h.startsWith(w))) })
    const L = shown()
    $('#none').textContent = L.length ? '' : 'None of the three says that. In Telegram you would ask for another.'
    pick(L.find((o) => o.getAttribute('aria-selected') === 'true') || L[0])
  })
  opts.forEach((o) => {
    o.addEventListener('mousedown', (e) => e.preventDefault())
    o.addEventListener('click', () => { pick(o); if (matchMedia('(hover:hover)').matches) req.focus({ preventScroll: true }) })
  })
  also.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); yes.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); req.focus(); if (shown().length) pick(shown().at(-1)) }
  })
  yes.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp') { e.preventDefault(); also.focus() } })
  yes.addEventListener('click', () => {
    const o = opts.find((x) => !x.hidden && x.getAttribute('aria-selected') === 'true')
    if (!o) return req.focus() // no draft fits, so there is nothing to agree to
    go(yes); box.classList.add('is-done'); more.hidden = false
    said.textContent = 'Nothing is waiting for you.'
    then.textContent = `The ${$('b', o).textContent.replace('.', '').toLowerCase()} post goes out in your channel now.${also.checked ? ' On Friday it reminds you to buy flour.' : ''}`
    said.focus({ preventScroll: true })
    opening = true; start(true)
  })
  more.addEventListener('click', () => {
    box.classList.remove('is-done'); more.hidden = true; said.textContent = then.textContent = ''
    if (matchMedia('(hover:hover)').matches) req.focus({ preventScroll: true })
    go(req)
  })

  // --- the six jobs
  const tabs = $$('[role=tab]')
  const open = (t) => tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).classList.toggle('shut', !on) })
  open(tabs[0])
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { open(t); go(t) })
    t.addEventListener('keydown', (e) => {
      const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
      if (n === undefined) return
      e.preventDefault(); const x = tabs[(n + tabs.length) % tabs.length]; open(x); x.focus()
    })
  })

  // --- the switch that asks
  const dlg = $('#dlg'), pub = $('#s0')
  pub.addEventListener('click', (e) => { e.preventDefault(); $('#once').textContent = ''; dlg.append(svg); dlg.returnValue = ''; dlg.showModal(); go(d.activeElement) })
  dlg.addEventListener('close', () => {
    d.body.prepend(svg)
    if (dlg.returnValue === 'yes') $('#once').textContent = 'Published, this once. The switch is off again.'
    pub.focus({ preventScroll: true }); go(pub)
  })

  // --- the rest: an item that opens, the house, the hour, the three steps
  $$('details').forEach((x) => x.addEventListener('toggle', () => cur && start(true)))
  const house = $('#house')
  house.addEventListener('click', () => house.setAttribute('aria-expanded', house.getAttribute('aria-expanded') !== 'true'))
  const hour = $('#hour'), stops = $$('#stops li')
  hour.addEventListener('input', () => {
    const li = stops[hour.value], h = $('b', li).textContent
    stops.forEach((x) => x.classList.toggle('on', x === li))
    $('#clock').textContent = h
    hour.setAttribute('aria-valuetext', h + '. ' + li.textContent.replace(h, '').trim())
    go(hour)
  })
  const checks = $$('.ck input')
  checks.forEach((c) => c.addEventListener('change', () => { $('#allset').textContent = checks.every((x) => x.checked) ? 'That was the whole setup.' : '' }))

  // --- reading: when the place the ring stands at has left the window, it goes to what waits in the section being read
  const firstOf = (sel) => { const L = $$(sel); return [...L.filter((x) => x.getAttribute('aria-selected') === 'true' || x.open || (x.type === 'checkbox' && !x.checked)), ...L] }
  const WAITS = [
    ['.hero', () => box.classList.contains('is-done') ? [] : [$('#hold'), held(req), $('.lead .btn'), yes, also]],
    ['#jobs', () => [firstOf('[role=tab]')[0], $('[role=tabpanel]:not(.shut) .left'), ...tabs]],
    ['#asks', () => [pub, ...$$('.sw:not(.big) input')]],
    ['#memory', () => firstOf('.acc details')],
    ['#home', () => [house, $('.door')]],
    ['#hours', () => [hour, $('#clock'), $('#stops .on'), stops.at(-1)]],
    ['#steps', () => [...firstOf('.ck input'), $('#steps .btn')]],
    ['#versus', () => []],
    ['#faq', () => []],
    ['#open', () => [$('.code'), $('#open .btn')]],
    ['#last', () => [$('.hole a')]],
  ].map(([sel, list]) => ({ el: $(sel), list }))
  // How much of the ring round `el` the window shows, 0 to 1.
  const share = (el) => { const s = shape(el), t = s.ya - s.w / 2 - scrollY, b = s.b + s.w / 2 - scrollY; return Math.max(0, Math.min(b, innerHeight) - Math.max(t, 0)) / (b - t) }
  const whole = (el) => share(el) > .999
  const middle = (el) => { const q = el.getBoundingClientRect(); return Math.abs((q.top + q.bottom - innerHeight) / 2) }

  function read() {
    if (dlg.open || opening) return
    const a = d.activeElement
    if (a.closest('.fxcta') && whole(a)) return hide()
    if (mine && cur && share(cur) > 0) return // a person put it there, and it is on the screen
    if (a !== mine && a.matches(LIVE) && whole(held(a))) return go(a) // the thing with the keyboard has come back
    const i = WAITS.findIndex((w) => w.el.getBoundingClientRect().bottom > innerHeight / 2)
    if (i === 0 && box.classList.contains('is-done')) return hide()
    const list = WAITS[i]?.list() ?? [], first = list[0]
    // It stays while it is whole, unless it only stood in for the first thing of its section and that one is whole again.
    if (cur && !mine && whole(cur) && !(list.includes(cur) && cur !== first && whole(first))) return
    const beside = [WAITS[i - 1], WAITS[i + 1]].flatMap((w) => w?.list() ?? [])
    const next = list.find(whole) || beside.filter(whole).sort((x, y) => middle(x) - middle(y))[0]
      || list.filter((x) => share(x) > .3).sort((x, y) => share(y) - share(x))[0]
    if (next && next !== cur) go(next, false)
  }
  let asked = 0
  const ask = () => { asked ||= requestAnimationFrame(() => { asked = 0; read() }) }
  addEventListener('scroll', ask, { passive: true })
  addEventListener('resize', ask)

  go($('#hold'), false)
})()
