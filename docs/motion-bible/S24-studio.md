# S24 — The Studio

`Studio.tsx` (a custom `<section data-act="studio" id="studio">`) · act 24 · camera key 24 `[13, 3.0, -14]` → `[0, 1, 2]` · `StudioStage` in `src/three/stages/mark.tsx`.

> Philosophy on the left (`STUDIO_PHILOSOPHY`), the studio description, a
> 'What we do not do' list and the no-team-page note on the right; then the
> six-stage process from `PROCESS_STEPS` (Discovery → Strategy → Direction →
> Creation → Delivery → Optimisation) each with an `out` artefact; then
> collaboration and engagements.

## A. Scene intention

1. The visitor should understand how the engagement actually runs and what each stage hands over.
2. The visitor should feel a small studio with a short chain, not an agency with departments.
3. The main subject is the six-stage process register, and the philosophy above it.
4. The metaphor is a working studio: the room returns around the visitor as the argument narrows to a method.
5. The environment's purpose is the studio itself — the third act in which the world is a place rather than a diagram.
6. Text carries the deliverables: every stage ends in a named artefact (`Findings`, `Position paper`, `Chosen direction`, `Delivered system`, `Handover`, `Quarterly review`).
7. The scene must avoid six identical boxes while keeping the stage order legible — the fix is that each cell carries a different artefact name at the top right, an uppercase display name and a different body length, so the register reads as a process sheet rather than a card grid.
8. Success is a visitor who can say what they receive at the end of stage three.
9. Failure is a hero team photo or a founding myth — both are explicitly refused by the section's own copy.
10. The scene exists to make the studio accountable before the closing ask.

## B. Environment construction

11. Background: `#101010`; the process register uses `gap-px bg-paper/10` hairlines on `bg-obsidian` cells with `rounded-sm overflow-hidden`.
12. Foreground: philosophy (left, `lg:col-span-6`) and studio copy (right, `lg:col-span-5 lg:col-start-8`).
13. Midground: `StudioStage` — a room-scale environment with a floor and light shafts.
14. Floor: a visible floor plane at the studio's level, the only stage with a true floor.
15. Wall: distant vertical faces suggesting a studio wall.
16. Lighting: warm tungsten with a cool rim — daylight through a high window.
17. Depth: the room is deep; the visitor stands inside it rather than looking at it.
18. Materials: paper, concrete graphite, one lime accent.
19. Geometry: the richest stage after the hero — it is the only place the world stops being abstract.
20. Placement: around and behind the copy; the scrim is not used here (the section has no scrim) so the room is at full brightness behind the text columns.
21. Negative space: `py-[10vh] md:py-[14vh]`, `mt-20` between blocks, `mt-8` inside columns.
22. Hierarchy: label → `display-md` claim split across two lines → the display-statement paragraph → studio copy → 'What we do not do' → the mono note → 'How the work runs' → six stages → collaboration.
23. Must not appear: team photos, office photographs, a founding story, or a client-count claim.
24. The claim is split with `STUDIO_PHILOSOPHY.claim.split('. ')` into two `display-md` lines — 'Small studio.' / 'Short chain.' — so the h2 reads as two statements.
25. The mono note ('No team page, no office photographs, no founding myth. Collaborators are named in the proposal, not on a website.') is the section's honesty clause and sits under a hairline.

## C. Camera choreography

26. Initial position: key 24 `[13, 3.0, -14]`.
27. Initial target: `[0, 1, 2]` — looking back toward the origin, so the room opens out ahead.
28. Field of view 44° at key 24.
29. Entrance: the canvas returns after two light scenes; the fade-in is driven by act distance, so the room arrives slowly behind the philosophy.
30. Main path: key 24 → key 25 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the room's floor line sits below the copy; the light shafts fall across the right column.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the floor's horizon aligns with the process register's top hairline.
36. Final position: key 25 approach `[0, 0.7, 16]` — the closing return.
37. Reverse: retraces exactly, and the canvas fades back out into the light section at act 23.
38. Transition to S25: `StudioStage` fades via `stageEase(24, 0.55)` while `ClosingStage` (act 25) fades in on the same camera curve.
39. This is the only scene between act 22 and act 25 where the canvas renders; its reappearance is the visual answer to 'the studio is the work'.
40. Reduced motion: damping off; the room is static.

## D. Motion graphics

41. Philosophy label, claim and statement reveal with the header batch.
42. The six process cells are `li[data-reveal]` with `--d: i * 55ms` — the second-fastest stagger in the build, because six cells across three columns should resolve as a sweep rather than a queue.
43. Each cell has `transition-colors duration-500 hover:bg-[#151515]` — hover lightens the whole cell, including its artefact name.
44. The stage number is a `label` in lime at top left; the artefact is 0.70rem mono at 0.58 top right. The pair states 'when' and 'what you get'.
45. The stage name is uppercase display at 1.15rem with 0.02em tracking — the only uppercase display type in the narrative sections, which is what distinguishes the process register from every other list.
46. Scroll-progress: reveal-only.
47. Reverse: revealed cells stay revealed.
48. Exit: the register scrolls out above the collaboration block.
49. Under reduced motion the reveals resolve instantly; the hover colour stays.
50. The 'Every stage ends in something you own' label at the right of the register's header states the rule the six cells demonstrate.
51. Cell body copy is 0.84rem at 0.58 — the lowest readable weight in the build, acceptable because the artefact and the name carry the information.
52. The collaboration block and engagements follow at `mt-20`; they are secondary to the process and are not part of the six-stage register.
53. The right column's studio copy is 0.92rem at 0.72 — the strongest body weight in any dark scene, because the studio's description is the section's substance.
54. The '×' markers on the 'What we do not do' list are lime mono and `aria-hidden`.

## E. Interaction

55. No controls beyond the page. The register is read.
56. Hover: cell background lightens; no cursor change, no click.
57. Keyboard: nothing focusable in the register; the collaboration block may contain links (handled by their own components).
58. Touch: cells are static on touch, which is correct — the hover carries no information.
59. Responsive: `sm:grid-cols-2 xl:grid-cols-3` — two columns on tablets, three on wide screens; at 1024 px the register is two columns and the six stages read as three rows.
60. Feedback: hover colour only.
61. Error states: `PROCESS_STEPS` must have six entries and each `n` must match its position; the numbers are data, not derived.
62. Accessibility: the register is an `ol`; the numbers are visible text; the artefact names are text; the hover is decorative.
63. The claim's `.split('. ')` assumes exactly one period-space in `STUDIO_PHILOSOPHY.claim`; a claim with a second sentence would silently drop text after the second split element — a content-editing hazard worth noting.
64. Contrast: body at 0.84rem `/58` and studio copy at 0.92rem `/72`; both measured AA.

## F. Visual validation

65. At entry: label, the two-line claim and the display statement.
66. At midpoint: the studio copy, the 'What we do not do' list and the first row of process cells.
67. At settled: all six stages plus the collaboration block.
68. At exit: the register is above the fold and the closing scene arrives.
69. Never overlap: the room is behind the copy but the copy sits on the section's own `z-10` layer with no transparency, so the room never crosses letterforms at the left column; the right column does sit over the room's light shafts, which are low-contrast by design.
70. Must remain readable: the artefact line at 0.70rem `/58` and the cell body at 0.84rem `/58`.
71. Evidence: `shots/qa-css/desktop-studio.png` and `mobile-studio.png`.
72. Evidence: `qa:audit` scene 24 no overflow; `qa:a11y` no contrast failures.
73. Regression to watch: the uppercase stage names are the widest type in a `xl:grid-cols-3` cell; a longer name than 'Optimisation' would wrap and break the register's rhythm.
74. The scene is done when a visitor could describe the engagement to a colleague.
