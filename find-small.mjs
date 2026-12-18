import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe', headless: true })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro','1') } catch {} })
await p.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p.waitForTimeout(800)
console.log(await p.evaluate(() => {
  const els = [...document.querySelectorAll('p,li')].filter(e => {
    const cs = getComputedStyle(e)
    return e.offsetParent && e.innerText.trim().length > 40 && !/mono/i.test(cs.fontFamily) && parseFloat(cs.fontSize) < 13
  })
  return els.map(e => ({
    txt: e.innerText.slice(0, 60).replace(/\s+/g, ' '),
    cls: e.className,
    sec: e.closest('section')?.id || e.closest('[data-act]')?.dataset.act
  }))
}))
await b.close()
