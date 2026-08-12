import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const dir = path.join(process.cwd(), 'public/imagem/pedicure')
const files = fs.readdirSync(dir)

async function run() {
  let count = 1
  for (const file of files) {
    if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
      const inPath = path.join(dir, file)
      const outName = `pedicure-0${count}.webp`
      const outPath = path.join(dir, outName)
      
      console.log(`Converting ${file} -> ${outName}...`)
      await sharp(inPath)
        .resize(800) // resize width to max 800 for mobile
        .webp({ quality: 80 })
        .toFile(outPath)
        
      fs.unlinkSync(inPath)
      count++
    }
  }
  console.log('Done converting images!')
}

run()
