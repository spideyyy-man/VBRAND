import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: true })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
p.on('requestfailed', r => console.log('FAILED', r.url(), r.failure()?.errorText))
p.on('response', r => { if (r.url().includes('/img/')) console.log('RESP', r.status(), r.url().split('/').pop()) })
await p.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro','1') } catch {} })
await p.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p.evaluate(() => document.querySelector('#work').scrollIntoView({ block: 'center' }))
await p.waitForTimeout(3000)
console.log(await p.evaluate(() => {
  const i = document.querySelector('#work img')
  return { src: i?.getAttribute('src'), cur: i?.currentSrc, complete: i?.complete, nw: i?.naturalWidth, rect: i ? JSON.stringify(i.getBoundingClientRect()) : null }
}))
await b.close()
