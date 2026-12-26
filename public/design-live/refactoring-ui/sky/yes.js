(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then'), ask = $('ask')
  let sx = null, sy = null, over = false, rest = 0
  function set(said, keys) {
    // a person is behind it; what the keys do is done at once, without a movement
    scene.dataset.touched = ''
    rest = said || keys ? 0 : performance.now() + 450 // it comes down in peace before it pulls again
    if (keys) scene.dataset.keys = ''
    else delete scene.dataset.keys
    delete scene.dataset.hand
    scene.dataset.said = said ? 'yes' : 'no'
    then.textContent = said ? 'It goes to your channel at nine.' : ''
    ask.setAttribute('aria-hidden', said)
    undo.hidden = !said
    ;(said ? undo : yes).focus({ preventScroll: true })
  }
  ask.setAttribute('aria-hidden', false)
  yes.addEventListener('click', (e) => set(true, e.detail === 0))
  undo.addEventListener('click', (e) => set(false, e.detail === 0))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && scene.dataset.said === 'yes' && (over || scene.contains(document.activeElement))) set(false, true)
  })
  // The balloon pulls at its cord under a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place on the screen again.
  function mouse(e, inside) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (first || !moved) return
    over = inside
    if (over && scene.dataset.said === 'no') { if (performance.now() < rest) return; scene.dataset.touched = ''; delete scene.dataset.keys; scene.dataset.hand = '' }
    else delete scene.dataset.hand
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => mouse(e, false))
})()
