# Handoff — VBRAND

State at commit `21cba2e`. Read `README.md` first; this file is the short version.

## Where things stand

Built, verified and green. **Not deployed.**

- 13 scenes, 8 DOM sections, one continuous camera move.
- 6 services with individual CTAs that prefill the contact form.
- 4 demonstration projects with four genuinely different case-study compositions.
- Contact form with a real server-validated endpoint, plus an honest "draft, not sent"
  mode when no endpoint is configured.
- SEO artefacts, security headers, OG card rendered from the live page.

## Run

```bash
npm install
npm run dev                                  # http://localhost:5173
npm run build && npx vite preview --port 4180
```

Node 22+. No env vars needed. Nothing calls a third party at runtime.

## Verify (needs a preview server on :4180)

```bash
npm run typecheck
npm run test:inquiry      # 20/20 server checks
npm run test:e2e-form     # rebuilds with the endpoint, submits through the UI
npm run qa:audit          # per-scene pixels, draw calls, overflow at 3 widths
npm run qa:a11y           # contrast + tap targets, 2 widths
npm run qa:perf           # median frame time per scene
npm run qa:lcp            # LCP/CLS, 3 runs
npm run qa:interactions   # deep links, focus trap, form, reduced motion, no-WebGL
```

Last results: 20/20 server, 0 contrast failures, 60 fps every scene (1–4% hitches),
LCP median ~1.1 s, CLS ~0.007, 0 console errors.

## Things that will bite you

1. **`[data-act]` order drives the camera.** `src/App.tsx` and `CAM_KEYS` in
   `src/three/path.ts` must stay in the same order — 13 acts. Add a section, add a key.
2. **Tailwind silently drops unknown colour-opacity steps.** `/55`, `/62`, `/68` were being
   discarded and secondary text rendered at full brightness. The scale is declared in
   `tailwind.config.js`; adding `/40` without registering it fails invisibly. Re-run
   `qa:a11y` after touching the type ramp.
3. **The frame-rate probe needs its anti-throttling flags.** Chromium throttles rAF to 1 fps
   when its window is occluded, which once produced a "13 fps" reading on a healthy build.
   The flags and the median-based reporting are in `scripts/perf.mjs` — do not "simplify"
   them back to a mean.
4. **The hero headline is the LCP element.** It was hidden behind an opaque intro curtain,
   which measured 6.3 s. The curtain is now 380 ms + 320 ms and the headline is painted
   before it lifts. Do not re-add an opacity gate to the hero lines.
5. `sessionStorage` is guarded — the page must survive private mode and sandboxed iframes.

## Before going live

1. Point `VITE_INQUIRY_ENDPOINT` at a deployed `server/inquiry.mjs` and set `INQUIRY_WEBHOOK`.
   Deploy notes in `server/README.md`.
2. Replace `https://vbrand.design` in `index.html`, `robots.txt`, `sitemap.xml`, JSON-LD.
3. Serve `public/_headers` (Netlify/Cloudflare) or mirror those headers at the edge.
4. Replace the four demonstration projects in `src/content/site.ts` with real work. Each needs
   its own `palette` (three colours) and `layout` (`packaging` | `architectural` | `editorial`
   | `interface`). Flip `outcome.verified` only for work whose results you can stand behind,
   and delete the "concept direction" note for those.
5. Re-run `qa:perf` on the real hardware you expect, and `art:og` after any headline change.

## Deliberate omissions

No physics, no post-processing, no CMS, no animation library beyond GSAP + CSS. Blender is
installed and unused — the A is parametric on purpose (see README "Deliberate deviations").
