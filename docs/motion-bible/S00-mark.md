# S00 — Mark / Hero

`Hero.tsx` · act `top` · camera key 0 · first `[data-act]` in `App.tsx`.

> Scene-specific. Coordinates come from `src/three/path.ts` (`CAM_KEYS[0]`),
> geometry from `src/three/stages/mark.tsx` (`MarkStage`), type from
> `src/sections/Hero.tsx`, reveals from `src/lib/useReveals.ts`. If a line is
> written here, it is in the build and it names where it lives.

## A. Scene intention

1. The visitor must understand within two seconds that VBRAND is a branding and marketing studio, not a theme and not a product site.
2. The visitor must feel arrival: the space is already lit and occupied, the letter is already there, and the page is only uncovering it.
3. The main subject is the architectural A, centred on `[-2.8, 0.2, 0]` in camera target space, occupying roughly the right half of a 1440x900 frame.
4. The visual metaphor is architecture around a letter: two pylons, nested passage frames, a lime floor ring, and a horizon rule 34 units behind.
5. The environment's purpose is to give the A a scale that type cannot; the headline borrows the room's confidence.
6. Type sits left of frame and geometry sits right; they never share a column above 1024 px, and the dark scrim guarantees contrast where they meet.
7. This scene must not animate the letter. `MarkStage` drifts the floor ring (`rotation.z = t * 0.02`) and breathes it (`scale = 1 + sin(t * 0.24) * 0.012`) and nothing else.
8. The hero is the one scene whose motion is entrance only. Everything after it is scroll-driven, which is what makes the hero read as a title card.
9. Success is one question: can a stranger name the company category after five seconds without scrolling? The eyebrow answers it.
10. Failure is the A competing with the headline for visual weight. The headline must win at first glance because it carries the argument.

## B. Environment construction

11. Background: the `Canvas` clears to `#101010` and `scene.fog = new THREE.Fog('#101010', 22, counts.fogFar)` swallows the passage frames into obsidian.
12. `MarkStage` renders a lime floor ring at `[0, -7.35, 0]` using `ringGeometry(8.2, 8.34, 96)`, `opacity 0.18`, `DoubleSide`, `toneMapped={false}`.
13. A second inner ring sits at the same height, `ringGeometry(3.4, 3.44, 72)`, `opacity 0.1` — a quiet registration mark beneath the letter.
14. Two pylons at `x = ±13.5`, `y = 1.5`, `z = -20` and `z = -23`, each `Bar w=0.34 h=22`, rotated `±0.16` rad, with a 0.02-wide lime glow edge offset `[0.2, 0, 0.2]`.
15. The passage is seven nested frames from `z = -13` to `z = -40.6` (step `-4.6`), expanding `w: 9 → 25` and `h: 6.5 → 17.5` with edge opacity `0.26 → 0.10`.
16. Each passage frame is four `Bar` edges (`d = 0.06`, material `glow`) plus an inner plane of `LIME` at `opacity = o * 0.12`, so it reads as light haze rather than a wall.
17. The seventh frame (`i === 6`) carries a vertical lime divider `Bar w=0.03 h=f.h` at `z = f.z + 0.1` — the spine the camera later flies along.
18. Horizon rule: `Bar w=64 h=0.012 d=0.012` at `[0, -7.3, -34]` with `mats.glow`; it closes the room without asking to be looked at.
19. Lighting: `ambientLight 0.42`, key `directionalLight [6, 9, 7] 1.9 #fffaf2`, fill `[-8, 3, -6] 1.15 #9fb8ff`, lime `pointLight [-6.5, 1.5, 4] 26` distance 26, rim `pointLight [0, 2.5, -9] 40` distance 34.
20. The environment map is baked once from four `Lightformer`s (`rect 3.4` overhead, `rect 1.6` left, `rect 1.3` right, `circle 2.6` lime below) at `counts.envResolution`.
21. Depth: the nearest geometry is the floor ring at 21.5 units from the camera; the furthest is the horizon rule at roughly 55 units. A very deep first frame.
22. Materials are shared through `useKit()`: `mats.glow` (emissive white, `toneMapped=false`), `mats.lime`, `mats.steel`, `mats.graphite`, `mats.paper`, `mats.ink`, `mats.silver`.
23. Geometry budget: rings are `ringGeometry` at 96 and 72 segments, bars are box meshes; the hero stays under 30 draw calls in `qa:audit`.
24. No instancing here. The hero is deliberately sparse so the A keeps the frame to itself.
25. Negative space is the contract: the left third of the frame is empty except type down to roughly 55 vh.
26. Visual hierarchy is eyebrow → headline → CTA pair → meta row, each a full type-size class apart (`.label` 0.70rem, `.display` clamp 2.9–10.5rem, `.btn` 0.72rem).
27. Must not appear: particles crossing the headline, a logo lockup, a nav bar over the letter, an autoplay video, or any lime surface behind text.
28. `ActGroup act={0} span={1.5}` keeps the whole mark visible until `W.f > 1.5`, so the hero carries into S01 without a pop.

## C. Camera choreography

29. Initial camera position is the `POS_CURVE` sample at `u = 0`: `[3.4, 0.9, 21.5]` — right of centre, slightly above the floor line.
30. Initial target is `TGT_CURVE` at `u = 0`: `[-2.8, 0.2, 0]` — the A's mid-height, left of the camera, which yields the off-axis composition.
31. Field of view at `f = 0` is 34° (`fovAt(0)`), the tightest lens in the journey; it makes the letter monumental.
32. There is no camera entrance animation. The rig starts settled, because a moving camera on load costs LCP and reads as a cutscene.
33. The main path from key 0 to key 1 is `[3.4,0.9,21.5] → [0,-4.4,-10]` targeting `[-2.8,0.2,0] → [0,0.2,-30]`, sampled on a Catmull-Rom curve at tension 0.35.
34. The rig damps by `k = 1 - exp(-delta * (2.7 + min(3.2, |S.vel| * 46)))`, so a flick catches up in about 0.2 s and a slow read drifts in about 0.9 s.
35. Orientation is `lookAt(target)` plus a pointer roll clamped to `±0.03` rad from `W.px` — hand-held, never tilted enough to look accidental.
36. Subject framing: the A's centre lands near 62 % width and 48 % height at 1440x900; at 390 px the target holds the A behind the type block.
37. Camera speed through the hero is the slowest in the file: 30 px of scroll is about 2 % of one act, so leaving takes twice the scroll of a later scene.
38. Easing is the damped follow plus `smoothstep(t)` on the fractional act from `actBlend()`. No extra ease is applied to this leg.
39. Mid-scene (`f = 0.5`) samples between `[3.0, 0.0, 8.6]` and `[1.5, -2.0, -4.0]` — already descending toward the counter.
40. Final position at the boundary is `[0, -4.4, -10]` looking at `[0, 0.2, -30]`, i.e. the camera is inside the letter's counter.
41. Reverse scroll is exact. The path is a pure function of `W.f`, and `W.f` follows the scroll in both directions; there is no one-shot tween anywhere on the path.
42. The transition into S01 is not a cross-fade. It is the camera passing through the A, and `canvasOpacity` holds 1 until `f = 21.45`.
43. Reduced motion sets `k = 1` and removes pointer parallax and roll; the composition must still read as this frame at `f = 0`.
44. Beyond act 21.45 the canvas fades to 0 for the light portfolio scenes and returns at 23.9. That is deliberate and unrelated to the hero.

## D. Motion graphics

45. `[data-hero-line]` headline lines start at `yPercent 24`, `opacity 0` and end at `yPercent 0`, `opacity 1`.
46. Headline timing: `duration 0.62`, `stagger 0.05` per line, `ease 'expo.out'`, scroll-independent, fired once on mount.
47. The headline entrance animates `transform` only (no layout property), so it never reflows the grid.
48. `[data-hero-fade]` items (eyebrow, lede, CTA pair, meta row) start at `y 22`, `opacity 0` and end at `y 0`, `opacity 1`.
49. Fade timing: `duration 0.7`, `stagger 0.06`, starting at `'-=0.62'` so the type arrives under an already-settling headline.
50. `defaults: { ease: 'expo.out' }` on the single entrance timeline; `onComplete` clears `willChange` so no layer stays promoted.
51. `willChange: 'transform, opacity'` is applied just before the timeline and removed after it — the only compositor hint in the build.
52. Under `prefers-reduced-motion` the timeline is replaced by `gsap.set([lines, fade], { opacity: 1, yPercent: 0, y: 0 })`. Nothing animates.
53. The 3D A does not scale on entrance. Scaling the mark on load was rejected because it duplicates the type entrance and cheapens the letter.
54. Ring rotation (`t * 0.02` rad/s) and breathing (`±1.2 %` at 0.24 rad/s) are the only ambient loops, and both stop under reduced motion.
55. The hero has no dwell animation. Once settled the section is static, which is what lets it read as a photograph rather than a banner.
56. Exit: the hero type scrolls away at page speed. No pinning, no scroll-jack, no fade.
57. Reverse: the entrance never replays because the timeline is built once per mount; returning to the top shows the settled state.
58. Scroll-progress relationship for the hero is binary. The type is either at rest or gone; the camera supplies the only continuous change.
59. The scrollbar appearing at about 1.4 s shifts the CTA row by about 4.5 px. That is a documented CLS of 0.011 and is not animated away.
60. Stagger order is document order: eyebrow, headline line 1, line 2, lede, CTA, meta. Reordering it would break reading order.

## E. Interaction

61. Primary CTA `Start a project` opens the full-screen inquiry panel through the inquiry context, the same component the contact form posts to.
62. Secondary CTA `Explore the work` calls `scrollToId('work', 60)`, offset so the light section's label is not hidden under the nav.
63. Both CTAs are `min-height 48px` with `border-radius 999px`, and they are the only lime surfaces in the hero.
64. Keyboard: both CTAs are real buttons, in tab order after the nav, with `:focus-visible { outline: 2px solid var(--lime); outline-offset: 3px }`.
65. Pointer: `.btn` shifts `background` one step on hover. No transform, so no reflow and no layout thrash.
66. Touch: the CTA pair stays on one row down to 390 px; wrapping is allowed only if labels grow.
67. Feedback: the inquiry panel is `role="dialog"`, traps focus, and closes on Escape.
68. Error states do not exist in the hero. Validation lives in the closing scene.
69. Accessibility: the hero section is labelled by its own headline id; the canvas is `aria-hidden="true"` and `pointer-events-none`.
70. There is no carousel, no auto-advance and no hidden control. The hero asks for exactly one decision.

## F. Visual validation

71. At entry, eyebrow, full headline, lede, both CTAs and the meta row must be legible against `#101010` with the A behind them.
72. At midpoint (`f = 0.5`) the headline is still fully opaque and unmoved while the A has begun to fill more of the frame.
73. At settled (`t >= 1.2 s`) nothing moves except the ring drift and pointer parallax; `text-paper/62` must stay at or above 4.5 : 1.
74. At exit the type has scrolled off and the frame is A plus passage, so the cut into S01 is type-free.
75. Never overlap: the headline must not enter the A's counter at 1440 px; the `justify-start` container plus `mt-[min(11vh,7.5rem)]` meta row guarantees it.
76. Must remain readable: `.label` at 0.70rem with 0.18em tracking is the smallest type here and passes AA at `text-paper/62`.
77. Automated evidence: `scripts/shots.mjs` writes `desktop-0.png` and `mobile-0.png`; `qa:audit` reports draw calls and `over: -9` (no horizontal overflow).
78. Manual evidence: the hero frame in `shots/qa-css/` reads with the A fully inside the frame and no clipped descenders.
79. Regression to watch: an absolutely positioned badge would steal the CTA's tab position. Keep additions inside the meta row.
80. The scene is done when the snapshot shows mark, passage and headline in one legible composition at both 1440x900 and 390x844.
