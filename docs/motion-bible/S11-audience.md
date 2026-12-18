# S11 — Audience

`Audience.tsx` (uses `Scene`, `size="tall"`) · act 11 · camera key 11 · `AudienceStage` in `src/three/stages/editorial.tsx`.

> Four personas from `AUDIENCE.personas` selectable through a `role="tablist"`,
> each paired with a `MESSAGING` entry: the same offer re-written as a first
> sentence plus its strategic implication. `AUDIENCE.note` states that these
> are situations, not invented identities.

## A. Scene intention

1. The visitor should understand that VBRAND sells one offer and changes only the opening sentence.
2. The visitor should feel recognised — one of the four situations should sound like their week.
3. The main subject is the situation panel: situation, trigger, needs, then the rewritten message.
4. The metaphor is four apertures onto the same room; the view changes, the room does not.
5. The environment's purpose is a set of four apertures in the 3D world behind the selector.
6. Text carries the whole argument; the 3D provides a change of light per situation, not new content.
7. The scene must be usable on mobile — the tablist stacks above the panel and each row is a full-width button.
8. Success is a visitor picking their own situation and finding the first sentence more useful than the generic one.
9. Failure is personas with invented names, job titles or faces; `AUDIENCE.note` exists to prevent exactly that reading.
10. The scene exists to convert a category claim into a matched fit.

## B. Environment construction

11. Background: `#101010` plus scrim; the panel is a `gap-px bg-paper/10` stack of cells on `bg-obsidian`.
12. Foreground: the tablist (`lg:col-span-4`) and the panel (`lg:col-span-7 lg:col-start-6`).
13. Midground: `AudienceStage` — aperture planes that read as openings into a lit space.
14. Floor: none; the apertures float.
15. Wall: the aperture frames double as the wall.
16. Lighting: four rim lights, one per aperture, so each has its own cast.
17. Depth: the apertures step back so the nearest one is the active situation.
18. Materials: paper rims and graphite interiors — the interiors must stay dark so the DOM panel never fights them.
19. Geometry: four frames plus rims; the cheapest editorial stage.
20. Placement: behind the panel column, never behind the tablist.
21. Negative space: `gap-y-8` between tablist and panel; the panel uses `p-5` cells with visible hairlines.
22. Hierarchy: label/title/intro → four situations → note → situation + trigger → needs → message + implication.
23. Must not appear: a photo of a persona, a name, an age, a job title, or a demographic statistic.
24. The active row marker is a 6 px dot: `bg-lime` when active, `bg-paper/25` when not — shape constant, colour is the only change, which is acceptable here because `aria-selected` and the text colour also change.
25. `AUDIENCE.note` sits under the tablist in 0.70rem mono — it is the honesty clause and must not be dropped.

## C. Camera choreography

26. Initial position: key 11 `[-12, 2.4, -96]` — the furthest left and deepest camera of the journey.
27. Initial target: `[-16, 1.6, -104]`.
28. Field of view 46° at key 11.
29. Entrance: after S10's long jump the camera settles left, which gives the family of scenes a change of side.
30. Main path: key 11 → key 12 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the apertures sit left of frame, the panel right.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the camera drifts past the aperture row and the frames read edge-on.
36. Final position: key 12 approach `[-4, 2.6, -92]` — moving right again for the blueprint.
37. Reverse: retraces exactly.
38. Transition to S12: `AudienceStage` fades via `stageEase(11, 0.55)`.
39. The selection carriage into 3D is not used here — the apertures do not change with the tab, because the content already changes in the DOM.
40. Reduced motion: damping off; same framing.

## D. Motion graphics

41. Title mask sweep; tablist, note and panel join the `top 90%` batch.
42. Selecting a persona swaps the panel instantly — no cross-fade, so the four cells never show a mixture of two situations.
43. The dot and the row text transition with `transition-colors` at the Tailwind default 150 ms; a longer transition would lag behind a click on a short list.
44. The panel is `aria-live="polite"`, so the changed situation is announced once and not per cell.
45. The situation heading uses `clamp(1.05rem,1.7vw,1.35rem)` so it grows with the viewport but never outranks the section `h2`.
46. Scroll-progress: reveals one-shot; no scroll-driven content change, because changing the shown persona on scroll would steal the visitor's choice.
47. Stagger: none on the four rows.
48. Reverse: the chosen persona persists.
49. Exit: panel scrolls out at page speed.
50. Under reduced motion the swap is instant regardless.
51. The trigger line (`Trigger · {p.trigger}`) sits directly under the situation so cause and situation are read together.
52. The message cell (`How the message changes`) is `bg-obsidian` like the others but carries the highest-contrast text (`text-paper/88`) — it is the payoff of the selection.
53. The closing line 'Same agency, same offer. Different first sentence — because the situation is different.' ties the four states back to one seller.
54. There is no auto-advance and no carousel; a timed rotation would move the content under a reading eye.

## E. Interaction

55. Interactive elements: four `role="tab"` buttons in a `role="tablist"` labelled 'Audience situations'.
56. Selection: `aria-selected`, dot colour, and text colour; three signals.
57. Hover: inactive rows lighten to `text-paper/90`.
58. Keyboard: native buttons; Tab and Enter/Space. There is no arrow-key roving on this list — a known asymmetry with S09, where arrow keys exist because the list is longer and drives a large panel. This is documented, not accidental.
59. Touch: `py-4` full-width rows, comfortably above 44 px; the panel stacks below the list on mobile, which is what makes the scene usable on a phone.
60. Feedback: immediate panel swap and dot move.
61. Error states: `MESSAGING[p.name] ?? { line: '', implication: '' }` keeps a missing entry from crashing, though a missing line would be a content defect.
62. Accessibility: each tab `aria-controls="audience-panel"`, the panel has `role="tabpanel"` and `aria-live="polite"`; the dot is `aria-hidden`.
63. The needs list items use a lime `→` marker that is `aria-hidden`; the text stands alone.
64. No persona has a private detail — the trigger lines are operational situations (a rebrand budget, a speaking invitation), not biographies.

## F. Visual validation

65. At entry: label, title, intro and all four situation names visible.
66. At midpoint: the full situation cell with situation, trigger, and the needs list.
67. At settled: the message and implication cells plus the closing line.
68. At exit: the panel's last cell has cleared the fold; the blueprint is arriving.
69. Never overlap: no aperture may sit behind the tablist text; below `lg` the 3D is behind the scrim and under 12 % brightness.
70. Must remain readable: trigger and note at 0.70rem mono, needs at 0.86rem `text-paper/78`, implication at 0.86rem `text-paper/62`.
71. Evidence: `shots/qa-css/desktop-audience.png` and `mobile-audience.png`.
72. Evidence: `qa:interactions` clicks each of the four tabs and confirms the panel text changes; `qa:a11y` reports zero small tap targets.
73. Regression to watch: adding a fifth persona breaks the four-aperture correspondence and pushes the message cell below the fold on laptops.
74. The scene is done when a visitor can point at one of the four and say 'that is me this quarter'.
