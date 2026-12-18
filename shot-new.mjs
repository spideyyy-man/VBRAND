import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: true, args: ['--disable-backgrounding-occluded-windows'] })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const errs = []
p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 140)) })
p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 140)))
await p.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro', '1') } catch {} })
await p.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p.waitForTimeout(1200)
for (const id of ['anatomy', 'personal', 'services', 'ecosystem', 'work']) {
  const el = await p.$('#' + id)
  if (!el) { console.log('missing', id); continue }
  await el.scrollIntoViewIfNeeded()
  await p.waitForTimeout(1500)
  await el.screenshot({ path: 'shots/new-' + id + '.png' })
}
const m = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
console.log(JSON.stringify({ ...m, overflow: m.sw > m.cw, errors: errs.slice(0, 4) }))
await b.close()
