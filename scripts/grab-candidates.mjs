import { chromium } from 'playwright-core'
import fs from 'node:fs'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'

const QUERIES = [
  ['arch', 'concrete brutalist architecture facade'],
  ['magazine', 'open magazine spread editorial design'],
  ['device', 'laptop on desk dark minimal workspace'],
  ['package', 'product packaging boxes studio still life'],
  ['film', 'film production camera crew on set'],
  ['portrait-dark', 'portrait man black background studio'],
  ['portrait-natural', 'portrait woman window light natural'],
  ['sketch', 'designer sketching logo notebook pencil'],
  ['billboard', 'large billboard poster in city street'],
  ['creative-team', 'creative team meeting studio table'],
  ['signage', 'minimal shop signage facade typography'],
  ['texture-paper', 'paper texture close up cream'],
]

const browser = await chromium.launch({ executablePath: EXE, headless: true })
const all = {}

for (const [key, q] of QUERIES) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1200 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  })
  const page = await ctx.newPage()
  try {
    await page.goto(`https://unsplash.com/s/photos/${encodeURIComponent(q)}?license=free`, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForTimeout(3000)
    const items = await page.evaluate(() =>
      Array.from(document.querySelectorAll('figure img, a[href*="/photos/"] img'))
        .map((img) => ({ src: (img.currentSrc || img.src || '').split('?')[0], alt: img.alt || '' }))
        .filter((i) => i.src.includes('images.unsplash.com/photo-') && i.alt.length > 12),
    )
    const seen = new Set()
    all[key] = items.filter((i) => (seen.has(i.src) ? false : seen.add(i.src))).slice(0, 5)
    console.log(`\n## ${key}`)
    all[key].forEach((i, n) => console.log(` ${n}. ${i.alt.slice(0, 80)} :: ${i.src.split('photo-')[1]}`))
  } catch (e) {
    console.log(`${key}: FAIL`)
  }
  await ctx.close()
}

await browser.close()
fs.writeFileSync('research/candidates.json', JSON.stringify(all, null, 2))
