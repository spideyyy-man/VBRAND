import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.addInitScript(() => {
  window.__log = []
  const push = (k, v) => window.__log.push(k + '@' + Math.round(performance.now()) + ' ' + v)
  window.addEventListener('DOMContentLoaded', () => {
    const t0 = performance.now()
    const pick = () => {
      const s = document.querySelector('#top')
      if (!s) return 'nosection'
      const h1 = s.querySelector('h1'), p1 = s.querySelector('[data-hero-fade]'), lede = s.querySelector('.lede'), btn = s.querySelector('.btn')
      const f = (e) => e ? e.getBoundingClientRect().y.toFixed(0) : 'x'
      return 'w=' + document.documentElement.clientWidth + ' sbw=' + document.documentElement.style.getPropertyValue('scrollbar-width')
    }
    const cw = () => 'cw=' + document.documentElement.clientWidth + ' sw=' + (window.innerWidth - document.documentElement.clientWidth)
    const times = [0, 100, 200, 300, 450, 600, 800, 1000, 1250, 1500, 1750, 2000, 2500, 3000]
    for (const t of times) setTimeout(() => push('cw', cw()), Math.max(0, t - (performance.now() - t0)))
    const st = document.createElement('style')
    void st
    push('start', cw())
  })
})
await p.goto(URL, { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(3200)
console.log((await p.evaluate(() => window.__log)).join('\n'))
const late = await p.evaluate(() => 'final cw=' + document.documentElement.clientWidth + ' sw=' + (window.innerWidth - document.documentElement.clientWidth))
console.log(late)
await b.close()