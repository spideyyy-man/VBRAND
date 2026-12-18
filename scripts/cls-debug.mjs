import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4190'
const INTRO = process.env.INTRO !== '0'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
for (const run of [1, 2]) {
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
if (INTRO) await p.addInitScript(() => { sessionStorage.setItem('vbrnd:intro', '1') })
await p.goto(URL, { waitUntil: 'domcontentloaded' })
const r = await p.evaluate(() => new Promise((res) => {
  const shifts = []
  const docOverflow = () => document.documentElement.scrollHeight
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue
      shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(3), docH: docOverflow(), src: (e.sources || []).slice(0, 3).map((s) => (s.node ? (s.node.tagName || s.node.nodeName) + '.' + String(s.node.className || '').slice(0, 70) : '?')) })
    }
  }).observe({ type: 'layout-shift', buffered: true })
  setTimeout(() => res({ n: shifts.length, total: +shifts.reduce((a, s) => a + s.v, 0).toFixed(3), top: shifts.sort((a,b)=>b.v-a.v).slice(0, 6) }), 5000)
}))
console.log('run', run, 'intro=' + INTRO, JSON.stringify(r, null, 1))
await ctx.close()
}
await b.close()