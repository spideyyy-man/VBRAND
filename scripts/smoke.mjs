import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: false })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const errs = []
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message))
p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)) })
await p.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)

const acts = await p.evaluate(() => Array.from(document.querySelectorAll('[data-act]')).map((e) => e.dataset.act))
const heads = await p.evaluate(() => Array.from(document.querySelectorAll('h1,h2')).map((h) => h.tagName + ': ' + h.textContent.trim().replace(/\s+/g, ' ').slice(0, 60)))
const imgs = await p.evaluate(() => Array.from(document.images).map((i) => ({ src: i.getAttribute('src'), ok: i.naturalWidth > 0 })))
const img = await p.evaluate(() => { const c = document.querySelector('canvas'); return c ? c.width + 'x' + c.height : 'none' })

console.log('ACTS', acts.length, JSON.stringify(acts))
console.log('H1/H2:'); heads.forEach((h) => console.log('  ' + h))
console.log('CANVAS', img)
console.log('IMAGES', imgs.length, imgs.filter((i) => !i.ok).map((i) => i.src).join(',') || 'all decoded')
console.log('ERRORS', errs.length ? errs : 'none')
await b.close()
