# S04 — Position

`Position.tsx` (custom `<section data-act="position">`) · act 4 · camera key 4 · `PositionStage` in `src/three/stages/story.tsx`.

> The three principles are `PRINCIPLES` in `src/content/site.ts`, rendered as a
> ruled list in `lg:col-span-5`. The claim, lede and body are `POSITION`.

## A. Scene intention

1. The visitor should understand that positioning is a choice made before execution, and that VBRAND's position is a deliberate one against the market.
2. The visitor should feel weight and separation — the monoliths communicate that a position is something a studio stands on.
3. The main subject is the claim on the left, supported by three monoliths in the 3D room.
4. The metaphor is standing stones: few, heavy, and placed, never scattered.
5. The environment's purpose is to give the argument physical mass; the monoliths are the only heavy geometry in the journey so far.
6. Type occupies the left seven columns and the monoliths are framed in the right five, so the claim is read against them rather than over them.
7. The scene must make the camera composition support the claim — at key 4 the camera is at `[10, 4.5, -30]` looking left at `[-1, 3.0, -38]`, which puts the monoliths between the viewer and the argument.
8. Success is a visitor who understands that three principles are three decisions, not three features.
9. Failure is the monoliths reading as decorative pillars — which happens if they are evenly spaced, evenly lit, or lit from the front.
10. The scene exists to convert the transformation diagram into a strategic stance.

## B. Environment construction

11. Background: `#101010`, no scrim beyond the page background, because the monoliths sit to the right of the type column.
12. Foreground: the ruled principles list, each row `border-t border-paper/10` with `first:border-t-0`.
13. Midground: three monoliths from `PositionStage`, each a tall `Bar` with a different width, height and depth ratio.
14. Floor: an implied ground plane from a distant seam; no visible grid — this scene must not repeat S03's lattice.
15. Wall: none; the monoliths are freestanding so their shadows and edges define the space.
16. Lighting: a warm key from the left and a cool rim from behind, so each monolith has a lit face and a dark face.
17. Depth: monoliths between `z = -34` and `z = -42`, camera at `z = -30` — a close, low-angle view that exaggerates height.
18. Materials: graphite with `roughness 0.85` and `metalness 0.1`; the edges catch the rim light, which is what makes them read as stone rather than boxes.
19. Geometry: three boxes, one shared material; this is one of the cheapest scenes in the file and it must stay that way.
20. Placement: staggered in `z` and `x` so no two monoliths share a silhouette from key 4.
21. Negative space: a wide gap between the copy column and the list column above `lg`; the list is `lg:pl-8` so it does not hug the gutter.
22. Hierarchy: lime rule + label, `display-md` claim, larger `clamp(1.15rem,2vw,1.6rem)` lede, body at 0.95rem, then the numbered principles.
23. Must not appear: a fourth monolith, evenly spaced columns, a coloured monolith, or any text inside the 3D.
24. The lime vertical rule beside the body copy (`h-[54px] w-px bg-lime`) is the scene's only lime DOM element and it anchors the claim's edge.
25. Principle numbers are lime and the titles are paper; the bodies are `text-paper/60` — three levels in one row.

## C. Camera choreography

26. Initial position: key 4 `[10, 4.5, -30]` — high and to the right, looking down-left at the stones.
27. Initial target: `[-1, 3.0, -38]` — between the stones and the copy, so the frame balances both.
28. Field of view 50° at key 4, the widest of the opening acts; it fits three monoliths without a fisheye.
29. Entrance: the camera swings right and up out of the S03 lattice, which reads as a step back to look at the layout.
30. Main path: key 4 → key 5 on the shared curve; the camera continues right toward the anatomy cluster.
31. Orientation: `lookAt` plus roll clamp; this is the one leg with a visible lateral swing in the opening third.
32. Subject framing: at 1440 px the tallest monolith's top edge is inside the frame and its base is at the horizon rule.
33. Speed: moderate — faster than S03 because the camera is moving laterally, not reading.
34. Easing: `smoothstep` between keys, so the swing starts and ends soft.
35. Mid-scene: the camera has crossed the axis and the monoliths are edge-on, giving a one-frame sense of passing them.
36. Final position: key 5 approach `[12, 2.8, -54]`, already turning toward anatomy.
37. Reverse: the swing reverses exactly and reads as stepping back left.
38. Transition to S05: `PositionStage` fades via `stageEase(4, 0.55)` as the anatomy stage arrives.
39. No DOM opacity change between S04 and S05; the sections are stacked normally.
40. Reduced motion keeps the swing (scroll-driven) and drops the damping lag.

## D. Motion graphics

41. Label `[data-reveal]`: `opacity 0 → 1`, `y 26px → 0`, duration 1, `expo.out`.
42. Claim `[data-reveal="mask"]`: clip-swept, `start 'top 92%'`, duration 1.15.
43. Lede `[data-reveal]`: same batch as the label, so the two read as one thought.
44. Body `[data-reveal]`: enters with the batch; the lime rule beside it is static and appears with the body, which is intentional — the rule is not animated so the block does not rock.
45. Principles: `li[data-reveal]` with `--d: i * 80ms` on top of the batch `stagger 0.075`, producing a top-to-bottom wave.
46. Timing for the list: first row appears at about `0.15 s` after the block enters; the third row lands by `0.9 s`.
47. Easing is `expo.out` throughout; no bounce, no spring, no overshoot — the scene is about weight, and weight does not bounce.
48. Scroll-progress relationship: one-shot reveal (`once: true`); nothing re-animates on reverse.
49. Monoliths drift at a very low rate (fractions of a degree) to keep the room alive; they do not respond to scroll.
50. Exit: rows and copy scroll out; no fade.
51. Reverse: revealed content stays revealed.
52. Under reduced motion, all reveals resolve instantly and the monoliths stop drifting.
53. The list has no per-row hover or expansion; all three principles are always visible because the argument is comparative.
54. Stagger is uniform at 80 ms; a larger stagger would let the claim leave view before the third principle lands on small screens.

## E. Interaction

55. No controls. The list is informational and must not look interactive.
56. The lime rule is `aria-hidden`; the numbers are read as text before each title.
57. Hover: none.
58. Keyboard: nothing focusable in the section.
59. Touch: the right column drops below the left at `lg` breakpoint; the list keeps its rules so the grouping survives stacking.
60. Feedback: none.
61. Error states: none.
62. Accessibility: `aria-labelledby="position-title"` points at the claim; the principles are an unordered list with `h3` titles.
63. Contrast: bodies at `text-paper/60` on `#101010` pass AA at 0.86rem.
64. Reading order in the DOM is copy then list, which matches the visual at both breakpoints.

## F. Visual validation

65. At entry: label, claim and lede must all be on screen at 1440x900; the first monolith edge must be visible on the right.
66. At midpoint: all three principles visible, monoliths edge-on.
67. At settled: the full list with its third row and body copy legible, no monolith crossing the text column.
68. At exit: the claim has scrolled to the top and the anatomy cluster is entering from the right.
69. Never overlap: monoliths must not enter the left seven columns at 1440 px; at 390 px they are behind the scrim and below 12 % brightness.
70. Must remain readable: `text-paper/60` at 0.86rem is the smallest type and it must not fall below AA.
71. Evidence: `shots/qa-css/desktop-position.png` and `mobile-position.png`.
72. Evidence: `qa:audit` scene 4 `over: -9, off: 0, oob: 0`.
73. Regression to watch: adding a fourth principle breaks the three-stone correspondence — add a stone or leave the list at three.
74. The scene is done when the copy reads as a stance and not as a bullet list of claims.
