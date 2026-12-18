import { test, expect, type Page } from '@playwright/test'

/**
 * Visual-integrity checks.
 *
 * These encode the properties that "look broken" in practice: text clipped by
 * its own box, two text blocks overlapping, a control covered by something
 * else, content pushed off-screen, and type too small to read.
 *
 * The page is loaded once and every scene is measured in a single pass —
 * reloading per scene costs ~20s each and pushes the suite past any usable
 * run time for no extra coverage.
 */

const SCENES = [
  'identity', 'enter', 'problem', 'transformation', 'position', 'anatomy',
  'perception', 'personal', 'signature', 'services', 'difference', 'audience',
  'blueprint', 'execution', 'art', 'content', 'digital', 'social',
  'distribution', 'engagement', 'growth', 'ecosystem', 'work', 'beforeafter',
  'studio', 'contact',
]

type Defect =
  | { k: 'clip'; t: string; dx: number; dy: number }
  | { k: 'overlap'; a: string; b: string; ox: number; oy: number }
  | { k: 'occluded'; t: string; by: string }
  | { k: 'offx'; t: string; l: number; r: number }
  | { k: 'tiny'; t: string; fs: number }

/** Runs in the browser. Returns only defects in the current viewport. */
function findDefects(): Defect[] {
  const vw = innerWidth
  const vh = innerHeight
  const out: Defect[] = []

  const visible = (el: Element) => {
    const s = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) return false
    if (s.visibility === 'hidden' || s.opacity === '0' || s.display === 'none') return false
    if (el.closest('[aria-hidden="true"]')) return false
    if (r.bottom < 0 || r.top > vh) return false
    return true
  }
  const label = (el: Element) =>
    (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)

  // 1. Text clipped by a hidden-overflow box.
  document.querySelectorAll('h1,h2,h3,h4,p,span,a,button,li').forEach((el) => {
    if (el.children.length) return
    if (!visible(el)) return
    const s = getComputedStyle(el)
    const clipped =
      s.overflow === 'hidden' || s.overflowY === 'hidden' || s.overflowX === 'hidden'
    if (!clipped) return
    const dx = el.scrollWidth - el.clientWidth
    const dy = el.scrollHeight - el.clientHeight
    if (dx > 3 || dy > 3) out.push({ k: 'clip', t: label(el), dx, dy })
  })

  // 2. Two text leaves whose boxes substantially overlap.
  const leaves = [...document.querySelectorAll('h1,h2,h3,p,li')].filter(
    (el) => el.children.length === 0 && visible(el),
  )
  for (let i = 0; i < leaves.length; i++) {
    for (let j = i + 1; j < leaves.length; j++) {
      const a = leaves[i].getBoundingClientRect()
      const b = leaves[j].getBoundingClientRect()
      if (a.left < b.right - 4 && a.right > b.left + 4 && a.top < b.bottom - 4 && a.bottom > b.top + 4) {
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left)
        const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
        if (ox > 24 && oy > 14) {
          out.push({ k: 'overlap', a: label(leaves[i]), b: label(leaves[j]), ox: Math.round(ox), oy: Math.round(oy) })
        }
      }
    }
  }

  // 3. An interactive control whose centre is covered by another element.
  document.querySelectorAll('a[href], button, input, textarea').forEach((el) => {
    if (!visible(el)) return
    const r = el.getBoundingClientRect()
    const cx = Math.min(Math.max(r.left + r.width / 2, 1), vw - 1)
    const cy = Math.min(Math.max(r.top + r.height / 2, 1), vh - 1)
    const hit = document.elementFromPoint(cx, cy)
    if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) {
      if (getComputedStyle(hit).pointerEvents !== 'none') {
        out.push({ k: 'occluded', t: label(el) || el.tagName, by: hit.tagName })
      }
    }
  })

  // 4. Content pushed outside the horizontal viewport.
  document.querySelectorAll('h1,h2,h3,p,img,button,a').forEach((el) => {
    if (!visible(el)) return
    const r = el.getBoundingClientRect()
    if (r.left < -4 || r.right > vw + 4) {
      out.push({ k: 'offx', t: label(el) || el.tagName, l: Math.round(r.left), r: Math.round(r.right) })
    }
  })

  // 5. Readable type: nothing below 11px.
  document.querySelectorAll('p,span,a,li,button,h1,h2,h3,h4').forEach((el) => {
    if (el.children.length || !visible(el)) return
    const t = label(el)
    if (!t) return
    const fs = parseFloat(getComputedStyle(el).fontSize)
    if (fs < 11) out.push({ k: 'tiny', t, fs: Math.round(fs * 10) / 10 })
  })

  return out.slice(0, 12)
}

async function loadOnce(page: Page) {
  // Skip the first-visit intro curtain. It is a full-screen z-100 overlay that
  // legitimately covers the header, so leaving it in makes "occluded"
  // measurements depend on how fast the machine boots React.
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem('vbrnd:intro', '1')
    } catch {
      /* about:blank has no storage access */
    }
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('[data-act="identity"]', { state: 'attached' })
  await page.waitForTimeout(1800)
}

test.describe('visual integrity', () => {
  test('every scene is free of layout defects', async ({ page }) => {
    test.setTimeout(180_000)
    await loadOnce(page)

    const anchors = await page.evaluate(() =>
      [...document.querySelectorAll('[data-act]')].map((el) => ({
        act: el.getAttribute('data-act') as string,
        y: el.getBoundingClientRect().top + window.scrollY,
      })),
    )
    expect(anchors.length).toBe(SCENES.length)

    const failures: Record<string, Defect[]> = {}
    for (const { act, y } of anchors) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
      await page.waitForTimeout(260)
      const defects = await page.evaluate(findDefects)
      if (defects.length) failures[act] = defects
    }

    expect(failures, `Visual defects by scene:\n${JSON.stringify(failures, null, 2)}`).toEqual({})
  })

  test('no horizontal page overflow', async ({ page }) => {
    await loadOnce(page)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)
  })

  test('display type dominates body copy', async ({ page }) => {
    await loadOnce(page)
    const sizes = await page.evaluate(() => {
      const fs = (el: Element) => parseFloat(getComputedStyle(el).fontSize)
      const heads = [...document.querySelectorAll('h1, .display')].map(fs)

      // Compare against *body* paragraphs, not display-sized pull quotes or the
      // oversized footer wordmark (which is a graphic built from a <p>).
      const paras = [...document.querySelectorAll('p')]
        .map(fs)
        .filter((n) => n > 0 && n < 32)
        .sort((a, b) => a - b)
      const median = paras.length ? paras[Math.floor(paras.length / 2)] : 0

      return { biggestHead: Math.max(...heads), medianPara: median }
    })

    // Two independent checks, because ratio alone can pass on a tiny body size:
    // (a) the display face is genuinely large in absolute terms, and
    // (b) it is decisively larger than running body copy.
    // Measured today: 9.9x on desktop, 3.45x on mobile.
    expect(sizes.medianPara).toBeGreaterThan(0)
    expect(sizes.biggestHead).toBeGreaterThanOrEqual(40)
    expect(sizes.biggestHead).toBeGreaterThan(sizes.medianPara * 2.5)
  })
})
