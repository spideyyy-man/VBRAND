import { test, expect } from '@playwright/test'

/**
 * Accessibility gates that must hold on every scene, at both viewports.
 *
 * These mirror the manual `qa:a11y` script but as assertions, so a change that
 * drops a label below 4.5:1 or shrinks a control under 40px fails the run
 * instead of needing someone to read a console table.
 */

const SCENES = [
  'identity', 'enter', 'problem', 'transformation', 'position', 'anatomy',
  'perception', 'personal', 'signature', 'services', 'difference', 'audience',
  'blueprint', 'execution', 'art', 'content', 'digital', 'social',
  'distribution', 'engagement', 'growth', 'ecosystem', 'work', 'beforeafter',
  'studio', 'contact',
]


function smallTapTargets() {
  return [...document.querySelectorAll('button, a[href], input, select, textarea')]
    .map((el) => {
      const r = el.getBoundingClientRect()
      const s = getComputedStyle(el)
      const intentionallyHidden =
        s.visibility === 'hidden' ||
        s.display === 'none' ||
        !!el.closest('[aria-hidden="true"]') ||
        (r.width <= 1 && r.height <= 1)
      return {
        el: el.tagName + ' ' + (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24),
        w: Math.round(r.width),
        h: Math.round(r.height),
        counted: r.width > 0 && r.height > 0 && !intentionallyHidden,
      }
    })
    .filter((t) => t.counted && (t.w < 40 || t.h < 40))
}


test.describe('accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(2500)
  })

  test('no text fails contrast on any scene', async ({ page }) => {
    test.setTimeout(240_000)

    // Sweep every scene inside ONE browser evaluation. Doing the scroll+measure
    // as 26 separate round trips made this test take 8+ minutes and time out;
    // in-page it is a few seconds.
    const failures = await page.evaluate(async (scenes: string[]) => {
      const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

      const parse = (c: string) => {
        const m = c.match(/rgba?\(([^)]+)\)/)
        if (!m) return null
        const p = m[1].split(',').map((v) => parseFloat(v))
        return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
      }
      const over = (fg: any, bg: any) => ({
        r: fg.r * fg.a + bg.r * (1 - fg.a),
        g: fg.g * fg.a + bg.g * (1 - fg.a),
        b: fg.b * fg.a + bg.b * (1 - fg.a),
        a: 1,
      })
      const lum = (c: any) => {
        const f = (v: number) => {
          const s = v / 255
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
        }
        return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
      }
      const ratio = (a: any, b: any) => {
        const l1 = lum(a)
        const l2 = lum(b)
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
      }
      const bgOf = (el: Element) => {
        let node: Element | null = el
        let acc: any = null
        while (node && node !== document.documentElement) {
          const c = parse(getComputedStyle(node).backgroundColor)
          if (c && c.a > 0) {
            acc = acc ? over(acc, c) : c
            if (c.a >= 0.999) return acc
          }
          node = node.parentElement
        }
        return acc || { r: 16, g: 16, b: 16, a: 1 }
      }

      const out: any[] = []
      const anchors = scenes
        .map((a) => document.querySelector(`[data-act="${a}"]`))
        .filter(Boolean) as Element[]

      for (const el of anchors) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
        await sleep(320)

        document
          .querySelectorAll('p, li, a, button, label, span.label, dd, dt, figcaption')
          .forEach((node) => {
            const text = (node.textContent || '').trim()
            if (!text || node.children.length > 2) return
            const r = node.getBoundingClientRect()
            if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight) return
            if (node.closest('[aria-hidden="true"]')) return
            const s = getComputedStyle(node)
            if (s.visibility === 'hidden' || s.opacity === '0') return
            const fg0 = parse(s.color)
            if (!fg0) return
            const bg = bgOf(node)
            const size = parseFloat(s.fontSize)
            const bold = parseInt(s.fontWeight, 10) >= 700
            const large = size >= 24 || (size >= 18.66 && bold)
            const c = ratio(over(fg0, bg), bg)
            if (c < (large ? 3 : 4.5)) {
              out.push({ text: text.slice(0, 40), ratio: +c.toFixed(2), size: Math.round(size) })
            }
          })
      }

      const seen = new Set<string>()
      return out.filter((c) => {
        const k = c.text + c.ratio
        if (seen.has(k)) return false
        seen.add(k)
        return true
      })
    }, SCENES)

    expect(failures, `Contrast failures:\n${JSON.stringify(failures, null, 2)}`).toEqual([])
  })

  test('every interactive control is at least 40px', async ({ page }) => {
    const small = await page.evaluate(smallTapTargets)
    expect(small, `Undersized tap targets:\n${JSON.stringify(small, null, 2)}`).toEqual([])
  })

  test('skip link becomes visible on keyboard focus', async ({ page }) => {
    await page.keyboard.press('Tab')
    const skip = page.locator('a[href="#work"]').first()
    await expect(skip).toBeFocused()
    await expect(skip).toBeVisible()
  })

  test('single h1 and no skipped heading levels', async ({ page }) => {
    const levels = await page.evaluate(() =>
      [...document.querySelectorAll('h1,h2,h3,h4')]
        .filter((el) => getComputedStyle(el).display !== 'none')
        .map((el) => Number(el.tagName[1])),
    )
    expect(levels.filter((l) => l === 1)).toHaveLength(1)
    // No jump from h1 straight to h3 etc. within the document order.
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
    }
  })

  test('images have alt text', async ({ page }) => {
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll('img')]
        .filter((img) => img.getAttribute('alt') === null && !img.closest('[aria-hidden="true"]'))
        .map((img) => img.getAttribute('src')),
    )
    expect(missing).toEqual([])
  })
})
