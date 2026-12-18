# S12 — Blueprint

`Blueprint.tsx` (uses `Scene`) · act 12 · camera key 12 · `BlueprintStage` in `src/three/stages/formats.tsx`.

> Six nodes on a `0–100` grid (`POS`): purpose `[50,12]`, position `[50,34]`,
> audience `[20,58]`, personality `[80,58]`, voice `[30,82]`, visual `[70,82]`.
> Connections come from `BLUEPRINT.links` and are drawn as 0.35-unit lime
> lines at 0.28 opacity. The diagram is a real strategy tree, not a node cloud.

## A. Scene intention

1. The visitor should understand that a brand strategy is six decisions connected in a specific order.
2. The visitor should feel a plan rather than a mood board.
3. The main subject is the blueprint diagram, `aspect-square`, `lg:col-span-7`.
4. The metaphor is an org chart for decisions — purpose at the top, visual and voice at the bottom.
5. The environment's purpose is a plan room: six nodes rendered in 3D at the same relative coordinates.
6. Text restates every node in words (the list on the right), so the diagram never has to be read alone.
7. The scene must not collide labels: `POS` is hand-tuned so no two labels touch at any width, and the SVG scales uniformly (`aspect-square`, `viewBox 0 0 100 100`).
8. Success is a visitor who understands that purpose is upstream of voice and visual.
9. Failure is a node cloud with no hierarchy — which is why the y-axis is strict (12 → 34 → 58 → 82) and the two branches are symmetric.
10. The scene exists to give the offer a reproducible method.

## B. Environment construction

11. Background: `#101010` plus scrim; the diagram sits in a `border-paper/12` frame with `p-4 md:p-6`.
12. Foreground: the square diagram and the six-node list.
13. Midground: `BlueprintStage` — six small markers in 3D matching the DOM positions.
14. Floor: an implied base pane at the bottom of the node field.
15. Wall: none.
16. Lighting: cool and even; a plan is read, not staged.
17. Depth: the markers recede with the third row furthest back, echoing the diagram's y-axis in world z.
18. Materials: lime markers, paper connective bars at low opacity.
19. Geometry: six markers, five connecting bars — the lightest stage in the build.
20. Placement: the node field sits behind the diagram frame at the same aspect so the two align optically.
21. Negative space: `gap-y-10` between diagram and list; each list row has `border-b` so the six nodes read as a register.
22. Hierarchy: label/title/intro → diagram → six numbered nodes with a line each → the cost-of-missing-node paragraph.
23. Must not appear: a seventh node, an animated pulse on the nodes, or a legend — the numbering is the legend.
24. Node labels are 4.2 SVG units in display type with `-0.2` letter spacing; numbers are 2.4 units mono at 0.45 opacity beneath each node.
25. The connector lines are lime at 0.28 — visible but never brighter than the node dots at full `#C6FF3D`.

## C. Camera choreography

26. Initial position: key 12 `[-4, 2.6, -92]`.
27. Initial target: `[4, 2.0, -100]` — looking slightly right, so the node field's left edge leads.
28. Field of view 44° at key 12.
29. Entrance: the camera swings right from the audience scene, mirroring the previous left move.
30. Main path: key 12 → key 13 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the diagram occupies the left two thirds; markers drift behind its right edge.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the markers align with the diagram's grid lines as the camera passes square-on.
36. Final position: key 13 approach `[0, 2.4, -72]` — a long forward move to execution.
37. Reverse: retraces exactly.
38. Transition to S13: `BlueprintStage` fades via `stageEase(12, 0.55)`.
39. The forward `z` jump (`-92` → `-72`) is the only time the camera moves toward the viewer in the middle act; it reads as stepping back out of the plan room.
40. Reduced motion: damping off.

## D. Motion graphics

41. Title mask sweep; diagram, list and closing paragraph in the `top 90%` batch.
42. The six list rows are not individually staggered — the diagram is the subject, and a staggered list would pull the eye away from it.
43. The SVG has no animation; the diagram is a document and lines that draw themselves would slow the read.
44. The closing paragraph ('When one node is missing, the others get re-decided every quarter') is `text-paper/60` at 0.84rem and carries the argument's cost — it must never be truncated.
45. Scroll-progress: reveal-only; the camera carries progress.
46. Reverse: all revealed content stays.
47. Exit: the diagram leaves the top of the viewport first because it is visually taller.
48. Under reduced motion the reveals resolve instantly.
49. Stagger: none in the DOM; the 3D markers are static geometry.
50. Node numbering is `String(index + 1).padStart(2, '0')`, identical in the SVG and the list — a shared index, so they can never disagree.
51. The label offsets (`y - 4.4` above, `y + 7` below) are fixed so a label never crosses its own dot.
52. Edge nodes (audience `x=20`, personality `x=80`) are inset far enough that their labels do not clip in a square viewBox.
53. The list heading type is 1rem display and the line beneath 0.82rem — small enough to keep the diagram dominant.
54. There is no hover linking diagram to list; the numbering does that work without an interaction cost.

## E. Interaction

55. No controls. The diagram is read.
56. The SVG is `role="img"` with the label 'Brand blueprint: six connected decisions'.
57. Hover: none.
58. Keyboard: nothing focusable.
59. Touch: the square diagram scales with its column, so at 390 px it is roughly 310 px square and the labels sit at about 13 px equivalent — this is the narrow-width risk the brief calls out, and the list below restates everything.
60. Feedback: none.
61. Error states: `POS[n.id]` must exist for every node; a missing key would throw on destructure, so node ids and `POS` keys must stay in sync — they are declared in the same file.
62. Accessibility: the list is an unordered list of six items with `h3`-less display names (they are list titles, not headings), which keeps the outline from gaining six equal-weight entries.
63. Contrast: node lines at 0.68 opacity pass AA at 0.82rem; the closing paragraph at 0.60 passes at 0.84rem.
64. Colour is not the only encoding of hierarchy — vertical position and numbering both carry it.

## F. Visual validation

65. At entry: label, claim, intro and the top two nodes (purpose, position) visible.
66. At midpoint: all six nodes labelled and all connections visible.
67. At settled: the full list with all six lines and the closing paragraph.
68. At exit: the diagram is above the fold; the list occupies the lower half.
69. Never overlap: label-to-label clearance is at least 12 SVG units vertically between rows and 40 horizontally within a row — verified at 390 px in `mobile-blueprint.png`.
70. Must remain readable: node numbers at 2.4 SVG units and 0.45 opacity are the smallest text and remain legible at mobile width.
71. Evidence: `shots/qa-css/desktop-blueprint.png` and `mobile-blueprint.png` (captured after the reveal fix).
72. Evidence: `qa:a11y` zero contrast failures; `qa:audit` scene 12 no overflow.
73. Regression to watch: `BLUEPRINT.links` must only reference keys present in `POS`; an extra link would draw to `undefined` and break the whole SVG.
74. The scene is done when a visitor can explain why purpose comes first.
