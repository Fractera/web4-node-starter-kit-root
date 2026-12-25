(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then')
  const still = matchMedia('(max-width:68rem),(hover:none),(prefers-reduced-motion:reduce)')
  let timer = 0
  // the drop falls in 300 ms, then the layers take the colour from the top down in 600 ms; at once on a phone
  function end(open) {
    scene.classList.remove('falls')
    yes.hidden = open
    undo.hidden = !open
    then.textContent = open ? 'It goes out to your channel now.' : ''
    ;(open ? undo : yes).focus({ preventScroll: true })
  }
  function set(open) {
    clearTimeout(timer)
    scene.classList.remove('near')
    scene.classList.toggle('falls', open)
    if (!open) { undo.hidden = true; then.textContent = '' }
    scene.dataset.open = open ? 'yes' : 'no'
    if (still.matches) end(open)
    else timer = setTimeout(() => end(open), open ? 300 : 600)
  }
  yes.addEventListener('click', () => { if (scene.dataset.open === 'no') set(true) })
  undo.addEventListener('click', () => set(false))
  scene.addEventListener('keydown', (e) => { if (e.key === 'Escape' && scene.dataset.open === 'yes') set(false) })
  // The drop answers a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place on the screen again.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) scene.classList.toggle('near', over && scene.dataset.open === 'no')
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
