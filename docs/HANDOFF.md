# VBRND — handoff

Path: `D:\spideyy\ui ux\VBRND` (brand written VBRAND, folder VBRND)

## State
Complete and verified. `npm install && npm run build` passes (tsc clean).
Run `npm run dev` to work on it, `npm run preview` to serve the build.

## Verified evidence (see README for the full table)
- 59–60 FPS at every act, Intel Iris Xe integrated GPU, production build, 1440x900
- 61 draw calls / 5.2k triangles per frame
- 0 text contrast failures (WCAG AA) at 1440x900 and 390x844
- 0 layout overflow / clipping at 1440, 834, 390
- 0 console or page errors
- reduced-motion and no-WebGL fallbacks both render correctly

## If you continue
- All copy lives in `src/content/site.ts` — no strings in components.
- Camera keyframes: `src/three/path.ts` (`CAM_KEYS`), one entry per act, index must match the
  order of `[data-act]` elements in `App.tsx`.
- Scene budgets: `src/lib/device.ts` (`PERF.low` / `PERF.high`).
- QA: `node scripts/{audit,a11y,perf,verify,interactions}.mjs` against `vite preview :4180`.
- To add a project: append to `PROJECTS` in `site.ts` with its own 3-colour palette; the work
  list, preview panel and case study all derive from it.

## Intentional omissions
No fabricated client results, no invented team, no stock photography. Portfolio pieces are
labelled demonstration work in three places.
