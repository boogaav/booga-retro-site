// Keep the private allowance token on this origin. Never include it in a
// shared URL, the Booga account, the generated image or a retailer request.
const key = 'prova-guest-v1'
function stored() {
  for (const area of ['localStorage', 'sessionStorage']) {
    try {
      const token = window[area].getItem(key)
      if (/^[a-f0-9]{64}$/.test(token || '')) return token
    } catch {}
  }
}
let guest = stored()
export function guestHeaders() {
  guest ||= stored()
  if (!guest) {
    guest = Array.from(crypto.getRandomValues(new Uint8Array(32)), (n) =>
      n.toString(16).padStart(2, '0'),
    ).join('')
    for (const area of ['localStorage', 'sessionStorage']) {
      try {
        window[area].setItem(key, guest)
        break
      } catch {}
    }
  }
  return { 'X-Prova-Guest': guest }
}

const invite = new URLSearchParams(location.search).get('invite') || ''
export const invited = /^[A-Za-z0-9_-]{16}$/.test(invite)
let recording
export async function recordStoreClick(host, id) {
  if (!guest && !stored()) return
  await recording
  await fetch(host + '/api/store/' + id, {
    method: 'POST',
    headers: guestHeaders(),
    keepalive: true,
    redirect: 'error',
    credentials: 'omit',
  })
}
export function recordVisit(host, look) {
  if (!invited || window.top !== window) return
  // A GET (including a link preview) never grants a look. Only record an
  // opened, visible catalog page. No referrer or Instagram account needed.
  const visit = () => {
    if (document.visibilityState !== 'visible' || document.prerendering) return
    document.removeEventListener('visibilitychange', visit)
    document.removeEventListener('prerenderingchange', visit)
    async function record() {
      const response = await fetch(host + '/api/visit/' + look.id + '/' + invite, {
        method: 'POST',
        headers: guestHeaders(),
        keepalive: true,
        redirect: 'error',
      })
      if (response.status >= 500) throw Error()
    }
    // A cold API start or a mobile handoff can drop the first request.
    recording = record().catch(async () => {
      await new Promise((done) => setTimeout(done, 2500))
      await record().catch(() => {})
    })
  }
  document.addEventListener('visibilitychange', visit)
  document.addEventListener('prerenderingchange', visit)
  visit()
}

export let pass = { used: 0 }
let changed, base
export const waiting = () => pass.used === 1 && !pass.unlocked
export function setPass(next) {
  // A slow response from an earlier tab focus must never re-lock a reward.
  if (!next || next.used < pass.used || (next.used === pass.used && (!next.unlocked || pass.unlocked)))
    return
  pass = next
  changed?.()
}

export async function refreshPass() {
  if (pass.used === 2 || !(guest || stored())) return
  const response = await fetch(base + '/api/pass', {
    headers: guestHeaders(),
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(9000),
  })
  if (!response.ok) throw Error()
  setPass(await response.json())
}
export function watchPass(host, update) {
  base = host
  let until = 0,
    checking = false
  changed = () => {
    until = Date.now() + 120000
    update()
  }
  function check() {
    if (document.visibilityState !== 'visible' || checking) return
    checking = true
    refreshPass()
      .catch(() => {})
      .finally(() => {
        checking = false
      })
  }
  function resume() {
    until = Date.now() + 120000
    check()
  }
  window.addEventListener('focus', resume)
  window.addEventListener('pageshow', resume)
  document.addEventListener('visibilitychange', resume)
  window.addEventListener('storage', (event) => {
    if (event.key === key && !guest) resume()
  })
  setInterval(() => {
    if (waiting() && Date.now() < until) check()
  }, 10000)
  resume()
}
