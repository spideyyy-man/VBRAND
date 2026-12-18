import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const WAIT = Number(process.env.WAIT || 3000)
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
const snap = async () => p.evaluate(() => {
  const out = {}
  const sel = { h1: 'h1', eyebrow: '[data-hero-fade]', lede: '.lede', cta: 'a[href="#contact"], button', shell: '.shell' }
  for (const [k, s] of Object.entries(sel)) {
    const el = document.querySelector(s)
    if (el) { const r = el.getBoundingClientRect(); out[k] = [+r.y.toFixed(1), +r.height.toFixed(1)] }
  }
  const h1 = document.querySelector('h1')
  if (h1) out.h1fs = getComputedStyle(h1).fontSize + '/' + getComputedStyle(h1).lineHeight
  const body = document.body.getBoundingClientRect()
  out.body = [+body.height.toFixed(1)]
  return out
})
await p.goto(URL, { waitUntil: 'commit' })
const samples = []
for (let i = 0; i < 14; i++) {
  samples.push([i * 250, await snap()])
  await p.waitForTimeout(250)
}
for (const [t, s] of samples) console.log(t, JSON.stringify(s))
await b.close()