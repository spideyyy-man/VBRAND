import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.addInitScript(() => {
  window.__seg = []
  const rf = Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect = function () {
    const r = rf.call(this)
    const tag = this.tagName + (this.className ? '.' + String(this.className).split(' ')[0] : '')
    if (this.isConnected && (this.textContent || '').length < 200) window.__seg.push([Math.round(performance.now()), tag, +r.y.toFixed(1), +r.height.toFixed(1)])
    return r
  }
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (!e.value || e.hadRecentInput) continue; window.__seg.push(['SHIFT', Math.round(e.startTime), +e.value.toFixed(4)]) } }).observe({ type: 'layout-shift', buffered: true })
})
await p.goto(URL, { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(1000)
console.log((await p.evaluate(() => window.__seg.slice(-400))).map(x => x.join(' ')).join('\n'))
await b.close()