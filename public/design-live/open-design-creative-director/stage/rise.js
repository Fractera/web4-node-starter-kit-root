(function () {
  var $ = function (id) { return document.getElementById(id) }
  var scene = $('scene'), ask = $('ask'), yes = $('yes'), undo = $('undo'), then = $('then')
  // The curtain itself is moved by the style: this only says whether it is up, and what happens now.
  var behind = scene.querySelectorAll('.behind')
  function raise(up) {
    behind.forEach(function (g) { up ? g.removeAttribute('aria-hidden') : g.setAttribute('aria-hidden', 'true') })
    scene.classList.toggle('up', up)
    ask.hidden = yes.hidden = up
    then.hidden = undo.hidden = !up
    then.textContent = up ? 'From now on your customers see these hours on your shop’s page.' : ''
    ;(up ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', function () { raise(true) })
  undo.addEventListener('click', function () { raise(false) })
  scene.addEventListener('keydown', function (e) { if (e.key === 'Escape' && scene.classList.contains('up')) raise(false) })

  // The six jobs: a curtain goes up when the mouse itself moves onto its stage. When the page scrolls under a mouse that stands still the
  // browser sends pointer events too, with the same place on the screen: they change nothing, neither up nor down.
  var six = document.querySelector('.six'), x = null, y = null, over = null
  function lift(st) {
    if (st === over) return
    if (over) over.classList.remove('lift')
    if (st) st.classList.add('lift')
    over = st
  }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return
    var first = x === null, moved = e.screenX !== x || e.screenY !== y
    x = e.screenX; y = e.screenY
    if (first || !moved) return
    var st = e.target.closest ? e.target.closest('.st') : null
    lift(st && six.contains(st) ? st : null)
  }, { passive: true })
  document.documentElement.addEventListener('mouseleave', function (e) { if (e.screenX !== x || e.screenY !== y) lift(null) })
})()
