(function () {
  const outline = /*outline*/, ease = /*ease*/, T = /*time*/, H = /*hero*/
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then'), edge = $('edge')
  const moves = matchMedia('(min-width:68.01rem) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let at = 1, turn = 0, sx = null, sy = null, over = false
  // at is the depth of the waves: 1 waits, 0 is a true circle
  function put(d) { at = d; edge.setAttribute('d', outline([[0, 0]], H.r, H.amp, H.n, d, 4)) }
  const still = () => { delete scene.dataset.move }
  function draw(to, ms) {
    const from = at; let t0 = 0
    scene.dataset.move = to ? 'back' : 'in'
    const step = (now) => {
      t0 = t0 || now - 16 // the first picture already shows a change
      const x = (now - t0) / ms
      if (x >= 1) { put(to); still(); return }
      put(from + (to - from) * ease(x)); turn = requestAnimationFrame(step)
    }
    turn = requestAnimationFrame(step)
  }
  function set(said, keys) {
    if ((scene.dataset.said === 'yes') === said) return // a second press asks for what is already so
    cancelAnimationFrame(turn)
    delete scene.dataset.hover
    scene.dataset.said = said ? 'yes' : 'no'
    then.textContent = said ? '/*then*/' : ''
    if (said) yes.setAttribute('aria-disabled', 'true')
    else { yes.removeAttribute('aria-disabled'); if (document.activeElement === undo) yes.focus({ preventScroll: true }) }
    undo.hidden = !said
    if (keys || !moves.matches) { still(); put(said ? 0 : 1) } else draw(said ? 0 : 1, said ? T.yes : T.undo)
  }
  yes.addEventListener('click', (e) => set(true, e.detail === 0))
  undo.addEventListener('click', (e) => set(false, e.detail === 0))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && (over || scene.contains(document.activeElement))) set(false, true)
  })
  // The shape answers a mouse that really moves. A page scrolled under a still mouse sends the same place on the screen again.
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
