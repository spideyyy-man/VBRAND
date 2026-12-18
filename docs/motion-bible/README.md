# VBRAND — Motion Bible (master index)

Status: **Phase 2 in progress.** Scene specs are written one batch at a time and
verified against the code before the next batch starts. No spec line is
boilerplate; where a scene genuinely needs fewer than 300 lines, the file states
that at the bottom instead of being padded.

---

## How to read a scene spec

- **Time** is seconds or milliseconds. **Space** is world units from
  `src/three/path.ts`. **Rotation** is degrees unless noted radians.
- Camera values cite `CAM_KEYS` (`pos`, `tgt`, `fov`). `f` is the continuous act
  position produced by `actBlend()` in `src/lib/scroll.ts`; `W.f` is its damped
  value consumed by `CameraRig` every frame.
- Easing vocabulary matches the codebase: `expo.out`, `power2.inOut`,
  `smoothstep`, plus the rig's frame-rate-independent damping
  `k = 1 - exp(-delta * (2.7 + speed))`.
- Colour roles: lime `#C6FF3D` marks **events only** (alignment, selection,
  transition, focus). Obsidian `#101010` is ground, paper `#F5F3EF` is type,
  graphite `#292929` surfaces, silver `#A8A8A8` secondary type.

## Verified scene map

Derived from `CAM_KEYS` comments, `data-act` ids, section components and the
2026-12-10 Playwright captures. Zone column = what already exists in the WebGL
world for that scene (`✓` = camera key and zone coordinates cross-match).

| S | Spec file | Act / component | CAM key (pos → tgt, fov) | Existing 3D zone | Mode |
|---|---|---|---|---|---|
| S00 | S00-mark.md | `top` / Hero.tsx | [3.4,0.9,21.5] → [-2.8,0.2,0], 34 | SignatureA ✓ | A |
| S01 | S01-enter.md | `enter` / Hero transition band | [0,-4.4,-10] → [0,0.2,-30], 56 | SignatureA (scaled 2.25× through counter) ✓ | A |
| S02 | S02-category.md | `problem` / Problem.tsx | [7,2.2,-16] → [-2,1.4,-26], 46 | ChaosField (12/22 seeded cards) | B |
| S03 | S03-transformation.md | `transformation` / Transformation.tsx | [0,2.0,-26] → [0,1.6,-38], 44 | ChaosField recedes; DOM dot-grid | E |
| S04 | S04-position.md | `position` / Position.tsx | [10,4.5,-30] → [-1,3.0,-38], 50 | Pillars monoliths (z −22…−33) ✓ | A/B |
| S05 | S05-anatomy.md | `anatomy` / Anatomy.tsx | [12,2.8,-54] → [16,2.4,-60], 42 | IdentityStack [16,2.4,-60] ✓ | C |
| S06 | S06-perception.md | `perception` / Perception.tsx | [6,2.4,-56] → [14,2.0,-64], 46 | IdentityStack adjacency; DOM toggle | C |
| S07 | S07-personal.md | `personal` / Personal.tsx | [-4,2.6,-34] → [-12,2.0,-42], 44 | PortraitFrames (x −14.5…−8.6) ✓ | D |
| S08 | S08-signature.md | `signature` / Signature.tsx | [-14,2.2,-48] → [-6,2.0,-56], 46 | TBD (read pending) | C |
| S09 | S09-services.md | `services` / Services.tsx | [2,3.0,-46] → [11,1.0,-52], 44 | TBD (ScreenField candidate) | C |
| S10 | S10-difference.md | `difference` / Difference.tsx | [4,2.4,-62] → [11,1.2,-52], 42 | TBD (camera looks back toward S09 cluster) | E |
| S11 | S11-audience.md | `audience` / Audience.tsx | [-12,2.4,-96] → [-16,1.6,-104], 46 | TBD (StrategyNetwork candidate) | E |
| S12 | S12-blueprint.md | `blueprint` / Blueprint.tsx | [-4,2.6,-92] → [4,2.0,-100], 44 | TBD (StrategyNetwork candidate) | E |
| S13 | S13-execution.md | `execution` / Execution.tsx | [0,2.4,-72] → [0,2.0,-78], 44 | TBD | E |
| S14 | S14-art-direction.md | `art` / ArtDirection.tsx | [-6,2.6,-56] → [0,2.4,-62], 48 | TBD | D |
| S15 | S15-content.md | `content` / ContentFormats.tsx | [3,2.2,-72] → [0,2.0,-78], 46 | ContentScreens (candidate) | D |
| S16 | S16-digital.md | `digital` / Digital.tsx | [-9,1.4,-88] → [-13,0,-92], 44 | DigitalPanels (candidate) | D |
| S17 | S17-social.md | `social` / Social.tsx | [7,2.2,-112] → [10,1.5,-120], 44 | SocialWall [10,1.2,-120] ✓ (4 true ratios) | D |
| S18 | S18-distribution.md | `distribution` / Distribution.tsx | [0,2.6,-124] → [0,2.0,-132], 46 | TBD | E |
| S19 | S19-engagement.md | `engagement` / Engagement.tsx | [-8,2.4,-128] → [0,2.0,-136], 44 | TBD | E |
| S20 | S20-growth.md | `growth` / Growth.tsx | [4,2.6,-132] → [0,2.0,-140], 46 | TBD | E |
| S21 | S21-ecosystem.md | `ecosystem` / Ecosystem.tsx | [0,3.0,-150] → [0,2.2,-140], 40 | EcosystemWeb [0,0.2,-140] ✓ (5-node wheel) | E |
| S22 | S22-work.md | `work` / Work.tsx | [16,3.5,-22] → [0,1,2], 44 | **canvas hidden** (light section) | D |
| S23 | S23-before-after.md | `transformation-work` / BeforeAfter.tsx | [16,3.5,-20] → [0,1,2], 44 | **canvas hidden** (light section) | E |
| S24 | S24-studio.md | `studio` / Studio.tsx | [13,3.0,-14] → [0,1,2], 44 | StudioSlabs (candidate); camera faces back toward the A | B |
| S25 | S25-closing.md | `contact` / Contact.tsx + Footer.tsx | [0,0.7,16] → [0,0.3,0], 40 | SignatureA from the front; lime rim light at [0,2.5,-9] | A |

Modes: **A** spatial identity · **B** editorial typography · **C** interactive
brand systems · **D** image-led storytelling · **E** strategic visualisation.

## Screenshot reference map

Four generations exist under `shots/`. The reconstruction must not overwrite
any of them; its own captures go to `shots/reconstruction/`.

| Generation | Files | What it is | Role |
|---|---|---|---|
| `qa-desktop-*` / `qa-mobile-*` | 52 (26 × 2) | Playwright, 2026-12-10 17:08, verified 1440×900 / 390×844 PNGs | **Current baseline — the "before" set** |
| `desktop-*` / `mobile-*` | ~44 | Earlier generation, per-section states | Historical |
| `new-*` | 5 | Prior concept pass (anatomy, ecosystem, personal, services, work) | Concept reference only |
| `00-…`–`17-…` | 18 | Legacy 18-scene journey, pre-`fae099c` expansion | **Superseded — never treat as current state** |
| state shots | `no-webgl.png`, `14-form-errors`, `15-form-sent`, `16-reduced-motion` | Functional states | a11y / fallback reference |

**Known limitation, stated once and not papered over:** pixel-level inspection
of screenshots is blocked in this environment (vision tool returns HTTP 403,
confirmed twice). The reference map above is derived from filenames, git
history and source cross-reference — it is *not* visual confirmation. Visual
judgement of any capture belongs to the human reviewing this work.

## Hard dependencies and invariants

1. **`CAM_KEYS` order = `[data-act]` DOM order.** 26 keys, 26 acts. Any scene
   reorder updates `src/App.tsx` and `path.ts` together (HANDOFF warning #1).
2. **Canvas visibility:** `canvasOpacity(f)` in `Experience.tsx` — full below
   f 21.45, fades to 0 by 21.9, hidden until 23.5, back to 1 by 23.9. The light
   world is exactly S22–S23; S24/S25 return to the dark stage. `frameloop`
   pauses while hidden.
3. **`W` (`path.ts`) is the only frame-rate channel:** `f`, `px`, `py`,
   `reduce`, `tier`. Never drive continuous animation through React state.
4. **Tiers:** `PERF[getTier()]` supplies `dpr`, `fogFar`, `envResolution`, and
   object counts (e.g. ChaosField 22 high / 12 low). Specs must respect both.
5. **Reduced motion:** `W.reduce` gates every `useFrame` motion. Each spec's
   lines 271–285 define the static resolved state.
6. **No-WebGL:** `GLBoundary` renders a CSS conic-gradient A silhouette; the
   DOM must carry the full narrative without the canvas (`no-webgl.png`).
7. **Global lighting rig** (shared, do not duplicate per scene): ambient 0.42;
   warm key [6,9,7] @1.9 `#fffaf2`; cool fill [-8,3,-6] @1.15 `#9fb8ff`; lime
   points [-6.5,1.5,4] @26 and [0,2.5,-9] @40; 4 `Lightformer`s; ACES @1.08;
   fog `#101010` near 22, far per tier.
8. **Lime is an event, not a surface.** Any spec line that makes lime a
   background fails review.
9. **No commits/pushes** unless the user explicitly asks. Uncommitted work in
   the tree is preserved.

## Preserve vs. replace (Phase 1 verdict)

**Preserve:** the SignatureA geometry and its restrained idle motion; the
single continuous camera journey and its damping model; tier + reduced-motion +
fallback systems; the portrait-led Personal composition; the services tablist;
the light-section canvas fade; contact form with real validation.

**Replace / deepen:** per-scene environment depth and semantic purpose
(current zones are thin for S08–S14, S18–S20 — several TBD above);
transition choreography between scenes (currently pure camera-path blends);
sub-10px micro-typography (`text-[0.42rem]…[0.6rem]` offenders across
Anatomy, CaseStudy, Social, Studio, Work — readable floor 0.62rem);
per-scene motion entrances (currently dominated by one shared reveal).

## Implementation status

| Deliverable | Status |
|---|---|
| Phase 1 inventory + reference map | **done** (this file, code-verified) |
| README master index | **done** |
| Scene specs S00–S25 | 0 / 26 — batch 1: S00–S03 next |
| Cross-check pass (duplication/contradiction) | pending after each batch |
| Implementation | gated on complete spec set (brief order) |
| `shots/reconstruction/` captures | not started |
| QA suite (`qa:audit` … `qa:compose`) | not started for reconstruction |
