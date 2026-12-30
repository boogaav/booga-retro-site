// The demonstration only uses the three campaign photographs.
const stage = document.querySelector('.milano')
const control = document.querySelector('#motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

async function prepare() {
  if (reduced.matches || !CSS.supports('mask-position', '0 100%')) return
  const photos = [...stage.querySelectorAll('img')]
  const stencil = new Image()
  stencil.src = new URL('./images/casting.svg', import.meta.url).href
  for (const img of photos) if (img.dataset.src) img.src = img.dataset.src
  try {
    await Promise.all([...photos, stencil].map((img) => img.decode()))
  } catch {
    // The first portrait is a complete, usable hero on its own.
    return
  }
  stage.classList.add('ready')
  control.hidden = false
  reduced.removeEventListener('change', prepare)
}
control.addEventListener('click', () => {
  const paused = stage.classList.toggle('paused')
  control.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation')
})
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    stage.classList.toggle('offscreen', !entry.isIntersecting)
  }).observe(document.querySelector('.campaign'))
}
function startHero() {
  reduced.addEventListener('change', prepare)
  prepare()
}
if (location.pathname.includes('/look/')) {
  // Give the linked outfit priority on cellular connections.
  document.querySelector('#room').addEventListener('close', startHero, { once: true })
} else startHero()
