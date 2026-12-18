import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.addInitScript(() => {
  const start = performance.now()
  window.__log = []
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput || !e.value) continue
      const srcs = (e.sources || []).map((s) => {
        const n = s.node
        let info = '?'
        if (n) {
          const el = n.nodeType === 3 ? n.parentElement : n
          info = el ? el.tagName + '.' + String(el.className || '').slice(0, 40) + ' text=' + (el.textContent || '').trim().slice(0, 20) : 'svg'
        }
        return { info, cur: s.currentRect ? Math.round(s.currentRect.y) + ',' + Math.round(s.currentRect.width) : null, prev: s.previousRect ? Math.round(s.previousRect.y) + ',' + Math.round(s.previousRect.width) : null, nodeObj: !!n }
      })
      window.__log.push({ t: Math.round(e.startTime), v: e.value, srcs })
    }
  }).observe({ type: 'layout-shift', buffered: true })
  document.addEventListener('DOMContentLoaded', () => {
    const grab = () => document.querySelectorAll('[data-hero-line]').forEach((el, i) => {
      const cs = getComputedStyle(el)
      window.__log.push({ probe: i, t: Math.round(performance.now()), transform: cs.transform, rect: el.getBoundingClientRect().y.toFixed(1), inl: el.style.transform })
    })
    setTimeout(grab, 200); setTimeout(grab, 1500); setTimeout(grab, 2600)
  })
})
await p.goto(URL, { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(6000)
const r = await p.evaluate(() => window.__log)
console.log(JSON.stringify(r, null, 1))
await b.close()