(function () {
  const part = document.getElementById('open'), all = [...part.querySelectorAll('.seeds button')]
  for (const b of all) b.addEventListener('click', () => { part.dataset.seed = b.value; for (const q of all) q.setAttribute('aria-pressed', q === b) })
})()
