(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then')
  let sx = null, sy = null, over = false
  function set(gone, keys) {
    // a person is behind it; what the keys do is done at once, without a movement
    scene.dataset.touched = ''
    if (keys) scene.dataset.keys = ''
    else delete scene.dataset.keys
    delete scene.dataset.hand
    scene.dataset.gone = gone ? 'yes' : 'no'
    then.textContent = gone ? 'All five are set now.' : 'Set them all?'
    yes.setAttribute('aria-pressed', gone)
    undo.hidden = !gone
  }
  yes.setAttribute('aria-pressed', false)
  yes.addEventListener('click', (e) => set(scene.dataset.gone === 'no', e.detail === 0))
  undo.addEventListener('click', (e) => { set(false, e.detail === 0); yes.focus({ preventScroll: true }) })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.defaultPrevented || scene.dataset.gone === 'no' || !(over || scene.contains(document.activeElement))) return
    set(false, true); yes.focus({ preventScroll: true })
  })
  // The first plate answers a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place on the screen again.
  function mouse(e, inside) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (first || !moved) return
    over = inside
    if (over && scene.dataset.gone === 'no') { scene.dataset.touched = ''; delete scene.dataset.keys; scene.dataset.hand = '' }
    else delete scene.dataset.hand
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => mouse(e, false))
})()
