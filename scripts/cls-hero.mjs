import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const APPLY = process.env.APPLY || 'none'
const FONTS = (process.env.FONTS || '').split(',').filter(Boolean)
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
for (const run of [1, 2]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  if (FONTS.length) await ctx.route((u) => FONTS.some((f) => u.href.includes(f)), (r) => r.abort())
  const p = await ctx.newPage()
  if (APPLY !== 'none') await p.addInitScript((css) => {
    const add = () => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s) }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add()
  }, APPLY)
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  const r = await p.evaluate(() => new Promise((res) => {
    const out = { cls: 0, shifts: [] }
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        if (e.hadRecentInput) continue
        out.cls += e.value
        if (e.value > 0.0005) out.shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), src: (e.sources || []).slice(0, 2).map((s) => s.node ? (s.node.className || s.node.nodeName || '').toString().slice(0, 40) : '?') })
      }
    }).observe({ type: 'layout-shift', buffered: true })
    setTimeout(() => res({ ...out, cls: +(out.cls * 1000).toFixed(2) }), 6000)
  }))
  console.log('run', run, 'apply=' + APPLY.slice(0, 40), JSON.stringify(r))
  await ctx.close()
}
await b.close()