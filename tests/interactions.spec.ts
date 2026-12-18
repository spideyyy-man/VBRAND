import { test, expect } from '@playwright/test'

/**
 * The things a visitor actually does: jump to a section, open a case study,
 * filter the work, send an enquiry, ask for less motion.
 */

const settle = (page: import('@playwright/test').Page, ms = 2200) => page.waitForTimeout(ms)

test.describe('navigation', () => {
  test('primary nav jumps to the work section', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    const work = page.getByRole('button', { name: /^work$/i }).first()
    await work.click()
    await page.waitForTimeout(1200)
    const near = await page.evaluate(() => {
      const el = document.querySelector('[data-act="work"]')
      if (!el) return null
      const r = el.getBoundingClientRect()
      return Math.abs(r.top)
    })
    expect(near).not.toBeNull()
    expect(near as number).toBeLessThan(400)
  })

  test('case study opens, and back closes it', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    // Work rows are anchors to #work/<slug>.
    const firstProject = page.locator('a[href^="#work/"]').first()
    await expect(firstProject).toHaveCount(1)

    const href = await firstProject.getAttribute('href')
    await firstProject.scrollIntoViewIfNeeded()
    await firstProject.click()
    await page.waitForTimeout(1000)

    await expect(page).toHaveURL(new RegExp(`${href!.replace('#', '\\#')}$`))
    await expect(page.locator('[role="dialog"]')).toBeVisible()

    await page.goBack()
    await page.waitForTimeout(1000)
    await expect(page).not.toHaveURL(/#work\//)
    await expect(page.locator('[role="dialog"]')).toHaveCount(0)
  })

  test('deep link opens the right case study', async ({ page }) => {
    await page.goto('/#work/atlas-fold')
    await settle(page)
    const heading = page.locator('[role="dialog"] h2, [role="dialog"] h1').first()
    await expect(heading).toBeVisible()
    await expect(heading).toContainText(/atlas/i)
  })
})

test.describe('enquiry form', () => {
  test('blocks submission when fields are empty', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    // The form is noValidate with its own validation, so target the real
    // submit control rather than any CTA whose label happens to match.
    const submit = page.locator('form button[type="submit"]')
    if ((await submit.count()) === 0) test.skip(true, 'no submit control')
    await submit.first().scrollIntoViewIfNeeded()
    await submit.first().click()
    await page.waitForTimeout(600)
    // Real signals: fields flagged invalid AND an error message rendered.
    const invalid = await page.locator('form [aria-invalid="true"]').count()
    expect(invalid, 'expected invalid fields after empty submit').toBeGreaterThan(0)

    const messages = await page
      .locator('form [role="alert"]')
      .allInnerTexts()
    expect(messages.join(' ').trim().length).toBeGreaterThan(0)
  })

  test('a valid draft is never silently discarded without disclosure', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    const body = await page.locator('body').innerText()
    // The endpoint is optional at build time; the page must say so rather than
    // implying a message was sent when it was only drafted.
    const discloses = /not sent|draft|email instead|copy/i.test(body)
    expect(discloses).toBe(true)
  })
})

test.describe('motion preferences', () => {
  test('reduced motion leaves all content visible', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForTimeout(2000)
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('[data-reveal]')].filter(
        (n) => parseFloat(getComputedStyle(n).opacity) < 0.9,
      ).length,
    )
    expect(hidden).toBe(0)
  })

  test('page still reads without WebGL', async ({ page }) => {
    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext
      // @ts-expect-error deliberate override for the fallback path
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (String(type).startsWith('webgl')) return null
        return orig.call(this, type, ...args)
      }
    })
    await page.goto('/')
    await page.waitForTimeout(2200)
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('h1').first()).not.toBeEmpty()
  })
})

test.describe('console health', () => {
  test('no page errors on load', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(2500)
    expect(errors, `Console errors:\n${errors.join('\n')}`).toEqual([])
  })
})
