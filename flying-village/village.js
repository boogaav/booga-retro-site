import { hearings } from './hearings.js'

const $ = (selector, root = document) => root.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const arrow = '<svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>'
const mast = $('#mast')
const menu = $('#menu')
function setMenu(open) {
  mast.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu')
}
menu.onclick = () => setMenu(!mast.classList.contains('open'))
document.addEventListener('click',e => {
  if (!menu.contains(e.target)) setMenu(false)
})
mast.addEventListener('focusout',e => {
  if (!mast.contains(e.relatedTarget)) setMenu(false)
})
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && mast.classList.contains('open')) {setMenu(false); menu.focus()}
})
const navigation = all('#nav a[href^="#"]').map(link => [link,$(link.hash)])
function scrollState() {
  mast.classList.toggle('solid',scrollY > 38)
  for (const [link, section] of navigation) {
    const box = section.getBoundingClientRect()
    if (box.top <= 120 && box.bottom > 120) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll',scrollState,{passive:true})
scrollState()

// A single set of captions and file names serves both the tour and the
// full-screen gallery. The source paper remains a separate document.
const views = [
  ['arrival', 'The flying mountain', 'A mountain of terraced homes floats above a coastal inlet.'],
  ['core', 'Inside the mountain', 'A cutaway reveals rows of separate helium cells behind the inhabited slopes.'],
  ['terraces', 'The terraces', 'A planted path winds past timber homes on the outside of the shell.'],
  ['cabin', 'A private cabin', 'A bed and folding desk face the islands through a wide window.'],
  ['port', 'A port on Earth', 'Residents cross a bridge from a hillside port to the lowest terrace.'],
  ['volume', 'The archipelago', 'Cabin lights glow as the village passes over a chain of islands at dusk.']
]
const chapters = all('#chapters details')
const scene = $('#scene')
const enlarge = $('#enlarge')
for (const story of chapters) {
  story.addEventListener('toggle', () => {
    if (!story.open) return
    const [id, title, alt] = views.find(view => view[0] === story.dataset.scene)
    scene.src = '/flying-village/art/'+id+'.webp'
    scene.alt = alt
    enlarge.dataset.image = id
    enlarge.setAttribute('aria-label','Enlarge view — '+title)
    for (const other of chapters) if (other !== story) other.open = false
  })
}
const viewer = $('#viewer')
const fullImage = $('#full-image')
let currentView = 0
function showView(index) {
  currentView = (index + views.length) % views.length
  const [id, title, alt] = views[currentView]
  fullImage.src = '/flying-village/art/'+id+'.webp'
  fullImage.alt = alt
  const count = n => String(n).padStart(2,'0')
  $('#caption').textContent = count(currentView+1)+' / '+count(views.length)+'  ·  '+title
}
all('.view').forEach(btn => btn.onclick = () => {
  showView(views.findIndex(([id])=>id===btn.dataset.image))
  viewer.showModal()
})
$('#previous').onclick = () => showView(currentView - 1)
$('#next').onclick = () => showView(currentView + 1)
viewer.addEventListener('keydown',e => {
  if (['ArrowLeft','ArrowRight'].includes(e.key)) {
    e.preventDefault()
    showView(currentView + (e.key === 'ArrowLeft' ? -1 : 1))
  }
})
// Only a single-finger, predominantly horizontal swipe changes the view.
// Leave pinch zoom and vertical gestures with the browser.
let start
viewer.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null
}, {passive:true})
viewer.addEventListener('touchcancel', () => { start = null })
viewer.addEventListener('touchend',e => {
  if (!start || window.visualViewport?.scale > 1) return
  const end = e.changedTouches[0]
  const dx = end.clientX - start.clientX
  const dy = end.clientY - start.clientY
  start = null
  if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5) {
    showView(currentView + (dx<0 ? 1 : -1))
  }
},{passive:true})
viewer.onclick = e => { if(e.target === viewer) viewer.close() }

// The only HTML interpolated below is the reviewed local dataset. No visitor
// input is collected, and results never enter the participant or signature API.
const cases = $('.cases')
const hearing = $('#hearing')
const decisions = hearings.map(()=>null)
let active = 0
cases.innerHTML = hearings.map((entry,i) => `<button data-case="${i}" aria-controls="hearing">${entry.name}</button>`).join('')
function showHearing(index) {
  active = index
  $('#worksheet').href = '/flying-village/workshop.html?case='+hearings[index].name.toLowerCase()
  all('.cases button').forEach((btn,i) => btn.setAttribute('aria-pressed',String(i === index)))
  const {title,brief,advice,questions} = hearings[index]
  hearing.innerHTML = `
    <div>
      <h3>${title}</h3><p>${brief}</p>
      <p class="label">AI proposal</p><blockquote>“${advice}”</blockquote>
    </div>
    <div>
      <div class="questions">
      <p class="label">Question the adviser</p>
      ${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
      </div><div class="motions"></div>
    </div>`
  renderChoice(false)
}
function renderChoice(focus) {
  const {motions,article,link,review} = hearings[active]
  const motion = motions[decisions[active]]
  const panel = $('.motions',hearing)
  hearing.classList.toggle('decided',Boolean(motion))
  $('.counter',hearing)?.remove()
  if (!motion) {
    panel.innerHTML = `<p class="label" tabindex="-1">Choose your motion</p>` +
      motions.map(([name],i)=>`<button class="motion" data-vote="${i}">${name} ${arrow}</button>`).join('')
  } else {
    const [name,title,impact,role,quote] = motion
    const next = hearings[(active+1)%hearings.length].name
    const nextPlan = decisions[active] === 0 ? 1 : 0
    const compare = `<p class="label">A second plan</p>
        <strong>${motions[nextPlan][0]}</strong>
        <p>${motions[nextPlan][2]}</p>
        <button class="action" data-vote="${nextPlan}">Try this plan ${arrow}</button>`
    hearing.firstElementChild.insertAdjacentHTML('beforeend', `<div class="counter">${compare}</div>`)
    panel.innerHTML = `
      <div class="outcome">
        <p class="label">Your motion</p><p>${name}</p>
        <h3 tabindex="-1">${title}</h3><p>${impact}</p>
        <blockquote>“${quote}”</blockquote><p>— ${role}</p>
        <p class="label">Who can intervene?</p>
        <p>${review}</p>
        <a class="text-link" href="/flying-village/paper/#${link}">Read Article ${article} ↗</a>
        <div class="comparison">${compare}</div>
        <div class="actions"><button class="action" data-replay>Change motion</button>
        <button class="action" data-next>Try ${next.toLowerCase()} ${arrow}</button></div>
      </div>`
  }
  if (focus) {
    const heading = $('[tabindex]',panel)
    heading.focus({preventScroll:true})
    const target = matchMedia('(min-width:801px)').matches ? hearing : panel
    target.scrollIntoView({block:'start'})
  }
}
cases.addEventListener('click',e => {
  const btn = e.target.closest('button[data-case]')
  if (btn) showHearing(Number(btn.dataset.case))
})
hearing.addEventListener('click',e => {
  const btn = e.target.closest('button')
  if (!btn) return
  if (btn.hasAttribute('data-next')) {
    showHearing((active+1)%hearings.length)
    $('.cases button[aria-pressed="true"]').focus({preventScroll:true})
    cases.scrollIntoView({block:'start'})
    return
  }
  decisions[active] = btn.hasAttribute('data-replay') ? null : Number(btn.dataset.vote)
  renderChoice(true)
})
showHearing(0)
