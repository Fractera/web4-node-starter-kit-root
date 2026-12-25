(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), ask = $('ask'), then = $('then'), seats = [...scene.querySelectorAll('.seat')]
  const phone = () => matchMedia('(max-width:699px)').matches
  let pick = 0, gone = false, timer = 0
  // the chairs travel only when a person has moved them, never because the window has changed its size
  function travel() { scene.classList.add('moving'); clearTimeout(timer); timer = setTimeout(() => scene.classList.remove('moving'), 700) }
  function show() {
    scene.dataset.pick = pick
    seats.forEach((s, i) => { s.setAttribute('aria-pressed', String(pick === i + 1)); s.disabled = gone; s.classList.remove('near') })
    ask.hidden = pick > 0
    then.textContent = gone ? 'It goes out to your channel now.' : pick ? 'After your yes, this draft goes out to your channel.' : ''
    yes.hidden = !pick || gone
    undo.hidden = !pick
  }
  seats.forEach((s, i) => s.addEventListener('click', () => { travel(); pick = i + 1; show() }))
  yes.addEventListener('click', () => { gone = true; show(); undo.focus({ preventScroll: true }) })
  function back() { const last = pick; if (!last) return; const mine = scene.contains(document.activeElement); travel(); pick = 0; gone = false; show(); if (mine) seats[last - 1].focus({ preventScroll: true }) }
  undo.addEventListener('click', back)
  scene.addEventListener('keydown', (e) => { if (e.key === 'Escape') back() })
  // on a phone only one chair has room in front, so the middle one stands there from the start, with its «Yes»
  if (phone()) { pick = 2; show() }
  // A chair answers a mouse that really moves over it. A page scrolled under a still mouse sends the same place on the screen again.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) seats.forEach((s) => s.classList.toggle('near', s === over))
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, e.target.closest?.('.seat')) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, null))
})()
