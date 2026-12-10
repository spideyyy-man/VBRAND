import { chromium } from 'playwright-core'
import fs from 'node:fs'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'
fs.mkdirSync('shots', { recursive: true })

const PICK = ['identity', 'problem', 'anatomy', 'services', 'difference', 'audience', 'blueprint', 'art', 'content', 'digital', 'social', 'growth', 'ecosystem', 'work', 'beforeafter', 'studio', 'contact']

const browser = await chromium.launch({
  executablePath: EXE,
  headless: false,
  args: ['--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'],
})

for (const [name, size] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro', '1') } catch {} })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3000)

  const tops = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el, i) => ({
      act: el.dataset.act,
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
      i,
    })),
  )

  for (const want of PICK) {
    const hit = tops.find((t) => t.act === want)
    if (!hit) { console.log('missing act', want); continue }
    await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), hit.top + (hit.i === 0 ? 0 : 30))
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `shots/${name}-${want}.png` })
  }
  console.log(name, 'captured', PICK.length)
  await ctx.close()
}

await browser.close()
