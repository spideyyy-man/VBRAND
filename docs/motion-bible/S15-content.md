# S15 — Content Production

`ContentFormats.tsx` (uses `Scene`) · act 15 · camera key 15 · `ContentStage` in `src/three/stages/formats.tsx`.

> One source hypothesis in a sticky lime-bordered card; eight outputs from
> `CONTENT.outputs`, each a name plus its real proportion (`16:9 · 60–90s`,
> `9:16 · 15–30s`, `4:5 · 6 frames`, `1200 words + images`, `12 frames · 3 crops`,
> `6 hooks · 2 lengths`, `10 slides`, `3 loops · 2s`).

## A. Scene intention

1. The visitor should understand that a shoot is planned as a set of outputs, not as one hero image.
2. The visitor should feel a production board: one source on the left, the outputs swarming right.
3. The main subject is the sticky 'One held idea' card, with the eight outputs as its consequence.
4. The metaphor is a contact sheet of one negative — every output is a cut of the same frame.
5. The environment's purpose is a lit production floor: a grid of small output plates behind the DOM grid.
6. Text carries the ratios; the 3D never draws a frame with a fake aspect ratio.
7. The scene must show that the source dominates. The card is `col-span-4` and visually stronger (lime border, 3vw display type) than any single output at 0.95rem.
8. Success is a visitor who could list four outputs and their proportions.
9. Failure is eight identical cards — the fix is that each output's spec line differs in shape and unit, so the grid reads as a library rather than a template.
10. The scene exists to make production plan-able before it is commissioned.

## B. Environment construction

11. Background: `#101010` plus scrim; the outputs grid uses `gap-px bg-paper/10` so the cells are separated by hairlines, not borders.
12. Foreground: the sticky source card (`lg:col-span-4`) and the output grid (`lg:col-span-8`).
13. Midground: `ContentStage`'s small output plates in a grid echoing the DOM cells.
14. Floor: a low glow line under the plates.
15. Wall: none; the plates float.
16. Lighting: even and warm — production lighting, brighter than the plan room.
17. Depth: plates step back in two rows so the grid has parallax as the camera crosses.
18. Materials: graphite plates with paper rims, one lime plate per row.
19. Geometry: eight plates, eight rims, one glow rule.
20. Placement: behind the right column only; the sticky card sits over the scrim's darkest region.
21. Negative space: `gap-y-10` between card and grid; each output cell has `p-4` and `mt-6` above the name.
22. Hierarchy: label/title/intro → source card → eight numbered outputs → the closing paragraph.
23. Must not appear: fake thumbnails, placeholder image frames, or a ninth output.
24. The output number (`01`–`08`) is 0.70rem mono at 0.58 opacity top-left; the hover dot appears at top-right only on hover.
25. The spec line is uppercase mono at 0.70rem with 0.12em tracking — proportions are metadata, and the styling says so.

## C. Camera choreography

26. Initial position: key 15 `[3, 2.2, -72]`.
27. Initial target: `[0, 2.0, -78]`.
28. Field of view 46° at key 15.
29. Entrance: the camera moves right from the plate wall, settling square-on to the grid.
30. Main path: key 15 → key 16 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the output grid fills the right two thirds; the card sits left over the scrim's darkest 12 %.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the two rows of 3D plates align with the two rows of DOM cells.
36. Final position: key 16 approach `[-9, 1.4, -88]` — a long move left and down into the digital scene.
37. Reverse: retraces exactly.
38. Transition to S16: `ContentStage` fades via `stageEase(15, 0.55)`.
39. The camera's drop from `y = 2.2` to `y = 1.4` is the lowest it goes before the closing frame; it matches the digital scene's near-eye view of a screen.
40. Reduced motion: damping off.

## D. Motion graphics

41. Title mask sweep; the card and grid join the `top 90%` batch.
42. Outputs are `[data-reveal]` with `--d: i * 45ms` — the fastest stagger in the site, because eight cells at 80 ms would take 0.6 s before the last appeared.
43. Combined with the batch stagger (0.075) the eight cells resolve in a diagonal wave across two rows.
44. Hover: `hover:bg-[#151515]` on the cell (`transition-colors duration-500`) and the lime dot fading in at top-right (`bg-lime/0 → bg-lime`).
45. The hover dot is 4 px — a single point of lime that confirms the cell is a unit, not a link.
46. Scroll-progress: reveal-only; the sticky card sticks at `top-24` while the grid passes it.
47. The card does not animate while sticky.
48. Reverse: revealed cells stay revealed; hover resets on leave.
49. Exit: the grid scrolls out beneath the stuck card.
50. Under reduced motion the reveals resolve instantly; hover colours remain.
51. The closing paragraph below the grid is `max-w-[54ch]` — wider than most, because it is a two-sentence argument and short lines would break it into stubs.
52. The card's display type uses `clamp(1.5rem,3vw,2.2rem)` with `leading-[0.95]` — the largest type in the section by design, establishing the source as primary.
53. The '8 outputs' counter is derived content (a literal string) and must be updated if `CONTENT.outputs` changes.
54. Cell height is content-driven; names of one or two words and spec lines of one line keep the grid even without fixed heights.

## E. Interaction

55. No controls. The grid is a catalogue.
56. Cells are `div`s, not links — the hover colour is feedback for scanning, not an affordance to click.
57. Hover exists only where a pointer does; on touch the cells are static, which is correct since no information is behind the hover.
58. Keyboard: nothing focusable.
59. Touch: `sm:grid-cols-2 xl:grid-cols-4` gives two columns on phones and tablets, four on wide screens; the card stacks above the grid below `lg`.
60. Feedback: hover colour plus dot.
61. Error states: none — every output is text.
62. Accessibility: `CONTENT.outputs.map` renders text, so screen readers get the name and spec in order; the hover dot is `aria-hidden`.
63. The spec strings are real units (`16:9`, `9:16`, `4:5`, `1200 words`), so they are meaningful without visual context.
64. Contrast: specs at 0.70rem `text-paper/62` and numbers at 0.58 pass AA on `#101010`.

## F. Visual validation

65. At entry: label, claim, intro and the source card visible; at least the first row of outputs.
66. At midpoint: all eight outputs with names and specs.
67. At settled: the closing paragraph visible with the grid.
68. At exit: the card has released and the grid's last row is at the fold.
69. Never overlap: the 3D plates must not sit in front of the sticky card's text; the card's opaque border and the scrim keep it clean.
70. Must remain readable: the spec line at 0.70rem is the smallest and is the section's substance.
71. Evidence: `shots/qa-css/desktop-content.png` and `mobile-content.png`.
72. Evidence: `qa:a11y` no contrast failures; `qa:audit` scene 15 no overflow.
73. Regression to watch: `xl:grid-cols-4` puts four cells in one row inside a `col-span-8` column; a longer output name would wrap to three lines and unbalance the row.
74. The scene is done when the list could be sent to a producer as a delivery spec.
