import { browseCatalog, defaults, fields, shortSeason } from './catalog.js'
import {
  lookLink,
  storyLink,
  invitation,
  xIntent,
  nativePayload,
  socialImage,
} from './social.js?v=reports1'
import { mountActivity, saveInvites } from './activity.js?v=measure1'
import { storeFor } from './stores.js?v=measure1'
import {
  guestHeaders,
  invited,
  recordVisit,
  recordStoreClick,
  pass,
  waiting,
  refreshPass,
  setPass,
  watchPass,
} from './guest.js?v=measure1'
import { portrait } from './portrait.js'
import { productMetrics } from './metrics.js?v=measure1'
const $ = (s) => document.querySelector(s)
const all = (s) => Array.from(document.querySelectorAll(s))
const paths = {
  heart:
    '<path d="M20.8 4.9c-2.4-2.3-6-1.9-8.1.4l-.7.8-.7-.8c-2.2-2.3-5.7-2.7-8.1-.4-2.4 2.4-2.2 6.2.2 8.6L12 22l8.6-8.5c2.4-2.4 2.6-6.2.2-8.6Z" transform="translate(1 0) scale(.92)"/>',
  person: '<circle cx="12" cy="7" r="4.2"/><path d="M3.8 21a8.2 7.2 0 0 1 16.4 0Z"/>',
  upload: '<path d="M12 15V3m-5 5 5-5 5 5M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  back: '<path d="M21 12H3m7 7-7-7 7-7"/>',
  ext: '<path d="M5 19 19 5M5 5h14v14"/>',
  bag: '<path d="M4.5 7.5h15l1 13h-17z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  filter:
    '<path d="M2 7h5m4 0h11M2 17h11m4 0h5"/><circle cx="9" cy="7" r="2.2"/><circle cx="15" cy="17" r="2.2"/>',
  large: '<path fill="currentColor" stroke="none" d="M2 2h9v9H2zm11 0h9v9h-9zM2 13h9v9H2zm11 0h9v9h-9z"/>',
  small:
    '<path fill="currentColor" stroke="none" d="M2 2h5.4v5.4H2zm7.3 0h5.4v5.4H9.3zm7.3 0H22v5.4h-5.4zM2 9.3h5.4v5.4H2zm7.3 0h5.4v5.4H9.3zm7.3 0H22v5.4h-5.4zM2 16.6h5.4V22H2zm7.3 0h5.4V22H9.3zm7.3 0H22V22h-5.4z"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  save: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  gallery:
    '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 18 5-5 3 3 5-6 5 6"/>',
  camera:
    '<path d="M4 6.5h3l2-3h6l2 3h3a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  instagram:
    '<rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5.4" stroke-width="2"/><circle cx="12" cy="12" r="4.5" stroke-width="2"/><circle cx="17.6" cy="6.6" r="1.2" fill="currentColor" stroke="none"/>',
  x: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2 2h6.4l5.1 7.1L19.7 2H22l-7.4 8.6L22.5 22h-6.4l-5.6-7.9L3.7 22H1.4l8-9.3Zm3.2 1.7L17 20.3h2.4L7.5 3.7Z"/>',
  link: '<path d="m10 13.8 4-4M8.4 9l-3 3a5 5 0 0 0 7 7l3-3M8.6 8l3-3a5 5 0 0 1 7 7l-3 3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>',
  share: '<path d="M12 15V2m-4 4 4-4 4 4M7 9H4v12h16V9h-3"/>',
}
const icon = (k) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  paths[k] +
  '</svg>'
all('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
const dlg = $('#room'),
  inside = $('#inside'),
  grid = $('#grid'),
  file = $('#file')
const button = (action, content, cls = 'primary') =>
  '<button class="' + cls + '" data-do="' + action + '">' + content + '</button>'
// Instagram may omit the referrer. A bio or Story link can also opt into this
// layout explicitly. Neither a referrer nor a campaign tag grants any access.
const embeddedInstagram = /\bInstagram\b/i.test(navigator.userAgent)
const instagramVisit =
  invited ||
  embeddedInstagram ||
  /^https:\/\/(?:[a-z0-9-]+\.)*instagram\.com\//i.test(document.referrer) ||
  /^(ig|instagram)$/i.test(new URLSearchParams(location.search).get('utm_source') || '')
const upload = () =>
  button('upload', instagramVisit ? icon('gallery') + 'Choose photo' : icon('upload') + 'Upload photo')
const models = () => button('models', 'Use a model' + icon('arrow'), 'textlink')
const home = location.pathname.startsWith('/prova/') ? '/prova/' : '/'
const host = home === '/prova/' ? 'https://prova-milano.fly.dev' : location.origin
const metrics = productMetrics(host, invited)
const photoURL = (l) => host + '/runway/' + l.id + '.webp'
function shop(look) {
  const { href, heading, description } = storeFor(look)
  return `<a data-store="${look.id}" class="store-link" href="${href.replaceAll('&', '&amp;')}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">
    ${icon('bag')}<span><b>${heading}</b><small>${description}</small></span>${icon('ext')}</a>`
}
const seeLook = (l) =>
  shop(l) +
  (l.brand === 'Mango'
    ? ''
    : `<a class="under official" target="_blank" rel="noopener noreferrer" href="${l.source}">View runway collection ${icon('ext')}</a>`)
const find = (id) => looks.find((l) => l.id === id)
const people = [
  { id: 'sofia', name: 'Sofia', demo: 'p23' },
  { id: 'luca', name: 'Luca', demo: 'b27' },
]
const startActions = () =>
  upload() + (instagramVisit ? button('sample', 'See example' + icon('arrow'), 'textlink') : models())
if (instagramVisit) {
  $('.campaign .lead').textContent = 'Your first look is free. No sign-up needed.'
  $('#actions').innerHTML = startActions()
  $('[data-do="sample"]').disabled = true
}
const pageSize = 24
let looks = [],
  photo = null,
  current = null,
  filters = Object.fromEntries(new URLSearchParams(location.search)),
  previousFilters = {},
  limit = pageSize,
  savedOnly = false,
  compact = false,
  active = null,
  timer
let accountId = null,
  saved = new Set()
const results = new Map()
try {
  saved = new Set(JSON.parse(localStorage.getItem('prova-saved') || '[]'))
} catch {}
const guestSaved = saved
function syncSaved() {
  const user = window.BoogaAccount?.user
  const switched = accountId && user?.id !== accountId
  accountId = user?.id || null
  saved = user ? new Set(user.saved || []) : guestSaved
  if (switched) {
    if (dlg.open) close()
    pendingPhoto = null
    clearPhoto()
    syncPhoto()
  }
  if (!looks.length) return
  if (savedOnly) collection()
  else liked()
  all('[data-save]').forEach((b) => {
    const id = b.dataset.save
    b.setAttribute('aria-pressed', saved.has(id))
    b.setAttribute('aria-label', (saved.has(id) ? 'Unsave ' : 'Save ') + label(find(id)))
  })
}
window.addEventListener('booga:account', syncSaved)
const notice = (text) => {
  let el = $('#toast')
  ;(dlg.open ? dlg : document.body).append(el)
  el.textContent = text
  el.hidden = false
  clearTimeout(timer)
  timer = setTimeout(() => (el.hidden = true), 4000)
}
const label = (l) => l.brand + ' · Look ' + l.number + ' · ' + shortSeason(l) + ' · ' + l.gender
function heart(l) {
  const has = saved.has(l.id)
  return (
    '<button class="love" data-save="' +
    l.id +
    '" aria-label="' +
    (has ? 'Unsave ' : 'Save ') +
    label(l) +
    '" aria-pressed="' +
    has +
    '">' +
    icon('heart') +
    '</button>'
  )
}
function liked() {
  $('#saved').setAttribute('aria-pressed', savedOnly)
  $('.badge').textContent = saved.size
  $('.badge').hidden = !saved.size
}
const selects = { country: $('#country'), brand: $('#brand'), collection: $('#season') }
function changeFilters(selection) {
  limit = pageSize
  filters = selection
  collection()
}
function collection() {
  liked()
  const pool = savedOnly ? looks.filter((l) => saved.has(l.id)) : looks
  const view = browseCatalog(pool, filters)
  const filtered = view.matches
  filters = view.filters
  const activeFilters = Object.values(filters)
  if (location.pathname === home && !savedOnly) {
    const search = new URLSearchParams(filters)
    if (instagramVisit) search.set('utm_source', 'instagram')
    const query = search.toString()
    history.replaceState(null, '', query ? home + '?' + query : home)
  }
  $('#title').textContent = savedOnly ? 'Saved looks' : 'Runway looks'
  $('#count').textContent = filtered.length
  $('#count').setAttribute('aria-label', filtered.length + (filtered.length === 1 ? ' look' : ' looks'))
  $('#summary').hidden = !activeFilters.length
  $('#selection').textContent = activeFilters.join('  ·  ')
  for (const key of fields) {
    const el = selects[key]
    el.replaceChildren(new Option(defaults[key], ''), ...view.options[key].map((v) => new Option(v, v)))
    el.value = filters[key] || ''
    el.disabled = !pool.length
    el.closest('label').classList.toggle('selected', !!el.value)
    $('#' + el.id + 'Label').textContent = el.value || defaults[key]
  }
  all('[data-type]').forEach((el) => {
    el.setAttribute('aria-pressed', el.dataset.type === (filters.gender || 'All'))
    el.disabled = el.dataset.type !== 'All' && !view.options.gender.includes(el.dataset.type)
  })
  all('[data-layout]').forEach((el) =>
    el.setAttribute('aria-pressed', (el.dataset.layout === 'small') === compact),
  )
  grid.classList.toggle('compact', compact)
  $('.pagination').hidden = filtered.length <= limit
  $('#progress').textContent = Math.min(limit, filtered.length) + ' of ' + filtered.length + ' looks'
  grid.innerHTML = filtered
    .slice(0, limit)
    .map(
      (l, i) => `
  <article class="card"><button class="cardmain" data-look="${l.id}" aria-label="Try on ${label(l)}">
  <span class="frame ${/^[fdw]\d+$/.test(l.id) ? l.id[0] : ''}"><img src="${host}/thumbs/${l.id}.webp" alt="${l.title}" loading="${i < 4 ? 'eager' : 'lazy'}"></span>
  <span class="cardtext"><strong>${l.brand}</strong><small>Look ${l.number}<span class="mobile-season"> · ${shortSeason(l)}</span></small></span>
  <span class="season">${l.country} · ${shortSeason(l)}</span>
  ${results.has(l.id) ? '<span class="fitted">View try-on</span>' : ''}</button>${heart(l)}</article>`,
    )
    .join('')
  if (!filtered.length)
    grid.innerHTML = `<div class="empty"><h2>Your edit starts here</h2><p>Tap the heart on a look to save it ${accountId ? 'to your account' : 'on this device'}.</p>${button('reset', 'Browse all looks')}</div>`
}
function browse() {
  metrics.start()
  metrics.view(null)
  releasePanel()
  clearLookPath()
  if (dlg.open) dlg.close()
  current = null
  $('#collection').scrollIntoView({ block: 'start' })
}
function reset(only = false) {
  savedOnly = only
  changeFilters({})
}
let dispose,
  pendingPhoto,
  transfer = 0
function releasePanel() {
  transfer++
  $('#toast').hidden = true
  dispose?.()
  dispose = null
}
function show(body, wide = false, back = '') {
  releasePanel()
  inside.innerHTML = `<button class="close" data-do="close" aria-label="Close">${icon('close')}</button>
    ${back ? '<button class="back" data-do="' + back + '" aria-label="Back">' + icon('back') + '</button>' : ''}${body}`
  dlg.className = wide ? 'wide' : ''
  const panel = inside.querySelector('.panel:has(a[data-store])')
  if (panel) {
    const box = document.createElement('aside')
    box.className = 'metrics-choice'
    box.setAttribute('aria-label', 'Analytics preferences')
    metrics.mount(box)
    panel.append(box)
  }
  if (!dlg.open) dlg.showModal()
  dlg.scrollTop = 0
  const title = inside.querySelector('#dialogTitle')
  if (title) {
    title.tabIndex = -1
    title.focus({ preventScroll: true })
  } else $('.close').focus({ preventScroll: true })
}
function standard(title, body, back = '') {
  show(`<div class="standard"><h2 id="dialogTitle">${title}</h2>${body}</div>`, false, back)
}
function cancel() {
  if (!active) return
  active.abort()
  active = null
}
function clearLookPath() {
  if (location.pathname.startsWith(home + 'look/') || /^#(report=|activity$)/.test(location.hash))
    history.replaceState(null, '', home)
}
function close() {
  metrics.view(null)
  metrics.start()
  releasePanel()
  clearLookPath()
  cancel()
  dlg.close()
  current = null
}
dlg.addEventListener('cancel', (e) => {
  e.preventDefault()
  close()
})
dlg.addEventListener('click', (e) => {
  if (e.target === dlg && e.clientX >= 0) {
    const r = dlg.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close()
  }
})
function clearPhoto() {
  cancel()
  if (photo?.url.startsWith('blob:')) URL.revokeObjectURL(photo.url)
  photo = null
  for (const url of results.values()) if (url.startsWith('blob:')) URL.revokeObjectURL(url)
  results.clear()
}
function syncActions() {
  if (pass.used) {
    $('.campaign .lead').textContent = waiting()
      ? 'Unlock a second look when a friend opens your link.'
      : pass.used === 2
        ? 'Both free looks used. Explore the collections.'
        : 'Your second look is ready. Pick a favorite.'
    if (waiting() || pass.used === 2) {
      $('#actions').innerHTML =
        (waiting()
          ? button('invite', icon('share') + 'Share first look')
          : button('browse', 'Browse looks' + icon('arrow'))) + models()
      return
    }
  }
  $('#actions').innerHTML = photo
    ? button('browse', 'Choose a look' + icon('arrow')) + button('photo', 'Change photo', 'textlink')
    : startActions()
}
function syncPhoto() {
  syncActions()
  $('#mine').innerHTML =
    (photo ? '<img src="' + photo.url + '" alt="">' : icon('person')) + '<span>My photo</span>'
  $('#photoBar').hidden = !photo
  $('#photoBar').innerHTML = photo
    ? `<img src="${photo.url}" alt=""><div class="grow"><b>${photo.name || 'Photo ready'}</b><p>Choose a look to try on.</p></div>${button('photo', 'Change', 'under')}<button data-do="remove" aria-label="Remove photo">${icon('close')}</button>`
    : ''
  collection()
}
const phone = () => matchMedia('(max-width:720px), (pointer:coarse)').matches
function choosePhoto() {
  if (!phone() && !instagramVisit) return file.click()
  standard(
    'Add your photo',
    `<p>Face the camera in good light. A full-length shot works best.</p>
   <div class="sources">
     ${button('library', icon('gallery') + 'Choose from library')}
     ${button('camera', icon('camera') + 'Take a photo', 'secondary')}
   </div>
   <p class="fine">Up to 25 MB. Your photo stays on this device until you request a fitting.</p>
   <div id="loadTip" role="status"></div>
   ${instagramVisit ? `<div class="handoff"><b>Photo picker won’t open?</b><p>Copy this link and open it in Safari or Chrome. Your photo stays in this tab.</p>${button('handoff', icon('link') + 'Copy ' + (current ? 'outfit' : 'Prova') + ' link', 'under')}</div>` : ''}`,
    current ? 'detail' : '',
  )
  // Keep this inside the initial user gesture. If the host blocks it, the
  // camera, library and browser handoff stay visible behind the picker.
  if (instagramVisit) {
    try {
      file.click()
    } catch {
      $('#loadTip').textContent = 'Try the camera or open this link in your browser.'
    }
  }
}
function usePhoto(blob) {
  metrics.track('photos', current?.id)
  clearPhoto()
  photo = { blob, url: URL.createObjectURL(blob) }
  syncPhoto()
  if (current) detail()
  else browse()
}
async function loadPhoto(blob) {
  if (!blob || active) return
  const version = ++transfer
  const tip = $('#loadTip')
  if (tip) tip.textContent = 'Opening your photo…'
  try {
    const data = await portrait(blob)
    if (version !== transfer) return
    if (!phone()) return usePhoto(data)
    const temp = URL.createObjectURL(data)
    standard(
      'Use this photo?',
      `<img class="own-preview" src="${temp}" alt="Your selected photo">
       <div class="sources">${button('confirmPhoto', icon('check') + 'Use photo')}${button('upload', 'Choose another', 'secondary')}</div>
       <p class="fine">${photo ? 'Replacing this photo will clear your previous try-ons. ' : ''}You’ll confirm the outfit before any photo is sent.</p>`,
      'upload',
    )
    pendingPhoto = data
    dispose = () => {
      pendingPhoto = null
      URL.revokeObjectURL(temp)
    }
  } catch (err) {
    if (version !== transfer) return
    if (tip) {
      tip.textContent = err.message
      tip.className = 'error'
    } else notice(err.message)
  }
}
for (const input of [file, $('#camera')])
  input.onchange = () => {
    loadPhoto(input.files[0])
    input.value = ''
  }
window.addEventListener('dragover', (e) => e.preventDefault())
window.addEventListener('drop', (e) => {
  e.preventDefault()
  if (!active && e.dataTransfer.files.length) loadPhoto(e.dataTransfer.files[0])
})
function modelPicker() {
  standard(
    'Use a model',
    `<p>${current ? 'Choose who will wear this look.' : 'Pick a model to see an instant sample fitting. You can then try other looks.'}</p><div class="models">${people.map((p) => `<button data-model="${p.id}"><img src="${home}images/${p.id}.webp" alt="${p.name} wearing jeans and a T-shirt"><b>${p.name}</b><small>${label(find(current?.id || p.demo))}</small></button>`).join('')}</div>${button('upload', 'Use my photo instead', 'under')}`,
    current ? 'detail' : '',
  )
}
function selectModel(id) {
  const p = people.find((person) => person.id === id)
  clearPhoto()
  photo = { ...p, url: home + 'images/' + id + '.webp' }
  results.set(p.demo, home + 'images/' + id + '-' + p.demo + '.jpg')
  if (!current || waiting() || pass.used === 2) {
    if (current?.id !== p.demo) metrics.view(p.demo)
    current = find(p.demo)
  }
  if (current.id === p.demo) metrics.track('samples', current.id)
  syncPhoto()
  results.has(current.id) ? result() : detail()
}
function myPhoto() {
  standard(
    'My photo',
    photo
      ? `<div class="myphoto"><img src="${photo.url}" alt="Current portrait"><div><p>Replacing or removing this photo clears its try-ons from this tab.</p>${button('remove', 'Remove photo', 'under')}</div></div>
    ${results.size ? `<h3>Your try-ons</h3><div class="history">${Array.from(results, ([id, src]) => `<button data-look="${id}"><img src="${src}" alt="${label(find(id))}"></button>`).join('')}</div>` : ''}
    <div class="actions">${upload()}${models()}</div>`
      : `<p>Choose a well-lit, front-facing photo of yourself. A full-length photo works best for a complete outfit.</p><div class="actions">${upload()}${models()}</div><p class="fine">Your photo stays in this tab until you request a try-on. Use only photos of adults who have given permission.</p>`,
    current ? 'detail' : '',
  )
}
const season = (l) =>
  `<p class="kicker">${l.gender} &nbsp; / &nbsp; ${shortSeason(l)} &nbsp; / &nbsp; Look ${l.number}</p>`
async function sendLook() {
  const look = current
  metrics.track('shares', look.id)
  const url = lookLink(look)
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Prova · ' + look.brand,
        text: 'Your turn. Try this ' + look.brand + ' look on your photo.',
        url,
      })
      return
    } catch (error) {
      if (error.name === 'AbortError' || current !== look) return
    }
  }
  return copyLook()
}

function quickLook(l) {
  const demo = people.find((p) => p.demo === l.id)
  show(
    `<div class="split invitation">
    <div class="visual"><img src="${photoURL(l)}" alt="${l.title}" fetchpriority="high"><span class="wordmark">PROVA<i>.</i></span></div>
    <div class="panel">
      ${season(l)}
      <div class="flex"><h2 id="dialogTitle" class="grow">${l.brand}</h2>${heart(l)}</div>
      <p class="invite-copy">${freeLabel()} See yourself in this look.</p>
      ${button('upload', icon('gallery') + 'Try with my photo')}
      <p class="fine guest-note">${accountId ? '' : 'No sign-up needed. '}A full-length photo works best.</p>
      <div class="file-actions">
        ${demo ? button('sample', 'See example' + icon('arrow'), '') : button('models', 'Use a model' + icon('arrow'), '')}
        ${button('sendLook', icon('share') + 'Send this look', '')}
      </div>
      <div class="garment"><p>${l.title}</p><p>${l.country} · ${l.collection}${l.line ? ' · ' + l.line : ''}</p>${seeLook(l)}</div>
    </div></div>`,
    true,
  )
}

function freeLabel() {
  return pass.used ? 'Second look unlocked.' : 'First look free.'
}
function offer() {
  if (pass.used === 2) return '<b>Both free looks used.</b> You can still browse, save and share.'
  if (pass.unlocked) return '<b>Second look unlocked.</b> Pick another outfit to try on free.'
  return (
    '<b>Unlock a second look.</b> Share your first look in Stories or by message. Your next try-on is free when a friend opens your link. ' +
    button('checkPass', 'Check now', 'under')
  )
}
function passChanged() {
  syncActions()
  if (!dlg.open || active) return
  if (current && inside.querySelector('.fitting-detail, .invitation')) detail()
  for (const el of inside.querySelectorAll('.offer')) el.innerHTML = offer()
  if (inside.querySelector('.invite-steps') && !waiting()) {
    $('.invite-steps p').textContent =
      pass.used === 2
        ? 'Both looks used. You can still share this outfit.'
        : 'Second look unlocked! Choose your next outfit.'
    $('.link-note').textContent = 'The sticker link opens this outfit without your photo.'
    notice(pass.used === 2 ? 'Both free looks used.' : 'Your second look is ready.')
  }
}
async function checkPass() {
  try {
    await refreshPass()
    if (waiting()) notice('No visit yet. Have a friend open your invite link.')
  } catch {
    notice('Couldn’t check for a visit. Try again.')
  }
}
function detail(error = '') {
  const l = current
  if (waiting() || pass.used === 2) {
    show(
      `<div class="split fitting-detail ready-look">
      <div class="visual"><img src="${photoURL(l)}" alt="${l.title}"></div>
      <div class="panel">${season(l)}<div class="flex"><h2 id="dialogTitle" class="grow">${l.brand}</h2>${heart(l)}</div>
      <div class="offer" role="status">${offer()}</div>
      ${waiting() ? button('invite', icon('share') + 'Share first look') : button('browse', 'Browse looks' + icon('arrow'))}
      <div class="file-actions">${models()}${button('sendLook', icon('share') + 'Send this look', '')}</div>
      <div class="garment"><p>${l.title}</p>${seeLook(l)}</div>
      </div></div>`,
      true,
    )
    return
  }
  const focused = instagramVisit || (phone() && location.pathname.startsWith(home + 'look/'))
  if (!photo && focused) return quickLook(l)
  show(
    `<div class="split fitting-detail${focused ? ' ready-look' : ''}">
    <div class="visual"><img src="${photoURL(l)}" alt="${l.title}"></div>
    <div class="panel">
     ${season(l)}<div class="flex"><h2 id="dialogTitle" class="grow">${l.brand}</h2>${heart(l)}</div>
     ${focused ? '' : `<p>${l.title}</p><p class="origin">${l.country} · ${l.collection}${l.line ? ' · ' + l.line : ''}</p>${seeLook(l)}<hr>`}
     ${
       photo
         ? `<div class="flex chosen"><img src="${photo.url}" alt=""><div class="grow"><b>${photo.name || 'Your photo'}</b><p>${freeLabel()}</p></div>${button('photo', 'Change', 'under')}</div>
      ${error ? '<p class="error" role="alert"></p>' : ''}
      ${button('fit', 'Try on this look' + icon('arrow'))}
      <p class="fine">Free while daily spots last. Adults only. Trying this look sends your photo to Kie.ai for AI processing. It keeps results for 14 days. ${accountId ? 'Your new invite activity saves to your account. ' : ''}${button('privacy', 'Photo privacy', 'under')}</p>
      ${focused ? `<div class="garment"><p>${l.title}</p><p>${l.country} · ${l.collection}${l.line ? ' · ' + l.line : ''}</p>${seeLook(l)}</div>` : ''}`
         : `<h3>${freeLabel()}</h3><p>Use a clear photo of yourself, facing the camera. A full-length shot works best.</p>${upload()}<div class="file-actions">${models()}${button('sendLook', icon('share') + 'Send this look', '')}</div>`
     }
    </div></div>`,
    true,
  )
  if (error && $('.error')) $('.error').textContent = error
}
function linkFor(look) {
  if (!results.get(look.id)?.startsWith('blob:')) return null
  if (pass.second?.look === look.id) return pass.second.code
  if (pass.look === look.id) return pass.code
  return null
}
function result() {
  const url = results.get(current.id)
  const instant = photo.demo === current.id
  const code = linkFor(current)
  show(
    `<div class="split final"><div class="visual compare"><img id="comparison" src="${url}" alt="AI preview of ${current.title}">
   <div class="switch"><button data-view="original" aria-pressed="false">Before</button><button data-view="preview" aria-pressed="true">After</button></div></div>
  <div class="panel">${season(current)}<div class="flex"><h2 id="dialogTitle" class="grow">${current.brand}</h2>${heart(current)}</div>
   ${instant ? '<p class="result-label">Sample fitting with ' + photo.name + '</p>' : '<div class="offer" role="status">' + offer() + '</div>'}
   <div class="networks">
     ${button('instagram', icon('instagram') + 'Share to Instagram', 'primary')}
     ${button('x', icon('x') + 'Share on X', 'primary')}
   </div>
   <div class="file-actions">
    <a href="${url}" download="Prova-${current.id}.jpg">${icon('save')}Download photo</a>
    <button data-do="copyLink"${code ? ' data-invite="' + code + '"' : ''}>${icon('link')}${code ? 'Copy invite link' : 'Copy look link'}</button>
   </div>
   ${shop(current)}
   ${code ? button('activity', 'View invite activity' + icon('arrow'), 'activity-button') : ''}
   ${photo.id ? button('upload', icon('upload') + 'Use my own photo', 'secondary own') : ''}
   ${button('browse', (pass.used === 2 ? 'Browse collections' : 'Try another look') + icon('arrow'), 'textlink')}
   <button class="reference" data-do="reference"><img src="${photoURL(current)}" alt=""><span>${current.title}<small class="under">See runway look</small></span></button>
   <p class="fine">AI preview. Facial features and garment details can vary. Sizing is approximate.</p>
  </div></div>`,
    true,
  )
}

async function copyLook(caption = false, handoff = false) {
  const story = !!$('.social.story')
  const referral = !handoff && inside.querySelector('[data-invite]')?.dataset.invite
  const look = referral ? find(referral === pass.second?.code ? pass.second.look : pass.look) : current
  const url = referral
    ? storyLink(look, referral)
    : story && !handoff
      ? storyLink(look)
      : look
        ? lookLink(look)
        : 'https://booga.me/prova/'
  const text = caption
    ? invitation(look, !!photo?.id && !referral) +
      (referral && waiting() ? ' I can earn a free look when you visit. ' : ' ') +
      url
    : url
  const turn = transfer
  try {
    await navigator.clipboard.writeText(text)
    if (turn !== transfer) return
    if (handoff) {
      $('#loadTip').textContent = 'Link copied. Paste it into Safari or Chrome.'
      return
    }
    notice(
      caption
        ? 'Caption and look link copied.'
        : story
          ? 'Link copied. Paste it into a Story link sticker.'
          : referral
            ? 'Invite copied. Your photo stays private.'
            : 'Look link copied. No photos included.',
    )
  } catch {
    if (!dlg.open || turn !== transfer) return
    let copy = $('#manualCopy')
    if (!copy) {
      copy = document.createElement('textarea')
      copy.id = 'manualCopy'
      copy.readOnly = true
      copy.setAttribute('aria-label', 'Select and copy')
      const label = document.createElement('label')
      label.className = 'manual-label'
      label.htmlFor = 'manualCopy'
      label.textContent = 'Select and copy this text'
      inside.querySelector('.panel, .standard').append(label, copy)
    }
    copy.value = text
    copy.focus()
    copy.select()
    copy.setSelectionRange(0, text.length)
    copy.scrollIntoView({ block: 'nearest' })
  }
}

function shareScreen(platform, reshare = false) {
  const story = platform === 'instagram',
    name = story ? 'Instagram' : 'X',
    sample = !!photo?.id
  const look = reshare ? find(pass.look) : current
  metrics.track('shares', look.id)
  const cached = results.get(look.id)
  const runway = reshare && !cached?.startsWith('blob:')
  const after = runway ? photoURL(look) : cached,
    before = photo?.url
  const code = story ? (reshare ? pass.code : linkFor(look)) : null
  const reward = code && waiting()
  const saveText = story ? 'Save story image' : 'Save post image'
  show(
    `<div class="split social${story ? ' story' : ''}">
    <div class="social-preview"><div class="spin"></div><img id="export" hidden alt="Preview for ${name}">
       ${story ? '<button id="expandStory" hidden>Full size</button>' : ''}</div>
    <div class="panel">
     <p class="kicker">${story ? 'Instagram story · 9:16' : 'X post · 4:5'}</p>
     <h2 id="dialogTitle">Share on ${name}</h2>
     ${
       code
         ? `<div class="invite-steps" data-invite="${code}">
       ${button('copyLink', icon('link') + 'Copy sticker link', 'secondary')}
       <p>Paste it into your Story’s <b>Link</b> sticker or send it directly. ${reward ? 'A friend’s visit unlocks your second look here.' : 'See visits and try-ons in Invite activity.'}</p>
     </div>`
         : ''
     }
     ${runway ? '<p class="fine">Your fitting was cleared. This card shows the runway outfit only.</p>' : `<label class="optin"><input type="checkbox" id="original"> Include ${sample ? 'the' : 'my'} before photo</label>`}
     <div class="sendbox" aria-live="polite"></div>
     <p id="shareHint" class="fine" role="status">Preparing image…</p>
     <div class="extras">
       ${code ? button('activity', 'Invite activity', 'under') : button('copyLink', icon('link') + (story ? 'Copy sticker link' : 'Copy look link'), '')}
       ${button('caption', icon('copy') + 'Copy caption', '')}
     </div>
     <p class="fine link-note">${reward ? 'Return to this browser for your look. Each friend’s browser can unlock one invite. ' + button('checkPass', 'Check for a visit', 'under') : story ? 'Paste the link into your Story’s Link sticker. Friends open this exact outfit without your photo.' : 'Friends can try this outfit from the link or QR code. Neither includes your photo.'}</p>
    </div></div>`,
    true,
    reshare ? (current ? 'detail' : '') : 'result',
  )
  const preview = $('#export'),
    box = $('.sendbox'),
    hint = $('#shareHint'),
    check = $('#original'),
    spinner = $('.social-preview .spin')
  const expand = $('#expandStory')
  let large
  if (expand)
    expand.onclick = () => {
      if (preview.hidden) return
      large = document.createElement('dialog')
      large.className = 'full-story'
      large.setAttribute('aria-label', 'Full-size Story image')
      const image = new Image()
      image.src = preview.src
      image.alt = 'Story image. Touch and hold to save if supported.'
      const done = document.createElement('button')
      done.textContent = 'Done'
      done.onclick = () => large.close()
      large.append(image, done)
      document.body.append(large)
      large.addEventListener('close', (event) => event.target.remove(), { once: true })
      large.showModal()
    }
  let imageUrl,
    rev = 0
  const release = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl)
    imageUrl = null
  }
  dispose = () => {
    large?.close()
    rev++
    release()
  }
  function controls(file, forceSave = false) {
    const payload = forceSave ? null : nativePayload(file, platform, look, sample)
    const download = `<a href="${imageUrl}" download="${file.name}" class="${payload ? 'alternate' : 'primary'}">${icon('save')}${saveText}</a>`
    const composer = `<a class="${payload ? 'alternate' : 'secondary'}" href="${xIntent(look, sample)}" target="_blank" rel="noopener noreferrer">${icon('x')}Open X draft</a>`
    const shareButton = '<button id="send" class="primary">' + icon('share') + 'Share image</button>'
    box.innerHTML =
      (payload ? shareButton : '') +
      '<div class="fallback">' +
      download +
      (story ? '' : composer) +
      '</div>'
    hint.textContent =
      (payload ? 'Choose ' + name + ' in the share menu. ' : '') +
      (story
        ? 'If saving is blocked, tap Full size and hold the image or take a screenshot.'
        : 'For an X draft, save the image first and attach it to the prefilled post.')
    if (!payload) return
    const send = $('#send')
    send.onclick = async () => {
      // Run the platform call directly inside the tap, with the JPEG already prepared.
      send.disabled = true
      try {
        await navigator.share(payload)
      } catch (err) {
        if (err.name === 'AbortError' || !send.isConnected) return
        controls(file, true)
        hint.textContent = 'Your browser couldn’t share the image directly. ' + hint.textContent
      } finally {
        send.disabled = false
      }
    }
  }
  async function redraw() {
    const turn = ++rev
    release()
    box.replaceChildren()
    spinner.hidden = false
    preview.hidden = true
    if (expand) expand.hidden = true
    preview.removeAttribute('src')
    hint.textContent = 'Preparing image…'
    try {
      const file = await socialImage(
        platform,
        look,
        after,
        check?.checked ? before : null,
        code,
        runway,
        reward,
      )
      if (turn !== rev) return
      imageUrl = URL.createObjectURL(file)
      preview.src = imageUrl
      await preview.decode()
      if (turn !== rev) return
      preview.hidden = false
      controls(file)
    } catch {
      if (turn !== rev) return
      preview.src = after
      preview.hidden = false
      if (check) {
        check.checked = false
        check.disabled = true
      }
      box.innerHTML = `<a class="primary" href="${after}" download="Prova-${look.id}.jpg">${icon('save')}Save try-on</a>`
      hint.textContent =
        'The formatted image couldn’t load. You can save the finished try-on and share it in ' + name + '.'
    } finally {
      if (turn === rev) {
        spinner.hidden = true
        if (expand) expand.hidden = false
      }
    }
  }
  if (check) check.onchange = redraw
  redraw()
}
function reference() {
  show(
    `<div class="split"><div class="visual"><img src="${photoURL(current)}" alt="${current.title}"></div><div class="panel">${season(current)}<h2 id="dialogTitle">${current.brand}</h2><p>${current.title}</p>${seeLook(current)}${button('result', 'Back to fitting')}</div></div>`,
    true,
    'result',
  )
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function fit() {
  if (active || !current || !photo) return
  if (results.has(current.id)) return result()
  const signedIn = accountId
  const task = (active = new AbortController()),
    { signal } = task
  let job
  show(`<div class="standard progress"><div class="pair"><img src="${photo.url}" alt=""><img src="${photoURL(current)}" alt=""></div><div class="spin"></div>
  <h2 id="dialogTitle">Fitting ${current.brand}</h2><p role="status" id="status">Preparing your photo…</p>
  <p class="fine">Keep this tab open. Your fitting may take a couple of minutes.</p>${button('cancel', 'Cancel', 'under')}</div>`)
  try {
    const blob = photo.blob || (await (await fetch(photo.url, { signal })).blob())
    const start = await fetch(host + '/api/try-on', {
      method: 'POST',
      headers: {
        ...guestHeaders(),
        ...metrics.headers(),
        'Content-Type': blob.type,
        'X-Prova-Look': current.id,
      },
      redirect: 'error',
      body: blob,
      signal,
    })
    const { message, pass: allowance } = await start.json()
    setPass(allowance)
    if (!start.ok) {
      detail(message)
      return
    }
    job = host + '/api/fittings/' + message
    const states = {
      preparing: 'Preparing your photo…',
      queued: 'Your fitting is in the queue…',
      generating: 'Creating your try-on…',
      finishing: 'Preparing your preview…',
    }
    const limit = Date.now() + 235000
    let retries = 0
    while (Date.now() < limit) {
      await sleep(1800)
      signal.throwIfAborted()
      let r
      try {
        r = await fetch(job, { signal })
        retries = 0
      } catch (e) {
        if (signal.aborted || ++retries > 3) throw e
        continue
      }
      if (r.status === 200) {
        const blob = await r.blob()
        signal.throwIfAborted()
        if (!blob.type.startsWith('image/')) throw Error()
        results.set(current.id, URL.createObjectURL(blob))
        const allowance = r.headers.get('X-Prova-Pass')
        if (allowance) setPass(JSON.parse(allowance))
        else await refreshPass().catch(() => {})
        signal.throwIfAborted()
        if (signedIn && signedIn === accountId && pass.used === 1) {
          saveInvites(host, signedIn).catch(() => {
            if (accountId === signedIn) notice('Open Invite activity to save your link.')
          })
        }
        collection()
        result()
        return
      }
      const { message } = await r.json()
      signal.throwIfAborted()
      if (!r.ok) {
        detail(message)
        return
      }
      $('#status').textContent = states[message] || states.generating
    }
    throw Error()
  } catch {
    if (!signal.aborted) detail('We lost the connection. Check your internet and try again.')
  } finally {
    if (job) fetch(job, { method: 'DELETE', keepalive: true }).catch(() => {})
    if (active === task) active = null
  }
}
function help() {
  standard(
    'How it works',
    `<ol>
 <li><b>Choose a photo</b><p>Use a well-lit, full-length photo of yourself facing the camera. Keep your hands away from your outfit. You can also start with a sample model.</p></li>
 <li><b>Pick a runway look</b><p>Filter looks by country, brand and collection. Tap a look to see the full outfit, then choose “Try on this look”.</p></li>
 <li><b>Compare and share</b><p>Switch between Before and After. Save your result, or share it on Instagram or X. Friends can try the same outfit with the look link. Hearts save looks to your Booga account when signed in or to this device as a guest. Your fittings stay in this tab.</p></li>
 <li><b>Unlock another look</b><p>Your first AI fitting is free in this browser. Share the invite from your result. For Stories, copy it into Instagram’s Link sticker. Return here after a friend opens the link or scans the QR code in another browser. Each browser can unlock one friend’s bonus. Two free fittings total. The prepared examples cost nothing.</p></li>
 </ol><p class="fine">AI previews can change facial features and garment details. They can’t predict your size. Up to three live requests per network a day while daily capacity lasts. Adults only.</p>
 <div class="actions">${photo ? button('browse', 'Choose a look') : upload()}${models()}</div>`,
  )
}
function analyticsSettings() {
  standard(
    'Analytics',
    `<aside class="metrics-choice" data-settings></aside>
    <p>With your permission, Prova counts page opens, outfit views, saves, photo selections, sample fittings, AI fittings, share actions and store clicks. We group activity by day, traffic source and look. Brands can receive totals.</p>
    <p>We use a separate random ID for up to 30 days. Its hash and daily counts expire after 365 days. Analytics exclude your photos, account details, invite codes and full URLs. Decline at any time to stop future product analytics.</p>
    <p>Your free looks and invite activity work separately. See Photo privacy for details.</p>`,
  )
  metrics.mount(inside.querySelector('.metrics-choice'), true)
}
function privacy() {
  standard(
    'Photo privacy',
    `<h3>Before a fitting</h3><p>Choosing a photo keeps it in this tab. Prova resizes the image and strips embedded metadata. Use your own photo or one you have permission to use. Adults only.</p>
 <h3>When you request a try-on</h3><p>Prova sends your photo and the runway outfit to Kie.ai for image generation. Prova holds your photo in memory at a random temporary link during processing, for up to 3½ minutes. The result expires on our server within two minutes of completion.</p>
 <p>Kie.ai retains generated images for 14 days and task logs for two months. Anyone with a valid image link can access it. Canceling a fitting may not stop processing already underway. <a class="under" href="https://docs.kie.ai/" target="_blank" rel="noopener noreferrer">Provider details</a></p>
 <h3>When you share</h3><p>Prova creates the social image on this device. Your original photo is included only if you check the box. The link and QR code point to the public runway outfit. Posting an image makes it visible to the audience you choose.</p>
 <h3>Shopping links</h3><p>Store links open a brand’s website. Most lead to a related department. Availability varies. The brand receives Prova campaign tags and the public look ID. We never send your photo, account or invite code to the store. After an invite visit, Prova counts the first store click from that browser for the same outfit within seven days. We don’t see your purchases.</p>
 <h3>Optional analytics</h3><p>With permission, we measure activity and store clicks using a separate 30-day browser ID. Change this at any time under Analytics in the footer. Brands can receive aggregate counts.</p>
 <h3>Free looks and invites</h3><p>Prova keeps a random key in this browser. We store its hash with your outfit IDs, invite codes and free look count. When you open an invite we use that hash and visit time to count visits, prevent duplicate bonuses and count completed try-ons of the outfit. Switching browsers or clearing storage can lose your bonus.</p>
 <h3>Invite activity</h3><p>When you make your first fitting while signed in or save your invites, your Booga account links to this browser’s invite history. A transfer code lets you save it from another browser. Keep that code private. Creators see daily totals without visitors’ identities or images. They can enable a public report link showing one outfit, its invite code, totals, dates and optional self-reported Story status. Disable the link to stop access. Deleting your account clears your linked reports. Free look limits still apply.</p>
 <h3>On this device</h3><p>Remove your photo or reload to clear your fittings from the tab. Guest favorites and downloaded files stay on this device. When you sign in, your Booga account stores your display name, public passkey information and saved look IDs. Photos and results never go into your account. Delete the account from the account menu to remove synced favorites. We use daily network counters to limit usage.</p>`,
    current ? 'detail' : '',
  )
}
function credits() {
  const shows = [...new Map(looks.map((l) => [l.source, l])).values()].sort((a, b) =>
    a.brand.localeCompare(b.brand, 'en'),
  )
  const brands = [...new Set(shows.map((l) => l.brand))]
  const sourceName = (l) =>
    l.source.includes('vogue.com/')
      ? 'Vogue Runway'
      : l.source.includes('theimpression.com/')
        ? 'The Impression'
        : l.brand
  const showName = (l) => {
    const name =
      l.line ||
      (l.menswear || l.source.includes('ss-menswear') || l.source.includes('/men-spring') ? 'Menswear' : '')
    return [l.collection, name, sourceName(l)].filter(Boolean).join(' · ')
  }
  standard(
    'Runway credits',
    `<p>Prova is independent. Countries reflect where each house began. Open a brand to see the original shows and lookbooks. Photographs and trademarks belong to their respective owners.</p>
    <div class="credits">${brands
      .map((brand) => {
        const list = shows.filter((l) => l.brand === brand)
        return `<details><summary>${brand} · ${list[0].country}</summary>${list.map((l) => `<a href="${l.source}" target="_blank" rel="noopener noreferrer">${showName(l)}${icon('ext')}</a>`).join('')}</details>`
      })
      .join('')}</div>
    <p class="fine">The opening image and sample models are AI-generated. Prova has no affiliation with the fashion houses.</p>`,
  )
}
function activity(token) {
  if (active) return
  const preferred = inside.querySelector('[data-invite]')?.dataset.invite
  const back = current ? (results.has(current.id) ? 'result' : 'detail') : ''
  standard(
    token ? 'Prova invite report' : 'Invite activity',
    '<div class="activity"><div class="report-body"></div><div role="status"></div></div>',
    back,
  )
  const root = $('.activity')
  const clear = mountActivity(root, { host, find, label, token, preferred })
  dispose = () => {
    clear()
    root.remove()
  }
}
window.addEventListener('prova:activity', () => activity())
function reportRoute() {
  const match = /^#report=([A-Za-z0-9_-]{32})$/.exec(location.hash)
  if (match || location.hash === '#activity') {
    activity(match?.[1])
    return true
  }
  return false
}
const actions = {
  analytics: analyticsSettings,
  activity,
  checkPass,
  invite: () => shareScreen('instagram', true),
  upload: choosePhoto,
  sample: () => {
    const model = current ? people.find((p) => p.demo === current.id) : people[0]
    if (model && looks.length) selectModel(model.id)
  },
  sendLook,
  handoff: () => copyLook(false, true),
  library: () => file.click(),
  camera: () => $('#camera').click(),
  confirmPhoto: () => usePhoto(pendingPhoto),
  instagram: () => shareScreen('instagram'),
  x: () => shareScreen('x'),
  copyLink: () => copyLook(),
  caption: () => copyLook(true),
  models: modelPicker,
  photo: myPhoto,
  help,
  privacy,
  credits,
  close,
  detail: () => detail(),
  fit,
  reference,
  result,
  browse,
  cancel: () => {
    cancel()
    detail()
  },
  remove: () => {
    clearPhoto()
    syncPhoto()
    if (current) detail()
    else close()
    notice('Photo and fittings cleared.')
  },
  saved: () => {
    if (!savedOnly) previousFilters = filters
    savedOnly = !savedOnly
    changeFilters(savedOnly ? {} : previousFilters)
    browse()
  },
  clear: () => {
    changeFilters({})
    $('#country').focus({ preventScroll: true })
  },
  more: () => {
    const first = limit
    limit += pageSize
    collection()
    grid.children[first]?.querySelector('button').focus({ preventScroll: true })
  },
  home: () => {
    reset()
    window.scrollTo(0, 0)
  },
  reset: () => {
    reset()
    browse()
  },
}
// Keep native link navigation independent of the measurement request.
function onStoreClick(event) {
  if (!event.isTrusted || event.defaultPrevented) return
  const id = event.target.closest('a[data-store]')?.dataset.store
  if (id) {
    metrics.track('clicks', id)
    recordStoreClick(host, id).catch(() => {})
  }
}
document.addEventListener('click', onStoreClick)
document.addEventListener('auxclick', (event) => {
  if (event.button === 1) onStoreClick(event)
})
document.addEventListener('click', (e) => {
  const el = e.target.closest('button,a[data-do]')
  if (!el) return
  const d = el.dataset
  if (d.do) {
    e.preventDefault()
    actions[d.do]()
    return
  }
  if (d.save) {
    const id = d.save
    if (window.BoogaAccount?.loading) return notice('Checking your account. Try again in a moment.')
    if (accountId) {
      el.disabled = true
      const add = !saved.has(id)
      window.BoogaAccount.saveLook(id, add)
        .then(() => {
          if (add) metrics.track('saves', id)
        })
        .catch(() => notice('Could not sync this look. Try again.'))
        .finally(() => {
          el.disabled = false
        })
      return
    }
    if (saved.has(id)) saved.delete(id)
    else {
      saved.add(id)
      metrics.track('saves', id)
    }
    try {
      localStorage.setItem('prova-saved', JSON.stringify([...saved]))
    } catch {
      notice('Saved for this visit only.')
    }
    liked()
    if (savedOnly && !saved.has(id)) collection()
    all('[data-save="' + id + '"]').forEach((b) => {
      b.setAttribute('aria-pressed', saved.has(id))
      b.setAttribute('aria-label', (saved.has(id) ? 'Unsave ' : 'Save ') + label(find(id)))
    })
  }
  if (d.look) {
    current = find(d.look)
    metrics.view(current.id)
    results.has(d.look) ? result() : detail()
  }
  if (d.model) selectModel(d.model)
  if (d.type) changeFilters({ ...filters, gender: d.type })
  if (d.layout) {
    compact = d.layout === 'small'
    collection()
  }
  if (d.view) {
    $('#comparison').src = d.view === 'original' ? photo.url : results.get(current.id)
    $('#comparison').alt = d.view === 'original' ? 'Original portrait' : 'AI preview of ' + current.title
    all('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b === el))
  }
})
for (const [key, select] of Object.entries(selects)) {
  select.onchange = () => changeFilters({ ...filters, [key]: select.value })
}
try {
  looks = await (await fetch(home + 'looks.json?v=measure1')).json()
  for (const id of guestSaved) if (!find(id)) guestSaved.delete(id)
  syncSaved()
  const example = $('#actions [data-do="sample"]')
  if (example) example.disabled = false
  const shared = looks.find((l) => location.pathname.replace(/\/$/, '') === home + 'look/' + l.id)
  watchPass(host, passChanged)
  window.addEventListener('hashchange', reportRoute)
  const report = reportRoute()
  if (!report) metrics.start()
  if (shared || report) {
    // Don't fetch a screen of gallery thumbnails behind an incoming look.
    dlg.addEventListener(
      'close',
      () => {
        if (!grid.querySelector('.card')) collection()
      },
      { once: true },
    )
    if (!report) {
      current = shared
      metrics.view(shared.id)
      detail()
      recordVisit(host, shared)
    }
  } else collection()
} catch {
  grid.innerHTML = '<p>Couldn’t load the runway. <a class="under" href="' + home + '">Reload</a></p>'
}
