import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const OP = process.env.OP || 'attr'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
for (const run of [1, 2]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.addInitScript(() => {
    window.__cls = 0; window.__shifts = []
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (e.hadRecentInput) continue; window.__cls += e.value; if (e.value > 0.0005) window.__shifts.push([Math.round(e.startTime), +e.value.toFixed(4), (e.sources||[]).map(s => s.node ? String(s.node.className || s.node.nodeName).slice(0,30) : '?')]) } }).observe({ type: 'layout-shift', buffered: true })
  })
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(400)
  await p.evaluate(() => document.querySelectorAll('[data-hero-line]').forEach((el) => { el.style.transform = 'none'; el.style.translate = 'none' }))
  if (OP === 'attr') {
    const cdp = await ctx.newCDPSession(p)
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 })
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-hero-line]' })
    for (const id of nodeIds) await cdp.send('DOM.setAttributeValue', { nodeId: id, name: 'data-hero-line', value: 'x' })
  }
  await p.waitForTimeout(5000)
  const r = await p.evaluate(() => ({ cls: +(window.__cls * 1000).toFixed(2), shifts: window.__shifts, tops: Array.from(document.querySelectorAll('.display.block')).slice(0,3).map(e => [e.getBoundingClientRect().top.toFixed(1), getComputedStyle(e).transform]) }))
  console.log('run', run, OP, JSON.stringify(r))
  await ctx.close()
}
await b.close()