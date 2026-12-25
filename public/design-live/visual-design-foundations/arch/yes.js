(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), yes = $('yes'), undo = $('undo'), then = $('then'), prop = $('prop')
  const AFTER = 'It goes out to your channel now.'
  let on = false, timer = 0
  const still = () => matchMedia('(max-width:68rem),(hover:none),(prefers-reduced-motion:reduce)').matches
  const ms = (name) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name))
  function set(next) {
    if (on === next) return
    on = next
    clearTimeout(timer)
    const mine = scene.contains(document.activeElement)
    scene.classList.toggle('done', on)
    scene.classList.remove('near')
    if (on) {
      prop.setAttribute('aria-hidden', 'true')
      // the line and «Undo» come when the support is out of the way
      const show = () => { then.textContent = AFTER; undo.hidden = false; yes.disabled = true; undo.focus({ preventScroll: true }) }
      if (still()) show(); else timer = setTimeout(show, ms('--down') + ms('--away'))
    } else {
      then.textContent = ''
      undo.hidden = true
      yes.disabled = false
      prop.removeAttribute('aria-hidden')
      if (mine) yes.focus({ preventScroll: true })
    }
  }
  yes.addEventListener('click', () => set(true))
  undo.addEventListener('click', () => set(false))
  scene.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false) })
  // The stone comes a little lower for a mouse that really moves over the scene. A page scrolled under a still mouse sends the same place on the screen again.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) scene.classList.toggle('near', over)
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
