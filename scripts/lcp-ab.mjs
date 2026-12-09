import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: false })

async function run(label, { skipIntro = false, reduced = false } = {}) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' })
  const p = await ctx.newPage()
  if (skipIntro) await p.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro', '1') } catch {} })
  await p.goto('http://localhost:4180', { waitUntil: 'domcontentloaded' })
  const r = await p.evaluate(() => new Promise((res) => {
    const out = { lcp: 0, el: '' }
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { out.lcp = Math.round(e.startTime); out.el = e.element ? e.element.tagName + '.' + String(e.element.className).slice(0, 30) : '?' } }).observe({ type: 'largest-contentful-paint', buffered: true })
    setTimeout(() => res(out), 6000)
  }))
  console.log(label.padEnd(22), JSON.stringify(r))
  await ctx.close()
}

await run('default (intro)')
await run('intro skipped', { skipIntro: true })
await run('reduced motion', { reduced: true, skipIntro: true })
await b.close()
