const { chromium } = require('playwright')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { mkdirSync } = require('node:fs')

async function printResume() {
  const docs = path.resolve(__dirname, '../docs')
  const out = path.join(docs, 'output', 'pdf')
  mkdirSync(out, { recursive: true })
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(path.join(docs, 'resume.html')).href)
    await page.emulateMedia({media:'print'})
    await page.evaluate(() => document.fonts.ready)
    await page.pdf({
      format:'A4', preferCSSPageSize:true, printBackground:true, tagged:true,
      path: path.join(out, 'Bo-Yu.pdf')
    })
  } finally {
    await browser.close()
  }
}

printResume().catch(error => { console.error(error); process.exitCode = 1 })
