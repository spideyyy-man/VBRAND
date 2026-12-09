import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
for (const run of [1, 2, 3]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.goto('http://localhost:4180', { waitUntil: 'domcontentloaded' })
  const r = await p.evaluate(() => new Promise((res) => {
    const out = { lcp: 0, el: '', cls: 0 }
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        out.lcp = Math.round(e.startTime)
        out.el = e.element ? e.element.tagName + '.' + String(e.element.className).slice(0, 40) : (e.url || '?')
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) out.cls += e.value }).observe({ type: 'layout-shift', buffered: true })
    setTimeout(() => res({ ...out, cls: +(out.cls * 1000).toFixed(2) }), 4500)
  }))
  console.log(`run ${run}`, JSON.stringify(r))
  await ctx.close()
}
await b.close()
