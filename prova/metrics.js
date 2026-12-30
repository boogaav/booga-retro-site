// First-party product analytics. Keep the browser ID separate from accounts,
// invite codes and the free fitting key. Never send a raw URL or referrer.
const key = 'prova.metrics.v1'
const siteKey = 'booga.metrics.v1'
const lifetime = 30 * 86400000
const tag = new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
const ref = (() => {
  try {
    return new URL(document.referrer).hostname
  } catch {
    return ''
  }
})()
function channel(invited) {
  if (invited) return 'invite'
  if (
    ['ig', 'instagram'].includes(tag) ||
    /\bInstagram\b/i.test(navigator.userAgent) ||
    /(^|\.)instagram\.com$/.test(ref)
  )
    return 'instagram'
  if (['x', 'twitter'].includes(tag) || /(^|\.)(x\.com|twitter\.com|t\.co)$/.test(ref)) return 'x'
  if (/(^|\.)(google\.com|bing\.com|duckduckgo\.com)$/.test(ref)) return 'search'
  return tag || (ref && ref !== location.hostname) ? 'other' : 'direct'
}
function setting(name) {
  const item = JSON.parse(localStorage.getItem(name))
  return item?.until > Date.now() ? item : null
}
function choice(yes, until = Date.now() + lifetime, inherited = false) {
  const id = yes
    ? Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => n.toString(16).padStart(2, '0')).join(
        '',
      )
    : null
  const data = { id, until, inherited }
  localStorage.setItem(key, JSON.stringify(data))
  return data
}
function preference() {
  try {
    if (
      window.top !== window ||
      navigator.globalPrivacyControl ||
      navigator.doNotTrack === '1' ||
      navigator.webdriver ||
      location.hash === '#hq-internal'
    )
      return { blocked: true }
    const site = setting(siteKey)
    if (site && !site.id) return { blocked: true }
    const local = setting(key)
    if (local && (!local.inherited || (site?.google === true && site.id && local.until === site.until)))
      return local
    if (local?.inherited) localStorage.removeItem(key)
    // Honor a current site-wide opt-in without reusing its tracking ID.
    if (site?.google === true && site.id) return choice(true, site.until, true)
    return {}
  } catch {
    return { blocked: true }
  }
}
export function productMetrics(host, invited) {
  const source = channel(invited)
  let started = false,
    activeId,
    opened,
    pending
  const visible = () => document.visibilityState === 'visible' && !document.prerendering
  function headers() {
    if (!started || !visible()) return {}
    const { id } = preference()
    return /^[a-f0-9]{32}$/.test(id || '') ? { 'X-Prova-Metrics': source + '.' + id } : {}
  }
  function track(event, id) {
    const h = headers()
    if (!h['X-Prova-Metrics']) return
    fetch(host + '/api/measure/' + event + (id ? '/' + id : ''), {
      method: 'POST',
      headers: h,
      redirect: 'error',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
    }).catch(() => {})
  }
  function begin() {
    if (!started || !visible()) return
    const id = preference().id
    if (!id) return
    if (id !== opened) {
      opened = id
      track('opens')
      if (activeId) track('views', activeId)
    } else if (pending && activeId) track('views', activeId)
    pending = false
  }
  function mount(el, settings = false) {
    const p = preference()
    el.hidden = !settings && (p.blocked || p.until || !started)
    el.replaceChildren()
    if (el.hidden) return
    if (p.blocked) {
      el.textContent = 'Analytics are off because of your browser or booga.me preferences.'
      return
    }
    const copy = document.createElement('span')
    copy.textContent =
      (settings ? 'Analytics are ' + (p.id ? 'on' : 'off') + '. ' : '') +
      'Allow Prova to count visits, try-ons and store clicks with a 30-day browser ID? Photos stay private.'
    const buttons = document.createElement('div')
    for (const [text, yes] of [
      ['Decline', false],
      ['Allow', true],
    ]) {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = text
      button.onclick = () => {
        try {
          if (preference().blocked) return refresh()
          if (!!preference().id !== yes || !preference().until) choice(yes)
          refresh()
        } catch {
          el.textContent = 'Analytics are off. Your browser blocked storage.'
        }
      }
      buttons.append(button)
    }
    el.append(copy, buttons)
  }
  function refresh() {
    document
      .querySelectorAll('.metrics-choice')
      .forEach((el) => mount(el, el.hasAttribute('data-settings')))
    begin()
  }
  return {
    track,
    headers,
    mount,
    start() {
      if (started) return
      started = true
      document.addEventListener('visibilitychange', begin)
      document.addEventListener('prerenderingchange', begin)
      window.addEventListener('storage', (e) => {
        if (!e.key || e.key === key || e.key === siteKey) refresh()
      })
      refresh()
    },
    view(id) {
      activeId = id
      pending = !!id
      begin()
    },
  }
}
