import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const OUT = 'public/img'
fs.mkdirSync(OUT, { recursive: true })

// Each query maps to a slot the site actually needs.
const QUERIES = [
  ['portrait-studio', 'studio portrait dark background editorial'],
  ['portrait-exec', 'confident businesswoman portrait natural light'],
  ['portrait-founder', 'founder portrait black and white'],
  ['campaign-outdoor', 'outdoor advertising campaign billboard city'],
  ['packaging', 'minimal packaging design studio table'],
  ['editorial-print', 'open magazine spread typography'],
  ['social-content', 'content creator filming phone tripod'],
  ['retail-signage', 'retail storefront signage minimal'],
  ['work-desk', 'design studio workspace sketches'],
  ['type-specimen', 'letterpress typography metal type close up'],
  ['motion-set', 'film set lighting production crew'],
  ['texture-dark', 'dark concrete texture minimal'],
]

const browser = await chromium.launch({ executablePath: EXE, headless: true })
const found = []

for (const [key, q] of QUERIES) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  })
  const page = await ctx.newPage()
  try {
    await page.goto(`https://unsplash.com/s/photos/${encodeURIComponent(q)}?license=free`, {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    })
    await page.waitForTimeout(3200)
    const items = await page.evaluate(() =>
      Array.from(document.querySelectorAll('figure img, a[href*="/photos/"] img'))
        .map((img) => ({
          src: img.currentSrc || img.src || '',
          alt: img.alt || '',
        }))
        .filter((i) => i.src.includes('images.unsplash.com/photo-')),
    )
    const seen = new Set()
    const uniq = items.filter((i) => {
      const id = i.src.split('?')[0]
      if (seen.has(id)) return false
      seen.add(id)
      return true
    })
    console.log(`${key}: ${uniq.length} candidates`)
    if (uniq[0]) {
      const id = uniq[0].src.split('?')[0]
      found.push({ key, query: q, base: id, alt: uniq[0].alt, photographer: (uniq[0].alt.match(/photo by ([^o]+?) on Unsplash/i) || [])[1] || '' })
    }
  } catch (e) {
    console.log(`${key}: FAIL ${String(e).slice(0, 90)}`)
  }
  await ctx.close()
}

await browser.close()
fs.writeFileSync('research/images.json', JSON.stringify(found, null, 2))
console.log('\nfound', found.length)
