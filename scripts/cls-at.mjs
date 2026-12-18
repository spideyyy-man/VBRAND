import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const AT = Number(process.env.AT || 1400)
const WAIT = Number(process.env.WAIT || 120)
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.addInitScript(() => {
  window.__sw = []
  const orig = document.fonts.check.bind(document.fonts)
  document.fonts.check = (f, t) => { const r = orig(f, t); if (!r) window.__sw.push([Math.round(performance.now()), f, t ? t.slice(0, 12) : '']) ; return r }
  document.addEventListener('DOMContentLoaded', () => {
    window.__fontsAt0 = Array.from(document.fonts).map((f) => f.family + ':' + f.weight + ':' + f.status)
  })
})
await p.goto(URL, { waitUntil: 'domcontentloaded' })
const snap = async (label) => {
  const r = await p.evaluate(() => {
    const out = []
    const walk = (el) => {
      for (const c of el.childNodes) {
        if (c.nodeType === 3) {
          const rg = document.createRange(); rg.selectNodeContents(c)
          const rc = rg.getBoundingClientRect()
          out.push({ t: c.textContent.trim().slice(0, 18), x: +rc.x.toFixed(1), y: +rc.y.toFixed(1), w: +rc.width.toFixed(1), h: +rc.height.toFixed(1) })
        } else if (c.nodeType === 1 && out.length < 400) walk(c)
      }
    }
    walk(document.querySelector('[data-act="identity"]') || document.body)
    return { fonts: Array.from(document.fonts).filter(f => f.status !== 'unloaded').map(f => f.family + ':' + f.weight + ':' + f.status), ranges: out.filter(o => o.t.length) }
  })
  console.log(label, JSON.stringify(r.fonts), 'ranges=' + r.ranges.length)
  return r.ranges
}
await p.waitForTimeout(AT)
const a = await snap('at' + AT)
await p.waitForTimeout(WAIT)
const ishift = await p.evaluate(() => new Promise((res) => { let s = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (e.hadRecentInput) continue; s += e.value } }).observe({ type: 'layout-shift', buffered: true }); setTimeout(() => res(+(s * 1000).toFixed(2)), 120) }))
const bsnap = await snap('at' + (AT + WAIT))
let moved = 0
for (const x of a) {
  const same = bsnap.filter((z) => z.t === x.t)
  const y = same.find((z) => Math.abs(z.x - x.x) < 1)
  if (y && (Math.abs(y.y - x.y) > 0.5 || Math.abs(y.w - x.w) > 0.5 || Math.abs(y.h - x.h) > 0.5)) { moved++; if (moved < 12) console.log('MOVED', JSON.stringify(x), '->', JSON.stringify(y)) }
}
console.log('moved', moved, 'cumulative-shift', ishift)
await b.close()