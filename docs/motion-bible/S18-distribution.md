# S18 — Distribution

`Distribution.tsx` (uses `Scene`) · act 18 · camera key 18 · `DistributionStage` in `src/three/stages/formats.tsx`.

> One asset node (`THE IDEA`, lime-bordered) on a 1 px connector, branching into
> four routes from `DISTRIBUTION.routes` with `WEIGHT = [1, 1, 1, 1]`. Each route
> has a weight bar of eight 3 px segments, `WEIGHT[i] * 6 = 6` lit — deliberately
> equal, because the four routes are peers, not a ranking.

## A. Scene intention

1. The visitor should understand that reach is a routing decision across four kinds of route.
2. The visitor should feel a distribution board: one source, four exits with different economics.
3. The main subject is the four-route grid (`lg:col-span-8`), with the flow card as its key (`lg:col-span-4`).
4. The metaphor is a junction: one idea entering four routes.
5. The environment's purpose is a routing plane — a hub with four outgoing bars in 3D.
6. Text carries the economics: owned compounds, earned is borrowed, paid is rented, shared borrows credibility.
7. The scene must not bury the flow diagram in a corner — the flow card is a full column, not a thumbnail.
8. Success is a visitor who can say which route compounds and which is rented.
9. Failure is a decorative diagram with no meaning, which is why each route's detail sentence names its cost structure explicitly.
10. The scene exists to shift budget from volume to routing.

## B. Environment construction

11. Background: `#101010` plus scrim; the flow card is `border-paper/12` on `p-6`.
12. Foreground: the flow card (left column) and the four-route grid (right).
13. Midground: `DistributionStage` — a hub and four bars.
14. Floor: a low horizontal rule under the hub.
15. Wall: none.
16. Lighting: neutral, flat lighting appropriate to a schematic.
17. Depth: bars leave the hub at slightly different `z` so the fan reads as a fan.
18. Materials: lime hub, graphite bars with paper rims.
19. Geometry: one hub block, four bars.
20. Placement: centred behind the flow card's column so the hub aligns with the `THE IDEA` chip.
21. Negative space: `gap-2` inside the card's route chips; `gap-px bg-paper/10` between route cells so they read as one register with hairlines.
22. Hierarchy: label/title/intro → flow card → four routes → the closing economics paragraph.
23. Must not appear: a fifth route, a fake performance percentage, or an arrow that implies a direction of money flow (the four routes are parallel, not sequential).
24. The connector is a 1 px `h-10 w-px bg-paper/15` rule from the chip to the chip grid — a line, not an arrow, because nothing flows onward.
25. The hint bar is eight 3 px segments at `rgba(198,255,61,0.5)` lit and `rgba(245,243,239,0.10)` unlit: a unit indicator, not a chart.

## C. Camera choreography

26. Initial position: key 18 `[0, 2.6, -124]`.
27. Initial target: `[0, 2.0, -132]` — dead centre, the most symmetrical framing in the build.
28. Field of view 46° at key 18.
29. Entrance: the camera stops at the centre of the junction, which rewards the head-on composition.
30. Main path: key 18 → key 19 on the shared curve.
31. Orientation: exactly level; roll clamp idle.
32. Subject framing: the four-route grid fills the right two thirds; the flow card sits left over the scrim's darkest band.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the hub's four bars align with the four route cells' left edges.
36. Final position: key 19 approach `[-8, 2.4, -128]` — moving left into the funnel.
37. Reverse: retraces exactly.
38. Transition to S19: `DistributionStage` fades via `stageEase(18, 0.55)`.
39. The symmetry of key 18 is deliberate: the junction is the one moment the camera offers no opinion.
40. Reduced motion: damping off.

## D. Motion graphics

41. Title mask sweep; the flow card, route grid and closing paragraph join the `top 90%` batch.
42. The four routes are not staggered — they are a set of peers and a stagger would imply an order.
43. The weight bars are static: all four read six of eight segments, so no route appears favoured.
44. No hover on the route cells; the sections that need interaction (S09, S11, S16, S19) already have it, and a hover here would suggest a drill-down that does not exist.
45. The closing paragraph carries the argument in one sentence and sits directly under the grid, where the four routes are still in view.
46. Scroll-progress: reveal-only.
47. Reverse: content stays.
48. Exit: the grid scrolls out at page speed.
49. Under reduced motion the reveal resolves instantly.
50. The route cells use `sm:grid-cols-2`, so the four routes read as a 2 × 2 register on tablets and up and as a column on phones.
51. Route names are `h3` at 1.1rem display — one step above the body at 0.85rem, which keeps the four names scannable without turning them into headlines.
52. The flow card's chip is `h-14` (56 px) — big enough that `THE IDEA` at 0.86rem with 0.22em tracking reads as a node rather than a label.
53. The `WEIGHT` constant exists so the bars can be tuned per route later without touching the markup; at launch the plan is equal weight across the four routes.
54. The card's label 'One asset' at `text-paper/62` is the only 0.70rem mono in the left column and mirrors the `label` treatment elsewhere.

## E. Interaction

55. No controls. The diagram is read.
56. Hover: none.
57. Keyboard: nothing focusable.
58. Touch: the flow card stacks above the grid below `lg`, which is the correct order — the key, then the routes.
59. Responsive: at 390 px the card is full width and the four routes are a single column with hairlines.
60. Feedback: none.
61. Error states: none — all content is text or CSS.
62. Accessibility: the flow card is a `div` composition; the arrow-less connector is `aria-hidden`; route names are `h3` inside `div`s within a grid.
63. The eight-segment bar is `aria-hidden` — it is a weight hint, not data, and screen-reader users get the full `detail` sentence instead.
64. Contrast: route details at 0.85rem `text-paper/62` and the numbers at 0.70rem `/58` pass AA.

## F. Visual validation

65. At entry: label, claim, intro and the flow card with `THE IDEA` and all four route chips.
66. At midpoint: the first two route cells with their detail sentences and weight bars.
67. At settled: all four routes plus the closing economics paragraph.
68. At exit: the grid's bottom edge clears the fold.
69. Never overlap: the 3D hub sits behind the flow card's column and never crosses route detail text.
70. Must remain readable: the route detail at 0.85rem `/62` is the substance of the section.
71. Evidence: `shots/qa-css/desktop-distribution.png` and `mobile-distribution.png`.
72. Evidence: `qa:audit` scene 18 no overflow; `qa:a11y` no contrast failures.
73. Regression to watch: `WEIGHT` is indexed by route order; adding a route without extending `WEIGHT` makes `WEIGHT[i]` undefined and the bar renders as `NaN` background segments.
74. The scene is done when a visitor can name which route they under-fund today.
