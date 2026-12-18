import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const APPLY = process.env.APPLY || 'none'
const IGNORE = process.env.IGNORE === '1'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
for (const run of [1, 2]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.addInitScript(() => {
    window.__shifts = []
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (!e.value || e.hadRecentInput) continue; window.__shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), src: (e.sources || []).map((s) => s.node ? (s.node.nodeName + ':' + String(s.node.textContent || '').slice(0, 20) + ':' + JSON.stringify(s.previousRect) + '->' + JSON.stringify(s.currentRect)) : '?') }) } }).observe({ type: 'layout-shift', buffered: true })
  })
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(300)
  if (APPLY !== 'none') await p.evaluate((css) => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s) }, APPLY)
  await p.waitForTimeout(2600)
  const r = await p.evaluate(() => ({ cw: document.documentElement.clientWidth, sh: document.documentElement.scrollHeight, shifts: window.__shifts }))
  console.log('run', run, APPLY.slice(0, 24), JSON.stringify(r))
  await ctx.close()
}
void IGNORE
await b.close()