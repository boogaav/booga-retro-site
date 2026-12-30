import { shortSeason } from './catalog.js'
// Shared links always identify a public runway look. Never use a portrait URL or a fitting token.
export const lookLink = (look) => 'https://booga.me/prova/look/' + look.id + '/'
export const storyLink = (look, code) =>
  lookLink(look) + (code ? '?invite=' + code : '?utm_source=instagram')
export const invitation = (look, sample) =>
  (sample ? 'Would you wear ' : 'I tried on ') +
  look.brand +
  ' ' +
  shortSeason(look) +
  (look.gender === 'Men' ? ' men’s look ' : ' women’s look ') +
  look.number +
  (sample ? '? Try it on with Prova.' : ' with Prova. Your turn.')
export function xIntent(look, sample) {
  const url = new URL('https://x.com/intent/tweet')
  url.searchParams.set('text', invitation(look, sample))
  url.searchParams.set('url', lookLink(look))
  return url.href
}

export function nativePayload(file, platform, look, sample, nav = navigator) {
  if (!nav.share || !nav.canShare) return null
  const image = { files: [file] }
  try {
    if (!nav.canShare(image)) return null
    // Instagram's image receiver needs a file-only payload. X may also accept a caption.
    if (platform === 'x') {
      const post = { ...image, text: invitation(look, sample) + ' ' + lookLink(look) }
      if (nav.canShare(post)) return post
    }
    return image
  } catch {
    return null
  }
}

async function decode(url) {
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.src = url
  await img.decode()
  return img
}

function contain(ctx, img, x, y, w, h) {
  const scale = Math.min(w / img.width, h / img.height)
  const width = Math.round(img.width * scale),
    height = Math.round(img.height * scale)
  ctx.drawImage(img, Math.round(x + (w - width) / 2), Math.round(y + (h - height) / 2), width, height)
}

// The full JPEG is composed in this tab. Only static fonts and a public outfit QR are fetched.
export async function socialImage(platform, look, after, before, invite, runway = false, reward = true) {
  const story = platform === 'instagram'
  const [result, original, code] = await Promise.all([
    decode(after),
    before ? decode(before) : null,
    decode(
      new URL(
        invite ? '/api/qr/' + look.id + '/' + invite : '/qr/' + look.id + '.png',
        location.origin === 'https://booga.me' ? 'https://prova-milano.fly.dev' : location.origin,
      ).href,
    ).catch(() => null),
    document.fonts.load('400 70px Bodoni'),
    document.fonts.load('italic 48px Bodoni'),
    document.fonts.load('600 30px DM'),
  ])
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = story ? 1920 : 1350
  const ctx = canvas.getContext('2d', { alpha: false })
  const paper = '#fcf8f1',
    ink = '#191715',
    red = '#98241f'
  const top = story ? 194 : 83,
    photoTop = top + 67,
    end = story ? 1480 : 1088
  const height = end - photoTop
  function type(text, font, x, y, color = ink, align = 'left', spacing = 0, max = 975) {
    ctx.fillStyle = color
    ctx.font = font
    ctx.textAlign = align
    ctx.letterSpacing = spacing + 'px'
    ctx.fillText(text, x, y, max)
  }
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, 1080, canvas.height)
  type('PROVA', '400 68px Bodoni,serif', 56, top + 13, ink, 'left', -4)
  ctx.beginPath()
  ctx.arc(56 + ctx.measureText('PROVA').width + 8, top + 8, 6, 0, Math.PI * 2)
  ctx.fillStyle = red
  ctx.fill()
  type(
    shortSeason(look).toUpperCase() + '   /   ' + look.gender.toUpperCase() + '   /   LOOK ' + look.number,
    '600 27px DM,sans-serif',
    1024,
    top + 4,
    ink,
    'right',
    3,
    700,
  )
  const portrait = result.width / result.height < 0.92
  if (original && portrait) {
    // A small tilted print keeps the original visible without shrinking the outfit into a thumbnail.
    const mainWidth = Math.min(808, Math.round((height * result.width) / result.height))
    const left = 1024 - mainWidth
    contain(ctx, result, left, photoTop, mainWidth, height)
    const width = Math.min(left + 64, 356)
    const h = Math.min(Math.round((width * original.height) / original.width), height * 0.55)
    ctx.save()
    ctx.translate(72 + width / 2, photoTop + height * 0.63)
    ctx.rotate(-0.075)
    ctx.shadowColor = 'rgba(35,23,15,0.18)'
    ctx.shadowBlur = 28
    ctx.shadowOffsetY = 9
    ctx.fillStyle = 'white'
    ctx.fillRect(-width / 2 - 16, -h / 2 - 16, width + 32, h + 82)
    ctx.shadowColor = 'transparent'
    contain(ctx, original, -width / 2, -h / 2, width, h)
    type('Before', 'italic 35px Bodoni,serif', 0, h / 2 + 44, ink, 'center', -1)
    ctx.restore()
  } else if (original) {
    const stack = story || result.width / result.height > 1.25
    const w = stack ? 968 : 478,
      h = stack ? (height - 12) / 2 : height
    for (const [i, img] of [original, result].entries()) {
      const x = 56 + (stack ? 0 : 490 * i)
      const y = photoTop + (stack ? (h + 12) * i : 0)
      const innerH = Math.min(h - 58, (w * img.height) / img.width)
      const start = y + (h - innerH - 58) / 2
      contain(ctx, img, x, start + 58, w, innerH)
      type(i ? 'AFTER' : 'BEFORE', '600 24px DM,sans-serif', x + w / 2, start + 35, ink, 'center', 3)
    }
  } else {
    contain(ctx, result, 56, photoTop, 968, height)
  }
  type(look.brand, '400 78px Bodoni,serif', 54, end + 94, ink, 'left', -3, 747)
  if (invite) {
    type('Try it free.', 'italic 42px Bodoni,serif', 55, end + 150, red, 'left', -1)
    type(
      reward ? 'I can earn a free look when you visit.' : 'See yourself in this runway look.',
      '500 27px DM,sans-serif',
      266,
      end + 147,
      ink,
      'left',
      0,
      526,
    )
    type(storyLink(look, invite).slice(8), '500 26px DM,sans-serif', 56, end + 195, ink, 'left', 0, 735)
  } else {
    type('Your turn.', 'italic 46px Bodoni,serif', 55, end + 159, red, 'left', -1)
    const offset = 55 + ctx.measureText('Your turn.').width + 24
    type(lookLink(look).slice(8), '500 27px DM,sans-serif', offset, end + 155, ink, 'left', 0, 800 - offset)
  }
  type(
    runway ? 'RUNWAY LOOK' : 'AI TRY-ON',
    '600 21px DM,sans-serif',
    58,
    end + (invite ? 234 : 207),
    '#6b625a',
    'left',
    3,
  )
  if (code) {
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(code, 1080 - 36 - code.width, end + 5)
  }
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.94))
  canvas.width = canvas.height = 1
  if (!blob) throw new Error('Export unavailable')
  return new File(
    [blob],
    'Prova-' +
      look.brand.replace(/[^a-z]+/gi, '-') +
      '-' +
      look.id +
      '-' +
      (story ? 'story' : 'post') +
      '.jpg',
    { type: 'image/jpeg' },
  )
}
