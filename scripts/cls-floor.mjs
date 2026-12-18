import { chromium } from 'playwright-core'
import fs from 'node:fs'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const ROUTES = (process.env.ROUTES || '/,/index.html').split(',')
const APPLY = process.env.APPLY || 'none'
const N = Number(process.env.N || 1)
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const out = []
for (const route of ROUTES) for (let k = 0; k < N; k++) {
  const ctx = await b.newContext({ viewport: { width: Number(process.env.W || 1440), height: Number(process.env.H || 900) } })
  const p = await ctx.newPage()
  await p.addInitScript(() => {
    window.__shifts = []
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (!e.value || e.hadRecentInput) continue; const d = (r) => (r && r.width !== undefined ? Math.round(r.width) + 'x' + Math.round(r.height) + '@' + Math.round(r.x) + ',' + Math.round(r.y) : '-'); window.__shifts.push([Math.round(e.startTime), +e.value.toFixed(4), (e.sources || []).map((s) => s.node ? d(s.previousRect) + '>' + d(s.currentRect) : '?')]) } }).observe({ type: 'layout-shift', buffered: true })
  })
  await p.goto(URL + route, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(300)
  if (APPLY !== 'none') await p.evaluate((css) => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s) }, APPLY)
  await p.waitForTimeout(2600)
  const r = await p.evaluate(() => ({ cw: document.documentElement.clientWidth, n: window.__shifts.length, shifts: window.__shifts }))
  out.push({ route, k, cw: r.cw, shifts: r.shifts })
  await ctx.close()
}
await b.close()
const body = out.map((o) => o.route + ' #' + o.k + ' cw=' + o.cw + ' n=' + o.shifts.length + ' ' + o.shifts.map((s) => s.join(' ')).join(' | ')).join('\n')
console.log(body)
if (!process.env.NOFILE) fs.writeFileSync('cls-floor.txt', body)