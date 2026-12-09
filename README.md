# VBRAND

**Make your brand impossible to ignore.**

An immersive, art-directed 3D experience for a fictional creative studio. One continuous
camera journey through twelve scenes: the signature A, the identity inside it, the
philosophy, five capabilities, the portfolio, a before/after transformation, the studio and
the closing call to action.

Folder is `VBRND`; the brand is written **VBRAND** because the identity is built around the
letter **A** (V + BRAND). The A is the mark, the crossbar is the only accent colour, and the
page opens by flying a camera through its counter.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build
npm run preview    # serve the build
```

Node 22+, no environment variables, no external network calls at runtime — fonts are
self-hosted via `@fontsource`.

---

## Stack (installed, not aspirational)

| Area | Choice |
|---|---|
| App | React 19 + TypeScript 7, Vite 8 |
| 3D | three 0.187 + @react-three/fiber 9 + drei 10 |
| Scroll / motion | GSAP 3.15 + ScrollTrigger |
| Styling | Tailwind 3.4 + a small design-token layer in `src/styles/index.css` |
| Fonts | Space Grotesk (display), Inter (body), IBM Plex Mono (labels) — self-hosted |

Deliberately **not** installed: Framer Motion (GSAP + CSS transitions already cover every
motion need — a second animation runtime would duplicate the system), Rapier (no physical
simulation here adds value), and any state library (the scroll bridge is a plain module
object read inside `useFrame`).

---

## Architecture

```
src/
  App.tsx                  page composition, reveal + scroll wiring, modal state
  main.tsx                 root, adds .js-anim so reveals only hide once JS runs
  brand/SignatureMark.tsx  the A mark + wordmark (SVG, shared by nav / intro / footer)
  content/site.ts          all copy and project data — no strings buried in components
  lib/
    scroll.ts              single scroll store, act blending, anchor measurement
    useReveals.ts          GSAP ScrollTrigger batch reveals + parallax
    device.ts              GPU/perf tier detection, per-tier budgets
    usePrefersReducedMotion.ts
  three/
    Experience.tsx         Canvas, lighting, environment, error boundary, lazy chunk
    CameraRig.tsx          the one continuous camera move
    path.ts                camera keyframes + Catmull-Rom curves + shared world state
    geometry.ts            the extruded A letterform, gradients, seeded random
    Atmosphere.tsx         camera-following skydome + receding grid floor
    SignatureA.tsx         the mark: metal frame, lime inlay, edge drawing
    Dust.tsx               two point clouds (neutral + accent)
    Scenery.tsx            pillars, portrait panels, screen field, network, rings, slabs
  sections/                one component per scene; capabilities/ holds the five blocks
  styles/index.css         tokens, editorial type scale, reveal primitives, chart bars
scripts/                   Playwright QA harness (see below)
```

### How the scroll → 3D link works

There is exactly one source of truth for scroll: a module-level object in `lib/scroll.ts`.
The DOM writes to it on scroll (rAF-throttled); the camera reads it inside `useFrame`.
**No scroll value ever enters React state**, so scrolling cannot cause a re-render of the
page while the GPU is drawing.

`[data-act]` elements mark where each scene begins. `actBlend()` returns a fractional act
(e.g. `3.4` = 40% between scene 3 and 4). That value is damped and sampled from two
Catmull-Rom curves — one for camera position, one for look-at target — so every scene change
is a real camera move instead of a cross-fade. Field of view is interpolated between keys too
(38° on the mark, 56° inside it).

### The twelve scenes → page

| # | Scene | Section | Camera act |
|---|---|---|---|
| 1 | The A | `Hero` | 0 — slow orbit of the mark |
| 2 | Enter the identity | hero transition band | 1 — dives through the counter |
| 3 | The philosophy | `Philosophy` | 2 — past the monoliths |
| 4 | Personal branding | `capabilities/Personal` | 3 — editorial portrait panels |
| 5 | Brand strategy | `capabilities/Strategy` | 4 — connected node field |
| 6 | Content & production | `capabilities/Content` | 5 — floating work surfaces |
| 7 | Digital presence | `capabilities/Digital` | 6 — vertical screen cluster |
| 8 | Growth & influence | `capabilities/Growth` | 7 — expanding rings |
| 9 | Selected work | `Work` (light) | 8 — canvas hidden |
| 10 | The transformation | `Transformation` | 9 — canvas hidden |
| 11 | The studio | `Studio` | 10 — looks back at the mark |
| 12 | Start something different | `Contact` | 11 — closes on the mark |

No scene numbers appear anywhere in the UI. The canvas is faded out and set to
`visibility: hidden` (and `frameloop: never`) across scenes 9–10 so the GPU idles while the
light portfolio section is on screen.

---

## Performance

Measured on the actual development machine — Windows, **Intel Iris Xe integrated graphics**,
1440×900 viewport, production build, Chromium 1255 — using `scripts/perf.mjs`:

| Section | FPS |
|---|---|
| hero (mark) | 59 |
| philosophy | 59 |
| strategy | 60 |
| digital | 60 |
| work (3D off) | 60 |
| contact | 60 |

Per frame: **~61 draw calls, ~5.2k triangles, 15 shader programs, 7 textures.** That is
deliberately tiny because the primary target is integrated graphics.

How the budget is kept:

- **Perf tiering** (`lib/device.ts`) — the GPU renderer string is probed once; integrated /
  mobile GPUs, ≤8 cores or coarse pointers get the light tier (520 dust motes instead of
  1500, 24 network nodes instead of 44, lower DPR cap).
- **Adaptive resolution** — drei `PerformanceMonitor` drops the renderer DPR to 1 if the
  frame rate slips and restores it when it recovers.
- **Data-only animation** — everything animates through direct object mutation in `useFrame`;
  no per-frame React work.
- **Shared resources** — one geometry/material per object type, memoised; explicit disposal
  on unmount for every imperatively created geometry, material and texture.
- **Frustum culling** — scenery is culled normally; the dust cloud is explicitly excluded
  because it is the atmosphere.
- **Idle canvas** — `frameloop: 'never'` while the canvas is invisible.
- **Code split** — the whole WebGL world is a lazy `import()` chunk, so first paint is
  HTML + CSS + type only.
- **No post-processing** — no bloom/SSAO/DOF passes. Glow is emissive + `toneMapped: false`;
  depth is fog plus a real grid floor.

---

## Accessibility

Verified with `scripts/a11y.mjs` across every scroll position at 1440×900 and 390×844:

- **0 text contrast failures** (WCAG AA — 4.5:1 normal, 3:1 large) after raising the whole
  type ramp; the lowest text tone is `paper/55` ≈ 5.5:1 on obsidian.
- **Tap targets** ≥ 24×24 CSS px (WCAG 2.2 AA) everywhere; nav and footer links include
  vertical padding rather than relying on text height.
- **Keyboard**: skip link to the work, visible focus rings, `Escape` closes the mobile menu
  and the case study, focus moves to the dialog's close button and returns to the trigger on
  close, body scroll locks while the dialog is open.
- **The before/after reveal is a native `<input type="range">`** — it works with a mouse, a
  finger and arrow keys, and exposes `aria-valuetext`.
- **Reduced motion**: `prefers-reduced-motion` disables camera damping, easing, the marquee,
  every reveal transition and the intro hold — all 73 reveal nodes render visible, verified.
- **No WebGL**: an error boundary substitutes a CSS artwork of the mark and the rest of the
  page stays fully usable — verified by stubbing `getContext`.

---

## Honesty rules built into the product

This is a **demonstration site** and the interface says so, in the places where a claim would
otherwise be implied:

- The four portfolio projects are original concept pieces. The work section is labelled
  "Demonstration portfolio… not client engagements", and every case study repeats
  "Concept direction. Not a client engagement."
- The growth chart is labelled **Illustrative** with a footnote that it is not client
  performance data. No invented metrics anywhere else.
- No invented team members. The studio section states that collaborators are named in
  proposals.
- The contact form has no backend: it validates, then composes a draft in the visitor's own
  mail app. The button says so.

---

## QA harness

```bash
npm run build
npx vite preview --port 4180 --strictMode   # then, in another shell:

node scripts/verify.mjs        # per-section screenshots + form/modal checks
node scripts/audit.mjs         # draw calls, pixel stats per section, overflow at 3 widths
node scripts/a11y.mjs          # contrast, tap targets, line length at 2 widths
node scripts/perf.mjs          # FPS at six scroll positions
node scripts/interactions.mjs  # skip link, slider, modal focus, nav, reduced motion, no-WebGL
```

They drive the locally cached Chromium (`playwright-core` + the existing `ms-playwright`
browsers) and fail loudly rather than reporting a pass blindly.

---

## Deliberate deviations from the brief

| Brief asked for | What I built | Why |
|---|---|---|
| Blender-authored GLB assets | The A is parametric `ExtrudeGeometry` authored in code | The mark must scale and deform with scroll and sit inside a 5k-triangle budget on integrated graphics. A baked GLB of the same letterform would add a download and lose live control over bevel/scale. Blender 5.3 *is* installed and was audited; the GLB export path is the natural extension if the mark ever needs sculpted detail. |
| Framer Motion + GSAP | GSAP + CSS only | Two animation runtimes for one page is duplication. Framer is not installed. |
| Twelve scrolling pages | Twelve camera acts across eight DOM sections | Scenes 9–10 are light/DOM-led by design; giving them a viewport of 3D would have fought the typography. |
| Rapier physics | none | Nothing on this page benefits from simulation. |
| "Editorial photography, human silhouettes" | Typographic/geometric compositions | There is no licensed photography for this project, and AI-generated portraits would read as fake client work. The art direction is carried by type, colour and 3D instead. |

---

## Known limitations

- The perf numbers above are for the light tier on integrated graphics. A 2× display will
  render at DPR 1.35 and `PerformanceMonitor` will step it down if it cannot hold the frame.
- `tsc` is clean and the production build is warning-free apart from a chunk-size notice for
  the lazy 3D chunk (~989 kB raw / 267 kB gzipped) — expected for three.js.
- The site is single-page; there are no dedicated routes for case studies (they open as
  accessible dialogs).
