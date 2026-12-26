(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then'), word = $('written')
  const here = then.textContent
  let sx = null, sy = null, over = false
  function set(said, keys) {
    // what the keys do is done at once, without a movement
    scene.dataset.touched = ''
    if (keys) scene.dataset.keys = ''
    else delete scene.dataset.keys
    delete scene.dataset.hover
    scene.dataset.said = said ? 'yes' : 'no'
    then.textContent = said ? '/*then*/' : here
    word.setAttribute('aria-hidden', !said)
    yes.hidden = said
    undo.hidden = !said
    ;(said ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', (e) => set(true, e.detail === 0))
  undo.addEventListener('click', (e) => set(false, e.detail === 0))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && scene.dataset.said === 'yes' && (over || scene.contains(document.activeElement))) set(false, true)
  })
  // The line grows under a mouse that really moves over the sheet. A page scrolled under a still mouse sends the same place on the screen again.
  function mouse(e, inside) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (first || !moved) return
    over = inside
    if (over && scene.dataset.said === 'no') { delete scene.dataset.keys; scene.dataset.hover = '' }
    else delete scene.dataset.hover
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => mouse(e, false))
})()
