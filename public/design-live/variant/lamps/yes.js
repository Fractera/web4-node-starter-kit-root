(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then'), name = $('name')
  const all = [...scene.querySelectorAll('.req')], ids = all.map((p) => p.dataset.for)
  let over = false, sx = null, sy = null
  // one shade at a time, at full size; the address names it, so every variant is a link
  function show(id) {
    scene.dataset.shade = id
    all.forEach((p) => { p.hidden = p.dataset.for !== id })
    if (name) name.textContent = id[0].toUpperCase() + id.slice(1)
  }
  function step(by) {
    const id = ids[(ids.indexOf(scene.dataset.shade) + by + ids.length) % ids.length]
    show(id)
    try { const to = new URL(location.href); to.searchParams.set('__variant', id); history.replaceState(null, '', to) } catch { /* a page opened from a file */ }
  }
  function set(open) {
    scene.classList.remove('near')
    scene.dataset.open = open ? 'yes' : 'no'
    yes.hidden = open
    undo.hidden = !open
    then.textContent = open ? 'It goes out to your channel now.' : ''
    ;(open ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', () => set(true))
  undo.addEventListener('click', () => set(false))
  if (ids.length > 1) {
    const asked = new URLSearchParams(location.search).get('__variant')
    if (ids.includes(asked)) show(asked)
    $('prev').addEventListener('click', () => step(-1))
    $('next').addEventListener('click', () => step(1))
  }
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !(over || scene.contains(document.activeElement))) return
    if (e.key === 'Escape' && scene.dataset.open === 'yes') set(false)
    else if (ids.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1) }
  })
  // The cord answers a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place on the screen again.
  function near(e, inside) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (first || !moved) return
    over = inside
    scene.classList.toggle('near', over && scene.dataset.open === 'no')
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
