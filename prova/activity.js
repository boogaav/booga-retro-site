import { guestHeaders, pass, refreshPass } from './guest.js?v=measure1'
import { storyLink } from './social.js?v=reports1'

// A transfer code gives access to the invite history, never a fitting, a
// bonus or a Booga session. Keep it out of links, storage and shared reports.
async function transfer(host) {
  const response = await fetch(host + '/api/pair', {
    method: 'POST',
    headers: guestHeaders(),
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  })
  const data = await response.json()
  if (!response.ok) throw Error(data.message)
  return data.secret
}
let attaching
async function attach(host, user) {
  const secret = await transfer(host)
  if (user !== window.BoogaAccount?.user?.id) throw Error('Sign in again.')
  return window.BoogaAccount.activity('link', undefined, secret)
}
export function saveInvites(host, user) {
  if (!attaching)
    attaching = attach(host, user).finally(() => {
      attaching = null
    })
  return attaching
}
const utc = (time) => new Date(time).toISOString().slice(0, 16).replace('T', ' ') + ' UTC'
const number = (n) => n.toLocaleString('en-US')
const control = (op, label, style = 'under') =>
  '<button type="button" class="' + style + '" data-action="' + op + '">' + label + '</button>'
const connect = `<details class="connect"><summary>Enter a transfer code</summary>
  <p>From the browser where you made your fitting, open Invite activity and choose Get transfer code.</p>
  <label>Private code<input id="pairing" type="text" maxlength="32" spellcheck="false" autocapitalize="off" autocomplete="off"></label>
  ${control('redeem', 'Save invites', 'secondary')}</details>`

function summary(data, item, publicView) {
  const rate = item.visitors
    ? ((item.fittings * 100) / item.visitors).toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%'
    : '—'
  return `<section class="summary">
    <div class="report-outfit"><img alt=""><div><strong></strong><p class="edition"></p><p>Invite <code>${item.code}</code></p></div></div>
    <div class="measures">
      <div><b>${number(item.visits)}</b>Visits</div>
      <div><b>${number(item.visitors)}</b>Unique browsers</div>
      <div><b>${number(item.fittings)}</b>Try-ons</div>
    </div>
    <p class="conversion"><span>Try-on rate <b>${rate}</b></span><span>Store clicks <b>${number(item.clicks ?? 0)}</b></span></p>
    <div class="statement">${item.reported ? 'Story posting reported by the creator<br>' + utc(item.reported) : 'No Story post reported.'}
      ${publicView ? '' : item.reported ? control('undo', 'Undo') : control('posted', 'I posted a Story')}
    </div>
    <p class="definition">All invite sources combined. Prova measures visits to the outfit page. Instagram posting, impressions and individual people are unverified.</p>
    <details class="method"><summary>How counting works</summary>
      <p>Store clicks count browsers that followed an official brand link for this outfit within seven days of their latest matching invite. We count each browser once per invite. A click does not confirm a store visit or purchase.</p>
      <p>Visits begin when the page opens in a visible tab. Reopens within 30 minutes of activity count as one visit. Prova skips the original browser and known preview bots.</p>
      <p>Unique browsers use a random storage key. One person may have several. A try-on counts once per visiting browser when it collects a new AI result for this outfit, started within seven days of the most recent matching invitation. Samples are excluded. The rate divides these try-ons by unique browsers.</p>
      <p>Marking a Story as posted is optional. It records the time of the creator’s statement. Counts include activity before that statement, including links shared by message and QR scans.</p>
    </details>
    <div class="report-heading"><h3>Daily activity</h3>${control('list', 'Refresh')}</div>
    ${
      item.days.length
        ? `<table><thead><tr><th>Date · UTC</th><th>Visits</th><th>New browsers</th><th>Try-ons</th><th>Store clicks</th></tr></thead><tbody>
      ${item.days.map((d) => '<tr><td>' + d.day + '</td><td>' + number(d.visits) + '</td><td>' + number(d.visitors) + '</td><td>' + number(d.fittings) + '</td><td>' + number(d.clicks ?? 0) + '</td></tr>').join('')}
    </tbody></table><p class="definition">Latest 30 active days. Totals cover all measured days.</p>`
        : '<p class="empty-report">No visits recorded yet.</p>'
    }
    <p class="definition">Counting since ${utc(item.started)}<br>Updated ${utc(data.asOf)}</p>
    </section>`
}
export function mountActivity(root, { host, find, label, token, preferred }) {
  const publicView = !!token
  const account = window.BoogaAccount
  const body = root.querySelector('.report-body')
  const status = root.querySelector('[role=status]')
  const signed = () => account?.user?.id
  let reports = [],
    selected = preferred,
    item,
    data,
    busy = false,
    user = signed(),
    version = 0
  const draw = () => {
    item = reports.find((r) => r.code === selected) || reports[0]
    selected = item?.code || preferred
    const unlinked = pass.code && !reports.some((r) => r.code === pass.code)
    if (!publicView && !user) {
      body.innerHTML = `<p>Sign in to keep your invite history, see visits and try-ons, and create a report for a brand. Your photos stay private.</p>
        ${account ? control('login', 'Sign in or create account', 'primary') : '<a class="primary" href="https://booga.me/prova/#activity">Open Prova on booga.me</a>'}
        ${pass.code ? '<div class="handover"><h3>Using Instagram’s browser?</h3><p>Take a private code to Safari or Chrome if passkeys are unavailable here.</p>' + control('transfer', 'Get transfer code', 'secondary') + '<div class="secret"></div></div>' : ''}`
      return
    }
    const save =
      unlinked && !publicView
        ? `<div class="save-invites"><p>Save this browser’s invite activity to your Booga account to see it on other devices. Your free look stays in this browser.</p>${control('save', 'Save my invites', 'primary')}</div>`
        : ''
    if (!item) {
      body.innerHTML =
        save +
        (!unlinked
          ? '<p>Make your first AI fitting to start tracking an invite, or bring your activity over from another browser.</p>'
          : '') +
        connect
      return
    }
    const look = find(item.look)
    body.innerHTML =
      save +
      (reports.length > 1 ? '<label class="report-picker">Choose an invite<select></select></label>' : '') +
      summary(data, item, publicView) +
      (publicView
        ? ''
        : `<div class="report-heading"><h3>Advertiser report</h3></div>
      <p>Anyone with the report link can see this outfit, invite code, counts, dates and Story statement. Your identity and photos stay private.</p>
      ${
        item.published
          ? '<div class="report-tools">' +
            control('copyReport', 'Copy report link', 'primary') +
            control('revoke', 'Disable link') +
            '</div>'
          : control('publish', 'Create report link', 'secondary')
      }
      <div class="report-links">${control('copyInvite', 'Copy invite link')}${control('preview', 'Preview report')}</div>
      ${connect}`)
    const picker = body.querySelector('select')
    if (picker) {
      for (const r of reports)
        picker.add(
          new Option(find(r.look).brand + ' · ' + r.startedDate + ' · ' + r.code.slice(-5), r.code),
        )
      picker.value = selected
      picker.onchange = () => {
        selected = picker.value
        status.textContent = ''
        draw()
      }
    }
    body.querySelector('.report-outfit img').src = host + '/thumbs/' + look.id + '.webp'
    body.querySelector('.report-outfit strong').textContent = look.brand
    body.querySelector('.edition').textContent = label(look).slice(look.brand.length + 3)
    const preview = body.querySelector('[data-action=preview]')
    if (preview) {
      if (!item.published) preview.remove()
      else {
        const link = document.createElement('a')
        link.className = 'under'
        link.textContent = 'View report'
        link.href = reportURL()
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        preview.replaceWith(link)
      }
    }
  }
  const reportURL = () => 'https://booga.me/prova/#report=' + item.published
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value)
      status.textContent = 'Link copied.'
    } catch {
      if (!root.isConnected) return
      const field = document.createElement('input')
      field.readOnly = true
      field.value = value
      status.textContent = 'Select and copy this link.'
      status.append(field)
      field.select()
      field.scrollIntoView({ block: 'nearest' })
    }
  }
  async function run(op) {
    if (busy || !root.isConnected) return
    if (op === 'login') return account.open()
    if (op === 'copyReport') return copy(reportURL())
    if (op === 'copyInvite') return copy(storyLink(find(item.look), item.code))
    const turn = ++version
    const valid = () => root.isConnected && version === turn && (publicView || user === signed())
    busy = true
    root.setAttribute('aria-busy', 'true')
    body.inert = true
    status.textContent = 'Checking activity…'
    try {
      let next
      if (publicView) {
        const response = await fetch(host + '/api/report/' + token, {
          cache: 'no-store',
          redirect: 'error',
          signal: AbortSignal.timeout(15000),
        })
        if (!response.ok) throw Error('This report is unavailable. It may have been disabled.')
        next = await response.json()
      } else if (op === 'transfer') {
        const secret = await transfer(host)
        if (!valid()) return
        const area = body.querySelector('.secret')
        area.innerHTML =
          '<p>On booga.me/prova/#activity, sign in, select Enter a transfer code and paste this code within 10 minutes. Keep it private. The code can be used once.</p><input readonly aria-label="Private transfer code">'
        const field = area.querySelector('input')
        field.value = secret
        field.onfocus = () => field.select()
        field.scrollIntoView({ block: 'nearest' })
        status.textContent = ''
        return
      } else if (op === 'save') {
        next = await saveInvites(host, user)
      } else if (op === 'redeem') {
        const secret = body.querySelector('#pairing').value.trim().toLowerCase()
        next = await account.activity('link', undefined, secret)
      } else {
        if (op === 'list') {
          await attaching?.catch(() => {})
          await refreshPass().catch(() => {})
        }
        if (!valid()) return
        if (!user) {
          status.textContent = ''
          draw()
          return
        }
        next = await account.activity(op, selected)
      }
      if (!valid()) return
      data = next
      reports = data.reports.map((r) => ({ ...r, startedDate: utc(r.started).slice(0, 10) }))
      status.textContent =
        {
          save: 'Invites saved.',
          redeem: 'Invites saved.',
          publish: 'Report link created.',
          revoke: 'Report link disabled.',
        }[op] || ''
      draw()
    } catch (e) {
      if (!valid()) return
      if (publicView || !body.childElementCount) body.innerHTML = control('list', 'Try again', 'secondary')
      if (op === 'transfer') body.querySelector('.secret').replaceChildren()
      status.textContent = e.message || 'Unable to load activity.'
      status.scrollIntoView({ block: 'nearest' })
    } finally {
      if (valid()) {
        root.removeAttribute('aria-busy')
        body.inert = false
        busy = false
      }
    }
  }
  body.onclick = (e) => {
    const button = e.target.closest('[data-action]')
    if (button) run(button.dataset.action)
  }
  const refresh = () => {
    if (signed() === user) return
    user = signed()
    busy = false
    body.replaceChildren()
    run('list')
  }
  if (!publicView) window.addEventListener('booga:account', refresh)
  run('list')
  return () => {
    version++
    window.removeEventListener('booga:account', refresh)
  }
}
