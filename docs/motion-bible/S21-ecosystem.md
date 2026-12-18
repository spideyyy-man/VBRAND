# S21 — The Ecosystem

`Ecosystem.tsx` (uses `Scene`) · act 21 · camera key 21 · `EcosystemStage` in `src/three/stages/formats.tsx`.

> Five stages defined locally in `Ecosystem.tsx` (`STAGES`): Positioning, Identity,
> Distribution, Measurement, Optimisation — each with a job and an output.
> `ECOSYSTEM.nodes` supplies the section's five nouns for the claim; the stage
> list is the reading order.

## A. Scene intention

1. The visitor should understand that the five stages form one operating model with a reading order.
2. The visitor should feel the loop closing: stage five changes stage one.
3. The main subject is the five-cell stage register (`lg:col-span-8`).
4. The metaphor is an assembly line that bends back on itself.
5. The environment's purpose is an open ring of five columns.
6. Text carries the job and the output of each stage — the model's evidence.
7. The scene must prevent mobile label overlap: below `md` the five cells stack in one column and the connector arrows flip from `→` to `↓` via `md:hidden` / `hidden md:inline`.
8. Success is a visitor who can name the five stages and their outputs in order.
9. Failure is a decorative node web — the scene is an ordered list, not a diagram, and the numbering carries the order.
10. The scene exists to close the argument: none of the parts works alone.

## B. Environment construction

11. Background: `#101010` plus scrim; the register is `gap-px bg-paper/10 md:grid-cols-5`.
12. Foreground: the five-cell register and the loop line beneath it, plus the right-hand failure list.
13. Midground: `EcosystemStage` — five vertical columns of differing height suggesting an open ring.
14. Floor: a low rule under the columns.
15. Wall: none.
16. Lighting: cool but with a lime edge on the fifth column, matching the loop line.
17. Depth: the columns step in `z` following a shallow arc, so the row bends.
18. Materials: graphite columns with paper top faces and one lime.
19. Geometry: five columns plus one rule.
20. Placement: behind the register, one column per cell, so the 3D and DOM read as one row of five.
21. Negative space: `p-4 md:p-5` per cell; `mt-4 border-t pt-2` before each output line — the output sits in its own zone inside each cell.
22. Hierarchy: label/title/intro → five numbered stages → the ↺ loop line → three failure modes → the closing statement.
23. Must not appear: a sixth stage, a back-arrow drawn between stage five and stage one inside the register (the loop line does that job in words: 'Stage five changes stage one — the loop is the system').
24. Each cell's top row is the number (`01`–`05`) in 0.70rem mono lime plus a connector: `→` on `md` and up, `↓` below.
25. The output line is 0.70rem uppercase mono at 0.62 with a top hairline — visually distinct from the job paragraph, which is sentence case at 0.84rem.

## C. Camera choreography

26. Initial position: key 21 `[0, 3.0, -150]`.
27. Initial target: `[0, 2.2, -140]` — looking back up the axis at the register.
28. Field of view 40° at key 21 — the tightest lens in the build.
29. Entrance: the camera is high and slightly behind; the narrow lens compresses the five columns into a single band, which suits a five-across register.
30. Main path: key 21 → key 22 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the register fills the frame's lower band; the 3D columns read as its continuation.
33. Speed: medium relative to the other acts, because the chapter is ending.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the five columns and the five cells align one-to-one, which is the scene's single compositional event.
36. Final position: key 22 approach `[16, 3.5, -22]` — the return swing toward the editorial chapter.
37. Reverse: retraces exactly.
38. Transition to S22: `EcosystemStage` fades via `stageEase(21, 0.55)`; the canvas itself is hidden at act 22+.
39. `fovAt` interpolates smoothly from 40° at key 21 to the wider editorial keys, so the compressed band opens up as the visitor scrolls out of the influence chapter.
40. Reduced motion: damping off.

## D. Motion graphics

41. Title mask sweep; the register, loop line, failure list and closing statement join the `top 90%` batch.
42. The five cells are not individually staggered; the register is a single object.
43. Connector arrows are static; the `→`/`↓` swap is a CSS breakpoint change, not an animation.
44. The loop line uses a lime `↺` glyph followed by 'Stage five changes stage one — the loop is the system' in 0.70rem uppercase mono — the only place the loop is drawn.
45. Scroll-progress: reveal-only.
46. Reverse: content stays.
47. Exit: the register scrolls out and the light chapter break arrives.
48. Under reduced motion everything resolves instantly.
49. The right-hand failure list uses `border-l border-paper/20 pl-4` for three items: identity without distribution, distribution without identity, content without measurement — each a named failure, not a general caution.
50. The closing statement 'The system is the product. Everything else is a deliverable.' sits under a top border in 1.05rem display at 0.90 — the section's strongest right-column line.
51. Connector arrows at 0.25 opacity are deliberately faint: they are a reading cue, not content.
52. Cell job copy is `text-paper/58` at 0.84rem — the lowest body opacity in the build, justified because the output line beneath is the actionable part.
53. On mobile the cells are separated by hairlines and the `↓` appears in the top-right of every cell except the last, so the reading order is unambiguous without a diagram.
54. Stage numbering in `STAGES` duplicates the index (`n: '01'` and `i` in the template) — both are shown, so a data change to `n` must also preserve the order of the array.

## E. Interaction

55. No controls. The register is read.
56. Hover: none.
57. Keyboard: nothing focusable.
58. Touch: no hover-dependent content; every cell is fully readable when static.
59. Responsive: `md:grid-cols-5` — five across on tablets and up; below `md` a single column with `↓` connectors. This is the section's explicit mobile-overlap requirement and it is satisfied structurally rather than with smaller type.
60. Feedback: none.
61. Error states: none — all content is text.
62. Accessibility: the register is an `ol`, so screen readers get five ordered items with their numbers as text.
63. The arrows are `aria-hidden`; the loop line's `↺` is `aria-hidden` so the sentence reads plainly.
64. Contrast: job text at 0.84rem `/58` and outputs at 0.70rem `/62` are the tightest contrast pairs in the build and are checked in `qa:a11y`.

## F. Visual validation

65. At entry: label, claim, intro and the first two stages on desktop, the first stage on mobile.
66. At midpoint: three to four stages with their jobs and outputs.
67. At settled: all five stages, the loop line, the three failures and the closing statement.
68. At exit: the register is above the fold and the chapter break is arriving.
69. Never overlap: at 390 px the five cells stack and no label collides; the `↓` connectors sit inside each cell's own padding.
70. Must remain readable: job text at 0.84rem and output text at 0.70rem.
71. Evidence: `shots/qa-css/desktop-ecosystem.png` and `mobile-ecosystem.png`.
72. Evidence: `qa:compose` reports scene 21 with no overlapping elements; `qa:a11y` no contrast failures.
73. Regression to watch: the `md:grid-cols-5` breakpoint means each cell is about 140 px wide at 1024 px; a longer stage name than 'Distribution' would wrap to three lines and unbalance the row.
74. The scene is done when a visitor can name the stage their organisation skips.
