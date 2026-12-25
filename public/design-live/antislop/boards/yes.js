(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then'), left = $('left'), right = $('right')
  const HOME = 3 // three other holes stand to the left of its own
  let at = HOME, over = false, sx = null, sy = null
  function tell() { then.textContent = scene.dataset.open === 'yes' ? 'It goes out to your channel now.' : at === HOME ? 'Post it?' : 'Another hole. It stays on top.' }
  function go(to) {
    at = to
    scene.dataset.touched = '' // from now on a movement has a person behind it
    if (at === HOME) delete scene.dataset.at
    else scene.dataset.at = at
    tell()
  }
  function set(open) {
    delete scene.dataset.hand
    scene.dataset.open = open ? 'yes' : 'no'
    go(HOME)
    yes.setAttribute('aria-pressed', open)
    left.hidden = right.hidden = open
    undo.hidden = !open
  }
  const step = (by) => { if (scene.dataset.open === 'no') go((at + by + HOME + 1) % (HOME + 1)) }
  yes.setAttribute('aria-pressed', false)
  yes.addEventListener('click', () => set(scene.dataset.open === 'no'))
  undo.addEventListener('click', () => { set(false); yes.focus({ preventScroll: true }) })
  left.addEventListener('click', () => step(-1))
  right.addEventListener('click', () => step(1))
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !(over || scene.contains(document.activeElement))) return
    if (e.key === 'Escape' && scene.dataset.open === 'yes') { set(false); yes.focus({ preventScroll: true }) }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1) }
  })
  // The piece answers a mouse that really moves over the board. A page scrolled under a still mouse sends the same place on the screen again.
  function mouse(e, inside) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (first || !moved) return
    over = inside
    if (over) scene.dataset.touched = ''
    if (over && scene.dataset.open === 'no' && at === HOME) scene.dataset.hand = ''
    else delete scene.dataset.hand
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => mouse(e, false))
})()
