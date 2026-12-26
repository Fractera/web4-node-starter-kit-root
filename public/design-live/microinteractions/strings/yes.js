(function () {
  const bend = /*bend*/, swing = /*swing*/, T = /*time*/
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then')
  const live = [...scene.querySelectorAll('.is-held')].map((e) => { const n = e.getAttribute('d').match(/-?[\d.]+/g).map(Number); return { e, x1: n[0], y: n[1], px: n[2], pull: n[3] - n[1], x2: n[4] } })
  const moves = matchMedia('(min-width:68.01rem) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let at = 1, round = 0, turn = 0, sx = null, sy = null, over = false
  // at is the share of the whole pull, round is how much of the corner has gone
  function put(a, r) { at = a; round = r; for (const s of live) s.e.setAttribute('d', bend(s.x1, s.y, s.x2, s.px, a * s.pull, r)) }
  const phase = (name) => { if (name) scene.dataset.move = name; else delete scene.dataset.move }
  function letGo(shown) {
    const t0 = performance.now(), from = at, was = round, wait = shown ? T.fade : 0
    phase(shown ? 'hold' : 'rise')
    const step = () => {
      const s = performance.now() - t0 - wait
      if (s >= T.half * T.halves) { put(0, 1); phase(''); return }
      if (s >= 0) { const [a, r] = swing(s, T.half, T.share, T.halves); put(from * a, Math.max(was, r)); phase(s < T.half / 2 ? 'rise' : 'swing') }
      turn = requestAnimationFrame(step)
    }
    turn = requestAnimationFrame(step)
  }
  function pull() {
    const t0 = performance.now(), from = at, was = round
    phase('pull')
    const step = () => {
      const s = Math.max(0, performance.now() - t0 - T.clear) / T.pull
      if (s >= 1) { put(1, 0); phase(''); return }
      const k = s * s * (3 - 2 * s)
      put(from + (1 - from) * k, was * (1 - k))
      turn = requestAnimationFrame(step)
    }
    turn = requestAnimationFrame(step)
  }
  function set(said, keys) {
    if ((scene.dataset.said === 'yes') === said) return // a second press asks for what is already so
    cancelAnimationFrame(turn)
    const shown = scene.dataset.move !== 'pull'
    delete scene.dataset.hover
    scene.dataset.said = said ? 'yes' : 'no'
    then.textContent = said ? '/*then*/' : ''
    if (said) yes.setAttribute('aria-disabled', 'true')
    else { yes.removeAttribute('aria-disabled'); if (document.activeElement === undo) yes.focus({ preventScroll: true }) }
    undo.hidden = !said
    if (keys || !moves.matches) { phase(''); put(said ? 0 : 1, said ? 1 : 0) } else if (said) letGo(shown)
    else pull()
  }
  yes.addEventListener('click', (e) => set(true, e.detail === 0))
  undo.addEventListener('click', (e) => set(false, e.detail === 0))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && (over || scene.contains(document.activeElement))) set(false, true)
  })
  // The peg takes a firmer hold under a mouse that really moves. A page scrolled under a still mouse sends the same place on the screen again.
  function mouse(e, inside) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (first || !moved) return
    over = inside
    if (over && scene.dataset.said === 'no') scene.dataset.hover = ''
    else delete scene.dataset.hover
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => mouse(e, false))
})()
