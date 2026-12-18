import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.goto(URL, { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(3000)
const snap = await p.evaluate(() => [window.__vbrnd ? 'has-vbrnd' : 'no-vbrnd', document.fonts.size, navigator.userAgent.slice(13, 40)])
console.log(snap)
const cdp = await ctx.newCDPSession(p)
await p.waitForTimeout(2500)
const r = await p.evaluate(() => new Promise((res) => { const m = { cls: 0, n: 0, v: [] }; new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (e.hadRecentInput) continue; m.cls += e.value; m.n++; m.v.push(+e.value.toFixed(4)) } }).observe({ type: 'layout-shift', buffered: true }); setTimeout(() => res(m), 200) }))
console.log('buffered-observer', JSON.stringify(r))
const perf = await p.evaluate(() => { const e = performance.getEntriesByType('layout-shift'); return { count: e.length, vals: e.map(x => +x.value.toFixed(4)) } })
console.log('perf-entries', JSON.stringify(perf))
const perf2 = await p.evaluate(() => ({ hasPerfLayoutShift: typeof window.LayoutShift, hasPerfSo: performance.so !== undefined }))
console.log('api', JSON.stringify(perf2))
await b.close()