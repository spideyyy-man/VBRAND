import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
page.on('pageerror', e => console.log('PAGEERR', e.stack?.slice(0,1200) ?? e.message))
await page.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro','1') } catch {} })
await page.goto('http://localhost:5199/', { waitUntil: 'networkidle' })
await page.waitForTimeout(4000)
await browser.close()
