# S05 — Anatomy

`Anatomy.tsx` (uses `Scene`) · act 5 · camera key 5 · `AnatomyStage` in `src/three/stages/story.tsx`.

> Five parts (`ANATOMY` in `src/content/narrative.ts`): logo, type, colour, voice,
> position. Each part has a real specimen component in `Anatomy.tsx`
> (`SpecimenMark`, `SpecimenType`, `SpecimenColour`, `SpecimenVoice`,
> `SpecimenPosition`). The selector is a vertical `role="tablist"`.

## A. Scene intention

1. The visitor should understand that a brand is five agreeing decisions and that the logo is the smallest of them.
2. The visitor should feel inspection — this scene is a specimen room, and the visitor is looking at the parts under glass.
3. The main subject is the specimen panel on the right; the selector on the left is the index to it.
4. The metaphor is a laboratory shelf: each part mounted, labelled, and measurable.
5. The environment's purpose is a spatial brand specimen environment — panels floating at different depths behind the DOM specimens.
6. Text and geometry divide cleanly: the DOM is the specimen, the 3D is the room it is displayed in.
7. The scene must make the five-part selector discoverable; a visitor who never selects only ever sees the logo.
8. Success is a visitor clicking at least one non-logo tab and understanding that 'identity' is plural.
9. Failure is the 3D stack drifting out of correspondence with the selected part, which would make the depth decorative.
10. The scene exists to disarm the most common client assumption: that a brand is a logo.

## B. Environment construction

11. Background: `#101010` plus the `Scene` scrim; the specimen panel has its own `border-paper/12` frame so it reads as an object.
12. Foreground: the tablist (left four columns) and the specimen panel (columns 6–12).
13. Midground: `AnatomyStage`'s identity stack — thin plates ordered by depth, representing the layers of a system.
14. Floor: none; the stack floats, which is what makes it read as an exploded diagram rather than architecture.
15. Wall: non-existent — the only enclosure is the camera's depth of field on the plates.
16. Lighting: even key from the upper right, matching the panel's implied light, so the 3D and DOM seem lit by the same lamp.
17. Depth: plates between `z = -56` and `z = -66`; the camera at key 5 `[12, 2.8, -54]` looks past them at `[16, 2.4, -60]`.
18. Materials: paper-like plates (`mats.paper`) alternating with graphite edges; the lime is reserved for the active plate.
19. Geometry: one plate geometry reused six times, each a scaled instance — a few draw calls, no instancing needed.
20. Placement: the stack sits in the right third of the frame so it never sits behind the tablist.
21. Negative space: the tablist column is deliberately airy, with one hairline under each row and no boxes.
22. Hierarchy: label/title/intro from `Scene`, then the numbered selector, then `item.role` under it, then the framed specimen.
23. Must not appear: an image of a logo mock-up, a stock photograph, or a lime surface behind text.
24. Active tab state: number turns lime, title goes `text-paper`, and a lime rule grows from `w-0 opacity-0` to `w-6 opacity-100` on the right.
25. Inactive tabs are `text-paper/68` with `hover:text-paper/85`; the difference is a full text step, not a tint.
26. The panel is `rounded-sm` with `border-paper/12` and `aria-live="polite"`, so a tab change is announced without stealing focus.

## C. Camera choreography

27. Initial position: key 5 `[12, 2.8, -54]`, high right of the anatomy cluster.
28. Initial target: `[16, 2.4, -60]` — past the plates, which puts them in the near field.
29. Field of view 42° at key 5 — a medium lens, close enough that plate edges have perspective.
30. Entrance: the camera turns right out of S04, which reads as moving from the stones to the bench.
31. Main path: key 5 → key 6 on the shared curve.
32. Orientation: level with roll clamp; the turn happens in yaw only.
33. Subject framing: at 1440 px the plates occupy the right 40 % and the specimen panel sits over them at low scrim.
34. Speed: slow — this is the most interactive scene so far and the camera must not invite scrolling away.
35. Easing: `smoothstep`, damping on.
36. Mid-scene: plates have paralleled their edges, reading as a single slab — the moment the 'stack' becomes a 'system'.
37. Final position: key 6 approach `[6, 2.4, -56]`, turning back left toward perception.
38. Reverse: the camera retraces the yaw exactly.
39. Transition to S06: the plates fade via `stageEase(5, 0.55)`; the DOM frame is unchanged.
40. Screenshot compatibility: the specimen panel must be fully readable mid-scroll, so the section is `size="normal"` and not tall.
41. Reduced motion: damping removed; the camera position is a pure function of scroll.

## D. Motion graphics

42. Tablist rows do not animate on scroll; they are revealed as part of the `Scene` body batch.
43. Selection transition: `transition-colors duration-300` on the button (text colour) and `transition-all duration-500` on the lime rule.
44. The rule grows right-to-left from `w-0` at the row's right edge — width animates, which is a layout property but on a 1 px line, so the cost is negligible and the effect is exact.
45. The specimen swap is instant (no cross-fade) because two specimens have different heights; fading would show a half-built panel.
46. The panel's `aria-live="polite"` region updates on selection; screen readers hear the new part name and detail.
47. `item.role` under the tablist changes with the selection, so the left column stays informative rather than static.
48. Scroll reveals: title mask sweep, intro and panel at `top 90%`, one-shot.
49. Stagger: the tablist is one block; staggering tabs would delay the index and slow the first click.
50. Plates drift at a low constant rate; they do not respond to selection, because a 3D state change keyed to a DOM tab would couple two systems for no reader benefit.
51. Exit: the panel scrolls away; the selection persists in React state until unmount.
52. Reverse: the selection is preserved; a visitor scrolling back finds the same specimen.
53. Under reduced motion the colours still cross-fade but the plate drift stops.
54. Colour transitions are limited to 300–500 ms so the interface never feels laggy on selection.
55. No content is hidden by the animation: the inactive tab's text is always at full opacity, only its colour differs.

## E. Interaction

56. Interactive elements: five `role="tab"` buttons inside a `role="tablist"` with `aria-orientation="vertical"` and the label 'Identity parts'.
57. Selection state is `aria-selected` plus the lime number and rule; there is no colour-only signal because the rule also appears.
58. Hover: `hover:text-paper/85` on inactive tabs; the active tab does not change on hover, so hover cannot be confused with selection.
59. Keyboard: each tab is a native button, so Tab moves into the list and Enter/Space activates. There is no roving tabindex, which is a deliberate simplification — arrow-key navigation is not required for a five-row list and adding it would create a focus trap risk.
60. Focus: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime` — visible against both paper and the plate field.
61. Touch: rows are `py-4` at a 1.05–1.35rem type size, giving a tap height above 44 px at every breakpoint.
62. Feedback: immediate colour change plus the growing rule; the panel swaps in the same frame as the click.
63. Error states: none — every tab has a specimen (`SPECIMENS[item.id] ?? SpecimenMark` guards a missing map entry).
64. Accessibility: `aria-controls` points at `spec-${id}` and the panel carries that id plus `role="tabpanel"`.
65. Deep-linking is not supported; the section cannot be opened on a specific tab, which is acceptable because the default (logo) is the argument's starting point.

## F. Visual validation

66. At entry: label, title, intro, all five tabs and the logo specimen visible at 1440x900.
67. At midpoint: the full specimen panel for whichever tab is active, with its detail line visible.
68. At settled: the same, with the lime rule clearly attached to the active row.
69. At exit: the tablist is at the top of the viewport; the panel's bottom border has cleared.
70. Never overlap: the plates must stay behind the panel's right edge and never cross the tablist at 1440 px; below `lg` the stack is behind the scrim.
71. Must remain readable: the detail line at 0.82rem `text-paper/60`, the role line at 0.84rem, the tab numbers at 0.70rem uppercase.
72. Evidence: `shots/qa-css/desktop-anatomy.png` and `mobile-anatomy.png` show the default logo specimen (three grounds plus clear space).
73. Evidence: `qa:a11y` reports no contrast failures at either width; `qa:interactions` confirms the tablist activates all five specimens.
74. Regression to watch: the `SpecimenType` panel is the tallest specimen; if it grows, the panel's bottom border can leave the fold before its detail line is read.
75. The scene is done when a visitor can name all five parts after interacting once.
