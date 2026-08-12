const sharp = require('sharp')
const path = require('path')

const SRC = path.join(__dirname, '..', 'public', 'icons', 'favicon-pwa.png')
const OUT = path.join(__dirname, '..', 'public', 'icons')

async function gen(name, size, scale) {
  const canvas = Buffer.from(
    `<svg width="${size}" height="${size}"><rect width="100%" height="100%" fill="#ffffff"/></svg>`,
  )
  const logo = await sharp(SRC)
    .resize(Math.round(size * scale), Math.round(size * scale), { fit: 'cover', kernel: sharp.kernel.lanczos3 })
    .png()
    .toBuffer()
  await sharp(canvas)
    .composite([{ input: logo, gravity: 'center' }])
    .flatten({ background: '#ffffff' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, name))
  console.log('gerado ->', name, `${size}x${size}`, `logo ${scale}`)
}

async function main() {
  const src = sharp(SRC)
  const meta = await src.metadata()
  console.log('origem:', meta.width + 'x' + meta.height, meta.format)

  await gen('icon-192.png', 192, 0.86)
  await gen('icon-512.png', 512, 0.86)
  await gen('icon-maskable-512.png', 512, 0.78)
  await gen('apple-touch-icon.png', 180, 0.9)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})