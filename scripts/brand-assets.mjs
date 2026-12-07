// Generates optimized brand assets from the official WebLab logo.
// Crop + resize only. The white field is converted to transparency with an exact
// colour-to-alpha (un-premultiply over white), so composited on white the logo is
// pixel-identical to the original and its colours are never altered.
// Usage: node scripts/brand-assets.mjs "WebLab logo.jpg"
import sharp from 'sharp'
const src = process.argv[2] ?? 'WebLab logo.jpg'
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 }
const full = { left: 166, top: 682, width: 1664, height: 628 }
const mark = { left: 168, top: 680, width: 553, height: 630 }

async function whiteToAlpha(input) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    // treat near-white JPEG noise as pure white
    let a = Math.max(255 - r, 255 - g, 255 - b) / 255
    if (a < 0.04) a = 0
    if (a === 0) { out[j + 3] = 0; continue }
    const un = (c) => Math.round(Math.min(255, Math.max(0, (c - 255 * (1 - a)) / a)))
    out[j] = un(r); out[j + 1] = un(g); out[j + 2] = un(b); out[j + 3] = Math.round(a * 255)
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
}

// Full logo — opaque (for white plates) and transparent (for light surfaces)
const fullBuf = await sharp(src).extract(full).resize({ width: 720 }).png().toBuffer()
await sharp(fullBuf).webp({ quality: 92 }).toFile('src/assets/brand/weblab-logo.webp')
await (await whiteToAlpha(fullBuf)).webp({ quality: 92, alphaQuality: 100 }).toFile('src/assets/brand/weblab-logo-transparent.webp')

// Clean flask-only crop: the 'W' of the wordmark starts right next to the flask,
// so blank out that fragment (it lies outside the flask outline).
const markBuf = await sharp(src).extract(mark)
  .composite([{ input: { create: { width: 60, height: 160, channels: 4, background: WHITE } }, left: 493, top: 180 }]).png().toBuffer()
const markSquare = (size, pad) =>
  sharp(markBuf).resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: WHITE })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: WHITE })
await markSquare(512, 40).png().toFile('public/favicon-512.png')
await markSquare(180, 16).png().toFile('public/apple-touch-icon.png')
await markSquare(48, 3).png().toFile('public/favicon-48.png')
const markPng = await markSquare(256, 8).png().toBuffer()
await (await whiteToAlpha(markPng)).png().toFile('src/assets/brand/weblab-mark.png')

// Square-ish logo for Google structured data (schema.org logo)
await sharp(src).extract(full).resize({ width: 600 }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: WHITE }).png().toFile('public/logo.png')

// The Open Graph images (public/og-image.jpg, og-image-en.jpg) are designed separately.
console.log('done')
