import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe' })
const p = await b.newPage()
await p.goto('http://localhost:4180')
const stats = await p.evaluate(async () => {
  const img = new Image(); img.src = '/og.png'; await img.decode()
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0)
  const d = ctx.getImageData(0, 0, c.width, c.height).data
  let sum = 0, lime = 0, bright = 0
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], bl = d[i + 2]
    sum += (r + g + bl) / 3
    if (r > 200 && g > 195) bright++
    if (g > 150 && bl < 130 && r > 120) lime++
  }
  const n = d.length / 4
  return { w: img.width, h: img.height, avg: +(sum / n).toFixed(1), brightPct: +((100 * bright) / n).toFixed(2), limePct: +((100 * lime) / n).toFixed(2) }
})
console.log('OG', JSON.stringify(stats))
await b.close()
