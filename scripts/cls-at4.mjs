import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://127.0.0.1:4193'
const b = await chromium.launch({ executablePath: EXE, headless: false, args: ['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
const p = await ctx.newPage()
await p.goto(URL, { waitUntil: 'domcontentloaded' })
const snap = async () => p.evaluate(() => {
  const out = {}
  const put = (k, r) => { out[k] = [+r.y.toFixed(1), +r.x.toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1)] }
  const s = document.querySelector('#top')
  put('sec', s.getBoundingClientRect())
  const inner = s.querySelector('.shell')
  put('shell', inner.getBoundingClientRect())
  for (const el of s.querySelectorAll('[data-hero-fade], h1, [data-hero-line], .btn')) put(String(el.textContent || '').trim().slice(0, 12) + '|' + el.tagName, el.getBoundingClientRect())
  out.shellFS = getComputedStyle(inner).fontSize
  out.shellLH = getComputedStyle(inner).lineHeight
  return out
})
const a = await snap()
await p.waitForTimeout(3000)
const c = await snap()
for (const k of Object.keys(c)) {
  const x = a[k], y = c[k]
  const same = JSON.stringify(x) === JSON.stringify(y)
  console.log((same ? 'same ' : 'DIFF ') + k, JSON.stringify(x), same ? '' : '-> ' + JSON.stringify(y))
}
await b.close()