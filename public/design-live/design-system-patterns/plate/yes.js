(function () {
  const scene = document.getElementById('scene'), yes = document.getElementById('yes'), undo = document.getElementById('undo'), then = document.getElementById('then')
  const BEFORE = 'It stays shut until your yes.', AFTER = 'It opens on your own domain now.'
  then.textContent = BEFORE
  function set(on) {
    if (scene.classList.contains('done') === on) return
    scene.classList.toggle('done', on)
    scene.classList.remove('near')
    then.textContent = on ? AFTER : BEFORE
    yes.hidden = on
    undo.hidden = !on
    ;(on ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', () => set(true))
  undo.addEventListener('click', () => set(false))
  scene.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false) })
  // The sheet peeps out for a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place on the screen again.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) scene.classList.toggle('near', over)
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
