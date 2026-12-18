import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.addInitScript(() => {
  window.__ev = []
  const log = (k, v) => window.__ev.push([Math.round(performance.now()), k, v])
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (e.hadRecentInput) continue; if (!e.value) continue; log('shift', +e.value.toFixed(4)) } }).observe({ type: 'layout-shift', buffered: true })
  document.addEventListener('DOMContentLoaded', () => {
    const root = document.querySelector('[data-act="identity"]') || document.body
    const probe = () => {
      const fs = getComputedStyle(root).fontFamily
      const h1 = document.querySelector('h1 .display.block')
      const rect = h1 ? h1.getBoundingClientRect() : null
      log('probe', (rect ? rect.y.toFixed(1) + '/' + rect.height.toFixed(1) : 'none') + ' font=' + h1?.closest('h1') && getComputedStyle(h1).fontFamily.slice(0, 24))
    }
    for (const t of [100, 300, 500, 700, 900, 1100, 1250, 1350, 1450, 1500, 1600, 1800, 2200, 2800]) setTimeout(probe, t)
    document.fonts.addEventListener('loadingdone', () => log('fonts-loadingdone', ''))
    window.addEventListener('load', () => log('load', ''))
  })
})
await p.goto(URL, { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(3500)
console.log((await p.evaluate(() => window.__ev)).map((e) => e.join(' ')).join('\n'))
await b.close()