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
    await page.emulateMedia({media:'print'})
    for (const file of ['resume.html', 'resume-en.html']) {
      await page.goto(pathToFileURL(path.join(docs, file)).href)
      await page.evaluate(() => document.fonts.ready)
      const filename = await page.locator('.download').getAttribute('download')
      await page.pdf({
        format:'A4', preferCSSPageSize:true, printBackground:true, tagged:true,
        path: path.join(out, filename)
      })
    }
  } finally {
    await browser.close()
  }
}

printResume().catch(error => { console.error(error); process.exitCode = 1 })
