async function decode(blob) {
  const source = URL.createObjectURL(blob)
  try {
    const img = new Image()
    img.src = source
    await img.decode()
    return img
  } finally {
    URL.revokeObjectURL(source)
  }
}

export async function portrait(blob) {
  if (blob.size > 25 * 1024 * 1024) throw Error('Choose a photo under 25 MB.')
  let img
  try {
    img = await decode(blob)
  } catch {
    const brand = await blob.slice(4, 12).text()
    if (!/^ftyp(heic|heix|hevc|hevx|mif1|msf1)/.test(brand))
      throw Error('Choose a JPG, PNG, WebP or HEIC photo.')
    try {
      // Load the decoder only on devices without native HEIC support.
      const { heicTo } = await import('./vendor/heic-to.js')
      img = await decode(await heicTo({ blob, type: 'image/jpeg', quality: 0.96 }))
    } catch {
      throw Error('This HEIC photo couldn’t open. Try a JPG or take a new photo.')
    }
  }
  const scale = Math.min(1, 1536 / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.naturalWidth * scale)
  canvas.height = Math.round(img.naturalHeight * scale)
  if (Math.min(canvas.width, canvas.height) < 180) throw Error('Use a larger, less cropped photo.')
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  const data = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.92))
  canvas.width = canvas.height = 1
  if (!data) throw Error('Couldn’t read that photo. Try a smaller image.')
  return data
}
