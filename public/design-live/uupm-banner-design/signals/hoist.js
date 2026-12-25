(function () {
  var $ = function (id) { return document.getElementById(id) }
  var scene = document.querySelector('[data-scene]'), slip = $('slip'), ask = $('ask'), done = $('done'), then = $('then'), yes = $('yes'), undo = $('undo')
  var AFTER = 'It goes out on Saturday at 9:00. Until then you can take it back.'
  function set(on) {
    var before = slip.getBoundingClientRect()
    scene.classList.toggle('up', on)
    ask.hidden = on
    done.hidden = !on
    then.textContent = on ? AFTER : ''
    // On a computer the flag goes up the line and the slip goes down beside it, once; on a phone both stand in the new place at once.
    if (slip.animate && matchMedia('(min-width:68.01rem) and (hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
      var after = slip.getBoundingClientRect()
      slip.animate([{ transform: 'translateY(' + (before.top - after.top) + 'px)' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,.7,.2,1)' })
    }
    (on ? undo : yes).focus({ preventScroll: true })
  }
  yes.addEventListener('click', function () { set(true) })
  undo.addEventListener('click', function () { set(false) })
  scene.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !done.hidden) set(false) })
})()
