import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: true })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro','1') } catch {} })
await p.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p.evaluate(() => document.querySelector('#work').scrollIntoView())
await p.waitForTimeout(2500)
const r = await p.evaluate(() => {
  const imgs = [...document.querySelectorAll('#work img')]
  const fig = document.querySelector('#work figure')
  const fb = fig?.getBoundingClientRect()
  return {
    n: imgs.length,
    loaded: imgs.filter(i => i.complete && i.naturalWidth > 0).map(i => i.currentSrc.split('/').pop() + ' ' + i.naturalWidth + 'x' + i.naturalHeight),
    figBox: fb ? [Math.round(fb.width), Math.round(fb.height)] : null,
    liCount: document.querySelectorAll('#work li').length,
  }
})
console.log(JSON.stringify(r, null, 1))
await b.close()
