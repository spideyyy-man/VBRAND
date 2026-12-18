# Playwright suite

End-to-end verification for the VBRAND site. Complements the older
`scripts/qa:*.mjs` probes, which print tables for a human to read; this suite
**fails the run** on a regression and can gate CI.

## Run

```bash
# a preview server must be on :4180 (npm run build && npx vite preview --port 4180)
npm run test:e2e              # both projects, ~11 min
npm run test:e2e:desktop      # desktop only
npm run test:e2e:mobile       # mobile only
npm run test:e2e:ui           # interactive watch mode
npm run test:e2e:report       # open the last HTML report
```

Override the target with `QA_URL=http://localhost:4173 npm run test:e2e`.

## What is covered

| File | Checks |
| --- | --- |
| `visual-integrity.spec.ts` | Text clipped by its own box, overlapping text blocks, controls covered by another element, content pushed off-screen horizontally, type under 11px. Swept across all 26 scenes. Also: no page-level horizontal overflow, and display type genuinely dominates body copy. |
| `accessibility.spec.ts` | WCAG AA contrast on every scene, minimum 40px tap targets, skip link on keyboard focus, single `h1` with no skipped heading levels, alt text on images. |
| `interactions.spec.ts` | Nav jumps, case-study open/close/back, deep links, form validation, honest handling of an unsent draft, reduced-motion, WebGL fallback, and a clean console. |

## Notes that matter when editing

- **The intro curtain is skipped on purpose.** It is a full-screen `z-100`
  overlay shown only on a first visit. Left in, it legitimately covers the
  header and makes "occluded control" checks depend on how fast React boots, so
  `loadOnce()` seeds `sessionStorage['vbrnd:intro']`. The project's own
  `scripts/interactions.mjs` does the same.
- **Mobile runs on Chromium at 390×844**, not WebKit. The layout assertions are
  engine-independent, and this avoids a second ~100 MB browser download.
- **The scene sweep loads the page once** and scrolls through the anchors. Doing
  a reload per scene pushed a single spec to 20 s+ and the suite past 30 min.
- **Contrast is measured inside one `page.evaluate`.** As 26 separate round
  trips it took 8+ minutes and timed out; in-page it is ~30 s.
- The overlap scan is O(n²) over visible text leaves, which is why the scene
  sweep takes ~1.6 min. That is the floor for this approach.

## Known non-defects

The giant `VBRAND` footer wordmark is a `<p>`, so naive "largest paragraph"
assertions treat it as body copy. Hierarchy checks here compare against the
median paragraph size under 32px instead.
