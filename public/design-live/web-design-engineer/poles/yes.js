(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), ask = $('ask'), then = $('then')
  let timer = 0
  // the pole travels only after a press, never because the window has changed its size
  function set(open) {
    scene.classList.add('moving'); clearTimeout(timer); timer = setTimeout(() => scene.classList.remove('moving'), 800)
    scene.classList.remove('near')
    scene.dataset.open = open ? 'yes' : 'no'
    yes.hidden = ask.hidden = open
    undo.hidden = !open
    then.textContent = open ? 'It goes out to your channel now.' : ''
    ;(open ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', () => set(true))
  undo.addEventListener('click', () => set(false))
  scene.addEventListener('keydown', (e) => { if (e.key === 'Escape' && scene.dataset.open === 'yes') set(false) })
  // The barrier answers a mouse that really moves over its counterweight. A page scrolled under a still mouse sends the same place on the screen again.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) scene.classList.toggle('near', over && scene.dataset.open === 'no')
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, e.target === yes) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
