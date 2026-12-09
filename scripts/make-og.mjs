import { chromium } from 'playwright-core'

/**
 * Generates the social share image from the real page (so the OG card can
 * never drift from the design) plus an iOS touch icon from the mark.
 */
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'

const browser = await chromium.launch({ executablePath: EXE, headless: false })

// 1 — Open Graph card, 1200x630, captured from the live hero
{
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.addInitScript(() => sessionStorage.setItem('vbrnd:intro', '1'))
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3200)
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    // hide the scroll affordances that mean nothing in a static card
    document.querySelectorAll('[data-hero-fade]').forEach((el, i) => {
      if (i === 1) el.style.opacity = '0'
    })
  })
  await page.waitForTimeout(600)
  await page.screenshot({ path: 'public/og.png' })
  await ctx.close()
}

// 2 — iOS touch icon, 180x180
{
  const ctx = await browser.newContext({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.setContent(`
    <body style="margin:0;background:#101010">
      <svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <rect width="180" height="180" fill="#101010"/>
        <path d="M38 148 L90 34 L142 148" fill="none" stroke="#F5F3EF" stroke-width="13"/>
        <path d="M62 110 H118" fill="none" stroke="#C6FF3D" stroke-width="13"/>
      </svg>
    </body>`)
  await page.waitForTimeout(150)
  await page.screenshot({ path: 'public/apple-touch-icon.png' })
  await ctx.close()
}

await browser.close()
console.log('wrote public/og.png and public/apple-touch-icon.png')
