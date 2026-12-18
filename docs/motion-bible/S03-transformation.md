# S03 — Transformation

`Transformation.tsx` (uses `Scene`) · act 3 · camera key 3 · `TransformationStage` in `src/three/stages/story.tsx`.

> The three diagram cells are `DIAGRAMS` in the component: Scattered (12 bars,
> offset and rotated), Aligned (12 bars, level, lime at 0.55), Recognised (11 bars
> dimmed, the sixth lime at full strength). The steps list on the right is
> `OPENING.transformation.steps`.

## A. Scene intention

1. The visitor should understand that identity becomes influence through repetition, not through addition.
2. The visitor should feel the click of alignment — the same satisfaction as watching a grid snap.
3. The main subject is the three-cell diagram: scattered → aligned → recognised.
4. The metaphor is a dot grid that learns one decision.
5. The environment's purpose is the structured dot field behind the type, which is the 3D expression of the same idea.
6. Text states the claim; geometry demonstrates it. The diagrams are DOM, so they stay crisp and readable at every width.
7. The scene must be understandable without motion, because the diagram is static once revealed.
8. Success is a visitor who understands that a brand is a repeated decision rather than a one-off design.
9. Failure is the diagram reading as decoration, or the three states reading as equal rather than progressive.
10. The scene exists to bridge 'this is the problem' to 'this is the decision'.

## B. Environment construction

11. Background: `#101010` plus the `Scene` scrim, lighter at the bottom so the diagram panel sits on a darker plane than the page.
12. Foreground: the diagram panel (`lg:col-span-8`) and the steps list (`lg:col-span-3 lg:col-start-10`) with a twelve-column gap between them.
13. Midground: `TransformationStage`'s dot field — a regular lattice of small squares that reads as a grid at a glance.
14. Floor: the lattice implies a plane without drawing one; no horizon line is added.
15. Wall: none. This is the most open scene so far, which contrasts with S02's density.
16. Lighting: even, neutral, and slightly brighter than S02; the scene is about clarity, so the room is clearer.
17. Depth: the lattice recedes toward key 4's target, giving the panel a sense of being mounted in space.
18. Materials: dim graphite dots with one lime accent plane that rises as the camera moves.
19. Geometry: one `Bar` element reused across the lattice; draw calls stay in the mid-teens.
20. Placement: lattice excluded from the panel's footprint by depth, not by masking.
21. Negative space: the right gutter between panel and list (`col-start-10`) is deliberate breathing room at `lg` and up.
22. Hierarchy: label, claim, body, then diagram, then the steps list as the quiet counter-argument.
23. Must not appear: an animation that runs before the panel reveals, a fourth cell, numbers on the lattice, or a lime frame.
24. The panel uses `gap-px bg-paper/10` so the cells are separated by a hairline and not by a card border.
25. Each cell's number (`01`, `02`, `03`) sits top-right in lime — the only lime in the panel besides the sixth bar.

## C. Camera choreography

26. Initial position: arriving from key 2 with the camera still low, which puts the lattice's near edge in the lower third.
27. Initial target: continues the interpolation toward key 3's target.
28. Field of view `fovAt(3)`, slightly wider again — the scene is wide and shallow.
29. Entrance: a gentle rise rather than a plunge; the camera lifts the room into view.
30. Main path: key 3 → key 4 on the shared curve.
31. Orientation: level, roll clamp active, no banking.
32. Subject framing: the diagram panel occupies the left two thirds at 1440 px; the lattice fills the right third.
33. Speed: slow, matching S02 — a reading scene.
34. Easing: `smoothstep` plus damping.
35. Mid-scene: the lattice's horizon sits near the vertical centre, so the panel appears to float.
36. Final position: key 4 approach, with the lattice tipping away as the monoliths of S04 arrive.
37. Reverse scroll restores the rise exactly.
38. Transition to S04: the lattice fades via `stageEase(3, 0.55)` while the monoliths fade in; the camera does not stop.
39. No opacity change to the DOM; only the canvas group cross-fades.
40. Reduced motion keeps the camera on the curve with damping disabled.

## D. Motion graphics

41. Diagram cells: each cell is static on load and revealed by `[data-reveal]` on the panel wrapper, so the three states appear together and comparison is instantaneous.
42. Bars: initial transform is set inline — scattered bars `translateY((n*5)%7-3)px rotate((n*11)%9-4deg)`; aligned bars `transform: none`.
43. The scattered state uses per-bar opacity `0.10 + ((n*7)%5)*0.07`, producing an irregular, unreadable field.
44. The aligned state is uniform `rgba(198,255,61,0.55)` — the same hue at one strength, which is what 'one decision' looks like.
45. The recognised state dims eleven bars to `rgba(245,243,239,0.10)` and lights the sixth at full `var(--lime)`.
46. Bars carry `transition-all duration-700`, so if a future state change lands it eases instead of snapping; currently they animate only with the reveal.
47. Timing is owned by `useReveals`: `duration 1`, `ease 'expo.out'`, `stagger 0.075` within the batch.
48. Scroll-progress relationship is one-shot (`once: true`); the diagram does not re-scatter on reverse scroll.
49. Stagger inside the panel is the three cells appearing as one block — splitting them cell by cell would slow comparison.
50. The steps list is a plain `ol` with a hairline rule per row; rows do not individually animate, keeping the list scannable.
51. The third step carries the aside 'each step is cheaper than the last', which is content, not a caption — it must never be truncated.
52. Under reduced motion all reveals resolve immediately.
53. Exit: the panel scrolls away; no out-animation.
54. Reverse: the panel stays revealed.

## E. Interaction

55. No controls in this scene. It is a diagram to be read, not operated.
56. The numbered cells are `div`s, not buttons, so they do not appear clickable.
57. Hover: bars do not respond; a hover would imply a state change that does not exist.
58. Keyboard: nothing focusable; the list is read as text.
59. Touch: the panel stacks to one column below `sm`, then three equal cells above it.
60. Feedback: none.
61. Error states: none.
62. Accessibility: the grid is `aria-hidden`, so screen readers get the cell labels and notes but not twelve decorative bars per cell.
63. The arrow `→` in the steps list is `aria-hidden` and the step text stands alone.
64. Contrast: `text-paper/68` notes and `text-paper/62` labels both pass AA against `bg-obsidian` in `qa:a11y`.

## F. Visual validation

65. At entry: label, claim and lede visible; the panel begins to enter at the bottom of the viewport.
66. At midpoint: all three cells readable side by side, the sixth bar visibly the only bright element in the third cell.
67. At settled: the steps list visible on the right with the 'cheaper than the last' aside legible.
68. At exit: the panel is at the top of the viewport and the lattice has tipped away.
69. Never overlap: the panel and the list never touch; `col-span-8` + `col-start-10` leaves a two-column gutter at `lg`.
70. Must remain readable: the notes at 0.86rem and the aside at 0.70rem uppercase with 0.14em tracking.
71. Evidence: `shots/qa-css/desktop-transformation.png` and `mobile-transformation.png`.
72. Evidence: `qa:audit` scene 3 reports `over: -9` (no overflow) with low draw calls.
73. Regression to watch: adding a fourth diagram cell would make the row 25 % narrower at `sm` and wrap the labels.
74. The scene is done when a visitor can explain the difference between aligned and recognised using the diagram alone.
