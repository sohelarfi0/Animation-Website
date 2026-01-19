import fs from 'fs'
import postcss from 'postcss'

const plugin = (await import('@tailwindcss/postcss')).default
const autoprefixer = (await import('autoprefixer')).default

const inputPath = 'src/index.css'
const outPath = 'dist/tw.css'

const css = fs.readFileSync(inputPath, 'utf8')

postcss([plugin(), autoprefixer()])
  .process(css, { from: inputPath })
  .then(result => {
    fs.mkdirSync('dist', { recursive: true })
    fs.writeFileSync(outPath, result.css)
    console.log('Wrote', outPath)
    const hasColor = result.css.includes('.text-orange-500')
    console.log('Contains .text-orange-500:', hasColor)
  })
  .catch(err => {
    console.error(err.stack || err)
    process.exit(1)
  })
