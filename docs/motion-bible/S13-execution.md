# S13 — Execution

`Execution.tsx` (uses `Scene`) · act 13 · camera key 13 · `ExecutionStage` in `src/three/stages/formats.tsx`.

> Four channels from `EXECUTION.channels`, each with `name`, `craft` and `test`.
> The left column is a sticky decision card; the right is an `ol` on a
> `border-l` spine with a lime branch stub per channel.

## A. Scene intention

1. The visitor should understand that four channels are one argument in four grammars.
2. The visitor should feel a spine — the scene is a branch diagram made of type, not four cards.
3. The main subject is the sticky 'The one decision' card and the four branch rows beside it.
4. The metaphor is a cable spine: one trunk on the left, four branches drawn by real elements.
5. The environment's purpose is to hold the spine: the 3D stage provides depth behind the branch column without adding new information.
6. Text and diagram are the same object — the `border-l` spine plus absolute-positioned lime stubs are the diagram.
7. The scene must avoid four generic cards; the fix is structural, not decorative — no card frames, no equal boxes, one continuous spine.
8. Success is a visitor who reads all four 'The test' lines, because that is where the argument lives.
9. Failure is the four channels reading as a service list — which is why each carries a craft problem and an acceptance test instead of a description.
10. The scene exists to prove that strategy survives contact with production.

## B. Environment construction

11. Background: `#101010` plus scrim; the sticky card is `border-lime/35`, the only lime border in the section.
12. Foreground: left sticky card (`lg:col-span-4`) and right spine list (`lg:col-span-8`).
13. Midground: `ExecutionStage` — a vertical spine and branch bars in 3D behind the DOM list.
14. Floor: none.
15. Wall: none.
16. Lighting: cooler than the plan room, matching the production register.
17. Depth: the 3D spine sits behind the DOM spine at the same left edge so the two read as one object.
18. Materials: steel spine, lime branch bars at 0.5 opacity — the same colours as the DOM stubs (`bg-lime/50`).
19. Geometry: one long bar plus four short cross bars.
20. Placement: left-aligned with the DOM spine (`pl-6 md:pl-8`), which is the whole point of the echo.
21. Negative space: `py-7` per row and `mt-3` inside the test block; the generous row rhythm is what keeps it from becoming a list of tiles.
22. Hierarchy: label/title/intro → sticky card → four numbered channels → the closing line.
23. Must not appear: card borders on the four rows, per-row images, or icons.
24. The branch stub is a `h-px w-4 md:w-6` absolute lime bar at `top-[2.15rem]`, so it aligns with the channel name's optical centre.
25. The sticky card stops at `lg:top-24`, clear of the navigation.

## C. Camera choreography

26. Initial position: key 13 `[0, 2.4, -72]`.
27. Initial target: `[0, 2.0, -78]` — straight ahead, orthogonal, the most frontal camera in the build.
28. Field of view 44° at key 13.
29. Entrance: the camera squares up after the plan room, which reads as facing the work.
30. Main path: key 13 → key 14 on the shared curve.
31. Orientation: dead level; roll clamp has nothing to clamp.
32. Subject framing: the spine occupies the right two thirds, the card the left third.
33. Speed: very slow — this is a reading scene with a long sticky column.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the sticky card holds while the branch rows pass it, which is the moment the 'one decision, four decibels' argument is felt.
36. Final position: key 14 approach `[-6, 2.6, -56]`, a leftward move into art direction.
37. Reverse: retraces exactly.
38. Transition to S14: `ExecutionStage` fades via `stageEase(13, 0.55)`.
39. The sticky card keeps its own reveal; it does not re-animate as rows pass.
40. Reduced motion: damping off; sticky positioning is CSS and unaffected.

## D. Motion graphics

41. Title mask sweep; the sticky card, the list and the closing line join the `top 90%` batch.
42. Branch rows are `li[data-reveal]` with `--d: i * 80ms`, so the spine's branches appear top-down in sequence.
43. The stub is inside the `li`, so it fades in with its row rather than appearing before it.
44. Timing: with the batch stagger (0.075) plus the per-row delay (80 ms), the fourth row lands about 0.6 s after the first.
45. Easing `expo.out` — no bounce; the spine is infrastructure.
46. Scroll-progress: reveal-only; the sticky card is the only scroll-linked element in the DOM section, via `position: sticky` rather than a GSAP scrub.
47. The card does not fade or scale as it sticks — sticky behaviour is spatial, and any extra motion would fight the spine.
48. Reverse: revealed content stays revealed.
49. Exit: the card releases at the end of its column and scrolls away with the list.
50. Under reduced motion the reveals resolve instantly; sticky stays.
51. Stagger is uniform at 80 ms, matching S04 and S11 for a consistent rhythm across number-led lists.
52. The four 'The test' lines are `max-w-[46ch]`, which keeps each test to a comfortable line length on ultra-wide screens.
53. The closing line 'The work is in making them agree — not in making each one louder' is 0.86rem `text-paper/62` and is the scene's thesis in one sentence.
54. No per-channel images: four photographs here would rebuild the card grid the scene exists to avoid.

## E. Interaction

55. No controls beyond the section itself. The sticky card is not a link.
56. Nothing in the section is clickable, so no hover or cursor affordance is needed.
57. Hover: none.
58. Keyboard: nothing focusable.
59. Touch: below `lg` the card un-sticks (it is `lg:sticky` only) and appears above the list; the spine and stubs remain, so the diagram survives stacking.
60. Feedback: none.
61. Error states: `EXECUTION.channels` must be exactly four for the '4 channels · 1 argument' label to be true — that label is a hard constraint on content.
62. Accessibility: the list is an `ol` with real numbering visible as text (`01`–`04`), the stubs are `aria-hidden`, and channel names are `h3`.
63. The 'The test' label is a `span` inside the row, not a `dt`, which keeps the list semantics simple and readable.
64. Contrast: craft labels and test labels at 0.70rem `text-paper/62` pass AA; test bodies at 0.88rem `text-paper/78`.

## F. Visual validation

65. At entry: label, claim, intro, the sticky card and the first channel visible at 1440x900.
66. At midpoint: channels two and three alongside the still-stuck card.
67. At settled: channel four, the closing line, and the card at the top of its column.
68. At exit: the card has released and the art-direction scene is arriving.
69. Never overlap: the sticky card must not cover the branch stubs; it stops at the column edge and the spine starts at `pl-6`.
70. Must remain readable: the test text at 0.88rem `text-paper/78` is the primary evidence in this scene.
71. Evidence: `shots/qa-css/desktop-execution.png` and `mobile-execution.png`.
72. Evidence: `qa:audit` scene 13 no overflow; `qa:a11y` zero long lines.
73. Regression to watch: adding a fifth channel breaks the '4 channels · 1 argument' label and the camera's frontal composition.
74. The scene is done when a visitor can state the test each channel has to pass.
