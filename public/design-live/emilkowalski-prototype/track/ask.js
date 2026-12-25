(function () {
  // ---- one control, three ways to say yes. The stage is re-mounted by the picker, so everything listens on the stage itself.
  const stage = document.getElementById('stage')
  const FULL = /*hold*/900
  const still = matchMedia('(max-width:68rem),(hover:none),(prefers-reduced-motion:reduce)')
  const $ = (s) => stage.querySelector(s)
  const scene = document.getElementById('scene'), NEAR = 10
  let drag = null, hold = null

  // The waiting thumb answers a mouse that really moves over the scene. A page scrolled under a still mouse sends pointer events too, with the
  // same place on the screen: they change nothing. Nothing changes either while the thumb is held.
  let sx = null, sy = null
  function near(e, over) {
    const first = sx === null, moved = e.screenX !== sx || e.screenY !== sy
    sx = e.screenX; sy = e.screenY
    if (!first && moved && !drag && !hold) scene.classList.toggle('near', over && !still.matches)
  }
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') near(e, scene.contains(e.target)) }, { passive: true })
  document.documentElement.addEventListener('mouseleave', (e) => near(e, false))

  function place(s) { const th = $('.th'); if (th) th.style.setProperty('--s', s) }
  function ring(t) { const th = $('.hold'); if (th) th.style.setProperty('--t', t) }
  function given() { return !!$('.th.given') }

  function set(yes, focus) {
    const th = $('.th'), range = $('input'), undo = $('.undo')
    th.classList.toggle('given', yes)
    th.classList.remove('drag')
    place(yes ? 1 : 0)
    ring(0)
    if (range) { range.value = yes ? 100 : 0; range.setAttribute('aria-valuetext', yes ? 'done' : 'asked') }
    else yes ? th.setAttribute('aria-disabled', 'true') : th.removeAttribute('aria-disabled')
    $('.ask').classList.toggle('gone', yes)
    $('.then').textContent = yes ? 'The recipe goes out to your channel now.' : ''
    undo.hidden = !yes
    if (focus) (yes ? undo : range || th).focus({ preventScroll: true })
  }

  // Slide: the thumb follows the hand; let go before the end and it goes back
  function way() { const th = $('.th'), tk = $('.tk'); return Math.min($('.row').clientWidth, tk.offsetLeft + tk.offsetWidth) - th.offsetTop - th.offsetLeft - th.offsetWidth }
  function slid() { return Math.min(1, Math.max(0, (drag.x - drag.from + drag.near) / drag.way)) }
  // Hold: the ring closes while the press lasts; on a phone it closes in eight steps
  function press(by) {
    if (hold || given()) return
    const t0 = performance.now(), me = hold = { by }
    ;(function step(now) {
      if (hold !== me) return
      const t = Math.min(1, Math.max(0, (now - t0) / FULL))
      ring(still.matches ? Math.floor(t * 8) / 8 : t)
      if (t < 1) return requestAnimationFrame(step)
      hold = { by, over: true }
      set(true)
    })(t0)
  }
  function release() {
    if (!hold) return
    const over = hold.over
    hold = null
    // The hand has let go: only now the focus may move, or the same key would press «Undo»
    if (over) $('.undo').focus({ preventScroll: true })
    else ring(0)
  }

  stage.addEventListener('pointerdown', (e) => {
    if (e.button || !e.isPrimary) return
    const th = e.target.closest('.th')
    if (!th || given()) return
    if (th.classList.contains('slide')) {
      e.preventDefault()
      th.setPointerCapture(e.pointerId)
      // The thumb is taken where it stands, a little to the right when the mouse had called it
      drag = { from: e.clientX, x: e.clientX, way: way(), near: scene.classList.contains('near') && !still.matches ? NEAR : 0 }
      th.classList.add('drag')
      place(slid())
    } else if (th.classList.contains('hold')) { th.setPointerCapture(e.pointerId); press('hand') }
  })
  stage.addEventListener('pointermove', (e) => { if (drag) { drag.x = e.clientX; place(slid()) } })
  stage.addEventListener('pointerup', () => {
    if (drag) { const s = slid(); drag = null; set(s > 0.92) }
    if (hold && hold.by === 'hand') release()
  })
  stage.addEventListener('pointercancel', () => {
    if (drag) { drag = null; set(false) }
    if (hold && hold.by === 'hand') release()
  })
  stage.addEventListener('contextmenu', (e) => { if (e.target.closest('.th')) e.preventDefault() })
  stage.addEventListener('click', (e) => {
    if (e.target.closest('.undo')) set(false, true)
    else if (e.target.closest('.tap') && !given()) set(true, true)
  })
  stage.addEventListener('input', (e) => {
    const v = +e.target.value / 100
    if (v === 1 && !given()) set(true)
    else if (v < 1) { if (given()) { set(false); e.target.value = v * 100 } place(v) }
  })
  stage.addEventListener('focusout', () => { if (hold && hold.by === 'key') { hold = null; ring(0) } if ($('input') && !drag && !given()) set(false) })
  stage.addEventListener('keydown', (e) => {
    const key = e.key === 'Enter' || e.key === ' '
    if (key && e.repeat) return e.preventDefault()
    if (key && e.target.closest('.hold')) { e.preventDefault(); press('key') }
    if (e.key === 'Escape') { if (hold) { hold = null; ring(0) } else if (given()) set(false, true); else if ($('input')) set(false) }
  })
  stage.addEventListener('keyup', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && hold && hold.by === 'key') { e.preventDefault(); release() }
  })

  // ---- the picker: the reference wiring of PICKER.md. Left as it is but for the lines marked «here».
  const variants = [stage.innerHTML].concat([...document.querySelectorAll('template[data-variant]')].map((t) => t.innerHTML)).map((html) => () => html) // here: the first version already stands in the page
  const picker = document.querySelector('.proto-picker');
  const highlight = picker.querySelector('.proto-picker-highlight');
  const items = [...picker.querySelectorAll('.proto-picker-item:not(.proto-picker-replay)')];
  const replay = picker.querySelector('.proto-picker-replay');
  let current = 0;

  function moveHighlight() {
    const el = items[current];
    highlight.style.width = el.offsetWidth + 'px';
    highlight.style.transform = `translateX(${el.offsetLeft}px)`;
  }

  function mount(i) {
    const held = stage.contains(document.activeElement); // here: the focus stays on the control
    drag = hold = null; // here
    stage.innerHTML = '';
    // Clear first, render next frame, so entrance animations re-run.
    requestAnimationFrame(() => { stage.innerHTML = variants[i](); if (held) stage.querySelector('input,.th').focus({ preventScroll: true }) });
  }

  function setActive(i, first) {
    if (i < 0 || i >= variants.length) return;
    current = i;
    items.forEach((el, j) => {
      el.toggleAttribute('data-active', j === i);
      if (j === i) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
    moveHighlight();
    if (first && !i) return // here: nothing to mount, nothing to write into the address
    try { // here: a page opened from a file may refuse
      const url = new URL(location);
      url.searchParams.set('v', i + 1);
      history.replaceState(null, '', url);
    } catch (e) {}
    mount(i);
  }

  items.forEach((el, i) => el.addEventListener('click', () => setActive(i)));
  replay?.addEventListener('click', () => mount(current));
  window.addEventListener('resize', moveHighlight);
  document.fonts?.ready.then(moveHighlight) // here

  document.addEventListener('keydown', (e) => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const num = parseInt(e.key, 10);
    if (num >= 1 && num <= variants.length) setActive(num - 1);
    else if (e.key === 'ArrowRight') setActive((current + 1) % variants.length);
    else if (e.key === 'ArrowLeft') setActive((current - 1 + variants.length) % variants.length);
    else if (e.key === 'r' || e.key === 'R') mount(current);
  });

  const requested = parseInt(new URLSearchParams(location.search).get('v'), 10);
  setActive(requested >= 1 && requested <= variants.length ? requested - 1 : 0, true);
  // Enable the slide only after first paint, so load doesn't animate.
  requestAnimationFrame(() => requestAnimationFrame(() => picker.setAttribute('data-ready', '')));
})()
