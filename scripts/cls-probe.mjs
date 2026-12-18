import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4190'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const rows = []
for (const run of [1, 2, 3]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.addInitScript(() => { sessionStorage.setItem('vbrnd:intro', '1') })
  await p.goto(URL, { waitUntil: 'domcontentloaded' })
  const r = await p.evaluate(() => new Promise((res) => {
    const out = { lcp: 0, el: '', cls: 0, shifts: [] }
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { out.lcp = Math.round(e.startTime); out.el = e.element ? (e.element.id || e.element.tagName + '.' + String(e.element.className).slice(0, 40)) : (e.url || '?') } }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        if (e.hadRecentInput) continue
        out.cls += e.value
        const srcs = (e.sources || []).map((s) => {
          let attrs = {}
          try { if (s.node && s.node.attributes) for (const a of s.node.attributes) attrs[a.name] = String(a.value).slice(0, 60) } catch {}
          return { id: s.node && s.node.id, node: s.node ? (s.node.tagName || s.node.nodeName) : '?', attrs, cur: s.currentRect && Math.round(s.currentRect.top), prev: s.previousRect && Math.round(s.previousRect.top) }
        })
        out.shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(3), srcs })
      }
    }).observe({ type: 'layout-shift', buffered: true })
    setTimeout(() => res({ ...out, cls: +(out.cls * 1000).toFixed(2), sections: Array.from(document.querySelectorAll('section')).slice(0, 4).map((s) => s.id + ':' + Math.round(s.getBoundingClientRect().top + scrollY)) }), 4500)
  }))
  await p.close()
  await ctx.close()
  rows.push(r)
  console.log('run', run, JSON.stringify(r.shifts.length ? { lcp: r.lcp, el: r.el, cls: r.cls, shifts: r.shifts, sections: r.sections } : r))
}
await b.close()