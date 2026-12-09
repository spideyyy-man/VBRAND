import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe', headless: false })
// 1. normal load, no init script
const p1 = await b.newPage({ viewport: { width: 1280, height: 800 } })
const e1 = []
p1.on('pageerror', (e) => e1.push(e.message))
p1.on('console', (m) => m.type() === 'error' && e1.push(m.text().slice(0, 120)))
await p1.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p1.waitForTimeout(2500)
console.log('normal load errors:', JSON.stringify(e1))
// 2. storage fully blocked before any script runs
const p2 = await b.newPage({ viewport: { width: 1280, height: 800 } })
const e2 = []
p2.on('pageerror', (e) => e2.push(e.message))
await p2.addInitScript(() => {
  Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('denied', 'SecurityError') } })
})
await p2.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p2.waitForTimeout(2600)
const ok = await p2.evaluate(() => ({
  heading: !!document.querySelector('h1'),
  canvas: !!document.querySelector('canvas'),
}))
console.log('storage-blocked errors:', JSON.stringify(e2), 'page:', JSON.stringify(ok))
await b.close()
