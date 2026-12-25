(function () {
  var $ = function (id) { return document.getElementById(id) }
  var scene = $('scene'), ask = $('ask'), done = $('done'), then = $('then'), q = $('q'), last = null
  var SAY = {
    3: 'Every Friday at 9:00 a message comes into your Telegram chat: call Anna. Your computer has to be on.',
    4: 'Every Friday at 18:00 a message comes into your Telegram chat: call Anna. Your computer has to be on.'
  }
  // The open wheel in both drawings: every word remembers its place on the wheel; a turn moves them all by one amount.
  var wheels = [].map.call(scene.querySelectorAll('.w.open'), function (g) {
    var d = g.dataset
    return {
      g: g, band: 'band' in d, c: +d.c, m: +d.m, R: +d.r, S: +d.s, by: 0,
      words: [].map.call(g.querySelectorAll('text'), function (t) { return { t: t, a: +t.dataset.a } })
    }
  })
  function put(w, by) {
    w.by = by
    w.words.forEach(function (o) {
      var a = w.band ? (o.a + by) / w.R : (o.a + by) * Math.PI / 180, c = Math.abs(a) > (w.band ? 1.35 : 1.466) ? 0 : Math.cos(a), s = w.S * c
      var off = w.band ? Math.abs(o.a + by) / (w.S * 3) : Math.abs(o.a + by) / 22.5
      o.t.setAttribute('font-size', s)
      o.t.setAttribute('font-weight', Math.round(700 - 300 * Math.min(1, off)))
      if (w.band) o.t.setAttribute('x', w.c + w.R * Math.sin(a))
      o.t.setAttribute('y', w.m + (w.band ? 0 : w.R * Math.sin(a)) + 0.35 * s)
    })
  }
  function turn(to) {
    var from = wheels.map(function (w) { return w.by }), goal = wheels.map(function (w) { return to === null ? 0 : -w.words[to].a })
    var still = !matchMedia('(min-width:68.01rem) and (hover:hover) and (prefers-reduced-motion:no-preference)').matches
    var t0 = performance.now(), me = last = {}
    wheels.forEach(function (w) {
      w.g.classList.toggle('open', to === null)
      w.g.classList.toggle('set', to !== null)
      w.words.forEach(function (o, i) { o.t.classList.toggle('on', i === to) })
    })
    function step(now) {
      if (last !== me) return
      var k = still ? 1 : Math.min(1, Math.max(0, (now - t0) / 430)), e = 1 - Math.pow(1 - k, 3)
      wheels.forEach(function (w, i) { put(w, from[i] + (goal[i] - from[i]) * e) })
      if (k < 1) requestAnimationFrame(step)
    }
    step(t0)
  }
  function set(to) {
    var back = then.dataset.from
    turn(to)
    q.hidden = ask.hidden = to !== null
    done.hidden = to === null
    then.textContent = to === null ? '' : SAY[to]
    if (to === null) ask.querySelector('[data-to="' + back + '"]').focus({ preventScroll: true })
    else { then.dataset.from = to; $('undo').focus({ preventScroll: true }) }
  }
  ask.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) set(+b.dataset.to) })
  $('undo').addEventListener('click', function () { set(null) })
  scene.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !done.hidden) set(null) })
})()
