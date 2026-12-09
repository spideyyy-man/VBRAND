import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.argv[2] || 'http://localhost:4180'
const LABEL = process.argv[3] || 'run'

const b = await chromium.launch({ executablePath: EXE, headless: false })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()

// throttle-free but cold cache
await p.goto(URL, { waitUntil: 'domcontentloaded' })

const v = await p.evaluate(() => new Promise((resolve) => {
  const out = { lcp: 0, cls: 0, fcp: 0, ttfb: 0, longTasks: 0, longTaskMs: 0 }
  try {
    const nav = performance.getEntriesByType('navigation')[0]
    out.ttfb = Math.round(nav.responseStart)
    out.domContentLoaded = Math.round(nav.domContentLoadedEventEnd)
  } catch {}
  new PerformanceObserver((l) => { for (const e of l.getEntries()) out.lcp = Math.round(e.startTime) }).observe({ type: 'largest-contentful-paint', buffered: true })
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) out.cls += e.value }).observe({ type: 'layout-shift', buffered: true })
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { out.longTasks++; out.longTaskMs += e.duration } }).observe({ type: 'longtask', buffered: true })
  const fcp = performance.getEntriesByName('first-contentful-paint')[0]
  if (fcp) out.fcp = Math.round(fcp.startTime)
  setTimeout(() => {
    out.cls = +(out.cls * 1000).toFixed(1) // CLS *1000
    out.longTaskMs = Math.round(out.longTaskMs)
    resolve(out)
  }, 4500)
}))
const res = await p.evaluate(() => performance.getEntriesByType('resource').filter(r => r.name.match(/\.(js|css|woff2?)$/)).reduce((a, r) => a + (r.encodedBodySize || 0), 0))
const count = await p.evaluate(() => performance.getEntriesByType('resource').filter(r => r.name.match(/\.(js|css)$/)).length)
console.log(LABEL, JSON.stringify({ ...v, transferKB: Math.round(res / 1024), jsCssRequests: count }))
await b.close()
