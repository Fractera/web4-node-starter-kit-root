(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), ask = $('ask'), then = $('then')
  const AFTER = 'The post goes out to your channel now.'
  let on = false, timer = 0
  const still = () => matchMedia('(max-width:68rem),(hover:none),(prefers-reduced-motion:reduce)').matches
  function set(next) {
    if (on === next) return
    on = next
    clearTimeout(timer)
    const mine = scene.contains(document.activeElement)
    scene.classList.remove('near')
    scene.classList.toggle('done', on)
    // the words change when the stroke has reached the top, or is back in its corner
    const words = () => {
      then.textContent = on ? AFTER : ''
      ask.hidden = on
      yes.hidden = on
      undo.hidden = !on
      if (mine) (on ? undo : yes).focus({ preventScroll: true })
    }
    if (still()) words(); else timer = setTimeout(words, 600)
  }
  yes.addEventListener('click', () => set(true))
  undo.addEventListener('click', () => set(false))
  scene.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false) })
  // The long stroke starts a little for a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place again.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) scene.classList.toggle('near', over)
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
