(function () {
  const $ = (id) => document.getElementById(id), scene = $('scene'), typed = $('typed'), yes = $('yes'), undo = $('undo'), then = $('then')
  const word = 'Yes', still = matchMedia('(max-width:68rem),(hover:none),(prefers-reduced-motion:reduce)')
  let n = 0, timer = 0, over = false
  function show(k) {
    n = k
    typed.textContent = word.slice(0, k)
    const done = k === word.length
    if (k && scene.contains(document.activeElement) && document.activeElement !== scene) scene.focus({ preventScroll: true })
    yes.hidden = k > 0
    undo.hidden = !done
    then.textContent = done ? 'It goes out to your channel now.' : 'The last word is yours.'
    scene.dataset.typed = word.slice(0, k)
  }
  // the word is set, or taken back, a letter at once and the next two after 230 ms each; at once on a phone
  function go(to) {
    clearTimeout(timer)
    const end = () => (to ? undo : yes).focus({ preventScroll: true })
    if (still.matches) { show(to); return end() }
    const next = () => { show(n + Math.sign(to - n)); if (n === to) end(); else timer = setTimeout(next, 230) }
    next()
  }
  yes.addEventListener('click', () => go(3))
  undo.addEventListener('click', () => go(0))
  // y, e, s on the keys do the same, while the scene has the focus or the mouse is over it
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || !(over || scene.contains(document.activeElement))) return
    const back = e.key === 'Backspace' && n > 0
    if (back || e.key.toLowerCase() === word[n]?.toLowerCase()) { e.preventDefault(); clearTimeout(timer); show(n + (back ? -1 : 1)); if (n === 3) undo.focus({ preventScroll: true }); if (!n) yes.focus({ preventScroll: true }) }
    else if (e.key === 'Escape' && n) go(0)
  })
  // The caret answers a mouse that really moves over the line. A page scrolled under a still mouse sends the same place on the screen again.
  let sx = null, sy = null
  function near(e, on) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved) { over = on; scene.classList.toggle('near', on) }
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))
})()
