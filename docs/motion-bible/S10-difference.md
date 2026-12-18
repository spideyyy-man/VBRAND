# S10 — Difference

`Difference.tsx` (uses `Scene`, `size="tall"`) · act 10 · camera key 10 · `DifferenceStage` in `src/three/stages/editorial.tsx`.

> The map is real SVG: `DIFFERENCE.plotted` positions four anonymised
> competitors plus VBRAND's own point, in a `0–100` coordinate space drawn
> inside an `aspect-[4/3]` box. Axes are labelled from `DIFFERENCE.axes`.

## A. Scene intention

1. The visitor should understand that VBRAND sits in a specific, arguable position on a map of the market.
2. The visitor should feel analysis rather than assertion — the scene looks like a working document.
3. The main subject is the positioning map, `lg:col-span-7`.
4. The metaphor is a plotted field: competitors as points, the gap as a ring, the claim as the axis.
5. The environment's purpose is a spatial positioning map — four ghosted planes in 3D standing where the plotted points sit.
6. Text states the inputs (the four questions that produce a position); the SVG proves them.
7. The scene must make the gap understandable without explanation — the lime self-point with its 7-unit halo is the only saturated object on the plot.
8. Success is a visitor who can say what VBRAND is *not*.
9. Failure is the map reading as decoration; the `Illustrative map. Competitors anonymised.` line exists so it never reads as market data.
10. The scene exists to turn positioning from a claim into evidence.

## B. Environment construction

11. Background: `#101010` plus scrim; the map sits in a `border-paper/12` frame with `p-4 md:p-6`.
12. Foreground: the map panel and the four inputs list (`lg:col-span-5`).
13. Midground: `DifferenceStage`'s four ghost planes standing at different depths.
14. Floor: none visible; the planes float like pinned sheets.
15. Wall: none.
16. Lighting: cool and flat — analysis lighting, not presentation lighting.
17. Depth: planes between `z = -52` and `z = -66` relative to key 10.
18. Materials: `mats.silver` at low opacity, so the planes are visible but never compete with the map's white grid lines.
19. Geometry: four thin planes plus a glow horizon bar.
20. Placement: planes sit behind the right column, which holds the inputs list — a deliberate low-density zone for the 3D.
21. Negative space: `gap-y-12` between the map and the list; the map panel's own `aspect-[4/3]` keeps its interior airy.
22. Hierarchy: label/title/intro → map → axes → illustrative note → numbered inputs → closing aphorism.
23. Must not appear: real competitor names, a revenue or market-share figure, or a third axis.
24. The self-point is radius `3.4` with a `7`-radius lime ring at `0.35` opacity — the only point with a halo.
25. Plot labels flip to the left when `x > 60` (`textAnchor='end'`), which is why the right-edge label never clips.

## C. Camera choreography

26. Initial position: key 10 `[4, 2.4, -62]`.
27. Initial target: `[11, 1.2, -52]` — looking back toward the previous cluster, which gives the planes a near-edge parallax.
28. Field of view 42° at key 10.
29. Entrance: the camera pulls back from services, so the map feels like the wider view.
30. Main path: key 10 → key 11 on the shared curve — the longest `z` jump in the journey (`-62` to `-96`).
31. Orientation: level, roll clamp active.
32. Subject framing: the map occupies the left two thirds; the planes drift through the right third.
33. Speed: moderate; the long jump reads as travelling to the next room.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the planes are edge-on and the map has scrolled past its centre line.
36. Final position: key 11 approach `[-12, 2.4, -96]` — far left, low, ready for the audience selection.
37. Reverse: retraces the long jump exactly.
38. Transition to S11: `DifferenceStage` fades via `stageEase(10, 0.55)`.
39. The camera's large translation happens while the DOM is scrolling at page speed, so the 3D never appears to rubber-band.
40. Reduced motion: damping off; the same positions, reached instantly.

## D. Motion graphics

41. The SVG has no animation — the plot is a document and animating it would suggest data arriving.
42. Title mask sweep; the map panel, the note and the list join the `top 90%` batch.
43. The inputs list staggers with `--d: n * 70ms` on top of the batch, a faster wave than S04 (80 ms) because four rows read faster than three long ones.
44. The closing aphorism has a lime left border and appears with the batch; it never animates separately, so it does not compete with the list.
45. Axis captions are `justify-between` under the plot: `x` on the left, `y` on the right (honestly labelled as horizontal on the left and vertical on the right).
46. Scroll-progress: reveals one-shot; camera carries progress.
47. Reverse: all revealed content stays visible.
48. No hover states on the plotted points — they are not interactive and must not suggest a tooltip that does not exist.
49. Exit: the panel scrolls out.
50. Under reduced motion the reveals resolve instantly.
51. The 3D planes drift only through the camera, not their own animation; the stage is static.
52. Stagger constant 70 ms chosen so four rows land inside 0.8 s, before the map leaves the fold.
53. The lime closing aphorism is the scene's quiet punchline; it is 1rem display type and must not be enlarged or it will read as a headline competing with the claim.
54. `Illustrative map. Competitors anonymised.` is 0.70rem mono and is not decorative — it is the honesty clause.

## E. Interaction

55. No controls. The map is an exhibit.
56. The SVG is `role="img"` with an `aria-label` describing that it plots four positions and one gap — assistive tech gets the meaning, not the geometry.
57. Hover: none.
58. Keyboard: nothing focusable.
59. Touch: the map scales with its container (`aspect-[4/3]`, `w-full`), so at 390 px the labels stay at `2.6` SVG units which is roughly 11 px — legible but small. This is a known trade-off; the textual inputs restate everything.
60. Feedback: none.
61. Error states: none.
62. Accessibility: the whole argument is duplicated in the inputs list, so the map can fail to be legible and the section still works.
63. The lime is used only for the self-point, its halo and the aphorism border — the same 'this one is ours' convention as elsewhere.
64. Colour is not the only encoding: the self-point is larger (`3.4` vs `2.2`) and labelled differently.

## F. Visual validation

65. At entry: label, claim, intro and the top of the map frame.
66. At midpoint: the whole map with all five points labelled and both axis captions visible.
67. At settled: the four inputs and the closing aphorism.
68. At exit: the map is above the fold; the list occupies the lower half.
69. Never overlap: no plotted label may collide with the halo — labels offset by `+4.5`/`-4` SVG units and flipped at `x > 60`.
70. Must remain readable: axis captions at 0.70rem mono with 0.14em tracking, the illustrative note at the same size, input values at 0.85rem `text-paper/60`.
71. Evidence: `shots/qa-css/desktop-difference.png`, `mobile-difference.png` (captured in `shots/qa-css/mobile-difference.png` after the reveal fix).
72. Evidence: `qa:a11y` reports no contrast failures; `qa:audit` scene 10 no overflow.
73. Regression to watch: adding a sixth plotted point crowds the plot and pushes labels into the halo; the map was tuned for five.
74. The scene is done when a visitor can disagree with the position — which is the test the aphorism names.
