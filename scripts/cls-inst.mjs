import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.addInitScript(() => { sessionStorage.setItem('vbrnd:intro', '1'); window.__ls = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__ls.push({ t: Math.round(e.startTime), v: e.value, d: e.hadRecentInput, src: (e.sources||[]).map(s => ({ node: s.node && (s.node.outerHTML || '').slice(0, 80), cur: s.currentRect, prev: s.previousRect })) }) }).observe({ type: 'layout-shift', buffered: true }) })
await p.goto('http://127.0.0.1:4190', { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(4500)
const r = await p.evaluate(() => ({ n: window.__ls.length, list: window.__ls.map((e) => ({ t: e.t, v: +e.v.toFixed(4), d: e.d, src: e.src.slice(0,2) })) }))
console.log(JSON.stringify(r, null, 1))
await b.close()