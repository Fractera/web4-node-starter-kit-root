(function () {
  var $ = function (id) { return document.getElementById(id) }
  var scene = $('scene'), yes = $('yes'), undo = $('undo'), ask = $('ask'), done = $('done'), then = $('then')
  var AFTER = 'They go on your shop page now. Nothing else changes.'
  function set(off) {
    // The style does the rest: the part comes off its two bridges and lies free, or hangs again.
    scene.classList.toggle('off', off)
    yes.disabled = off
    ask.hidden = off
    done.hidden = !off
    then.textContent = off ? AFTER : ''
    ;(off ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', function () { set(true) })
  undo.addEventListener('click', function () { set(false) })
  scene.addEventListener('keydown', function (e) { if (e.key === 'Escape' && yes.disabled) set(false) })
})()
