# S01 — Enter

`Hero.tsx` (exit half) + `src/three/stages/mark.tsx` (`MarkStage`) · act 1 · camera key 1.

> This is the signature transition of the site. It has no DOM section of its own:
> 26 `[data-act]` sections exist, but act 1 is the transit through the A's
> counter and is owned by the hero's stretch plus `MarkStage`. The spec below is
> written accordingly, and every claim is traceable to `path.ts` or `mark.tsx`.

## A. Scene intention

1. The visitor should understand that the hero was a room and that this is the doorway through it.
2. The visitor should feel speed for the first and almost only time in the journey — a controlled plunge, not a swoop.
3. The main subject is the A's counter, the triangular void under the crossbar, which becomes the aperture for the camera.
4. The metaphor is entry into the brand: you do not scroll past the logo, you pass through it.
5. The environment's purpose is architectural continuity — every object here was already present in S00, so nothing new appears to explain the move.
6. Text and geometry separate here: type is scrolling off the top while the camera goes under it, so the visitor reads and enters at the same time.
7. The scene must communicate that the 3D world is a space and not a background image, which is why it is a real traversal rather than a zoom.
8. Success is the absence of a cut: no frame should reveal the seam between hero and section 2.
9. Failure is motion sickness or a premature reveal of the problem scene's wall.
10. This scene exists to spend one full camera key on a single idea: passing through the mark.

## B. Environment construction

11. Background is unchanged from S00: `#101010` clear plus `Fog('#101010', 22, fogFar)`; the fog value is what smoothly removes the passage frames as the camera advances.
12. Foreground: the A's pylons and crossbar pass the camera on both sides as it descends; this is the source of the parallax that sells the depth.
13. Midground: the seven nested passage frames at `z = -13` to `-40.6`, unchanged from S00 — they were built for this moment.
14. The seventh frame's vertical lime divider at `z = -40.5` is the visual axis the camera aims at on the way through.
15. Floor treatment: the lime outer ring (`8.2–8.34` radius) is directly beneath the camera path and slides out of frame as the camera drops.
16. Wall treatment: none. The space is open, defined only by frames and fog, so the passage reads as speed rather than as corridor.
17. Lighting: identical lights to S00 (`ambient 0.42`, key `1.9`, fill `1.15`, lime point `26`, rim `40`) — no relighting during a transition.
18. Depth and perspective: the camera drops 5.3 units in `y` and travels 31.5 units in `z` while the target moves from `[-2.8,0.2,0]` to `[0,0.2,-30]`.
19. Materials: unchanged `mats.glow`, `mats.lime`, `mats.steel`. The transition must not introduce a new material or the seam would show.
20. Geometry requirements: none new. Adding anything for a transition breaks the rule that transitions reuse the outgoing environment.
21. Object placement: the A sits at world `[0, 0, 0]`-ish and the camera passes at `y = -4.4`, below the A's baseline, which is why the letter sweeps upward.
22. Negative space: the centre of the frame during the pass is empty — that is the counter itself.
23. Visual hierarchy during the transition is camera-first and type-free; the outgoing headline is above the viewport centre by 60 % of its height.
24. Must not appear: the problem scene's DOM wall, the next scene's 3D stage, any loading indicator, or a white flash.
25. `MarkStage` is wrapped in `ActGroup act={0} span={1.5}`, which keeps it fully visible until `W.f = 1.5` and is the architectural reason this transition has no pop.

## C. Camera choreography

26. Initial position is key 1's predecessor: at `f = 1` the camera is at `[0, -4.4, -10]`.
27. Initial target: `[0, 0.2, -30]` — the passage axis, not the letter.
28. Field of view at `f = 1` is `fovAt(1)`, interpolated from 34° toward key 2's value; widening fov during the drop is what produces the sense of acceleration.
29. Entrance: there is no entrance — the camera is already moving when act 0 ends, because the same damped follow drives both.
30. Main path: key 0 `[3.4, 0.9, 21.5]` → key 1 `[0, -4.4, -10]` → key 2 (Problem) on the same Catmull-Rom curve, tension 0.35.
31. Orientation: `lookAt` the interpolated target; the roll stays clamped at `±0.03` rad so the horizon never wobbles during the plunge.
32. Subject framing: at `f = 1` the counter occupies the centre of the frame and the passage frames are edge-lighting it.
33. Speed: this is the fastest leg per unit of scroll in the journey — 31.5 units of `z` over a single act boundary.
34. Easing: `smoothstep` on the fractional act gives a soft departure and a soft arrival; the damping adds lag proportional to velocity.
35. Mid-scene at `f = 1.0`: camera `[0, -4.4, -10]`, the letter is behind the camera's near plane and only its shadow edge remains visible.
36. Final position at the act 1 boundary is the approach to key 2, i.e. the camera begins to turn toward the problem wall.
37. Reverse behaviour: scrolling up retraces the same curve exactly; because the counter is symmetric, the reverse pass reads as exiting the doorway rather than reversing a video.
38. Transition into S02: the camera continues and the problem scene's `ActGroup` fades in via `stageEase(2, 0.55)` as `|W.f - 2|` shrinks.
39. There is no fade-to-black anywhere in this transition; the only opacity change is `stageEase` cross-fading the two stage groups.
40. Reduced motion removes the damping lag, so the pass becomes a direct function of scroll position and can be scrubbed at any speed.

## D. Motion graphics

41. The A itself does not translate or rotate during the pass. It is the camera that moves — a rule worth stating because the obvious implementation is to fly the letter.
42. The floor ring continues its `t * 0.02` rad/s drift and `±1.2 %` breathing, which gives the pass a living reference object.
43. Passage frames do not animate; they are static geometry whose apparent motion is pure parallax.
44. The fog is the only time-varying visual parameter: as `z` increases the far frames darken automatically, which is the exit fade.
45. Timing: the pass is scroll-driven, so its duration is whatever the visitor spends scrolling. Average at 1440x900 is about 450 px, roughly 0.9 s at a normal flick.
46. Easing: `smoothstep`, so the middle of the pass is the fastest and the ends are gentle — the classic ease-in-out of a camera dolly.
47. Scroll-progress relationship: linear in `W.f`, which itself lags the scroll by `k = 1 - exp(-delta * (2.7 + speed))`.
48. Stagger: none. A transition with staggered elements reads as a slide-show.
49. Entrance: the outgoing headline's last lines leave the top of the viewport during the first third of the pass.
50. Hold: no hold. The pass is continuous from boundary to boundary.
51. Exit: the pass ends when the problem wall occupies the lower half of the frame.
52. Reverse: identical, with the headline re-entering from the top.
53. `[data-reveal]` items in the problem section begin their batch reveal at `'top 90%'`, which lands after the camera has cleared the letter.
54. `[data-hero-line]` and `[data-hero-fade]` never replay; their GSAP timeline is built once and destroyed on unmount.

## E. Interaction

55. No element in this scene is interactive. The scroll itself is the control.
56. Wheel, trackpad, touch and keyboard (Page Down, Space) all drive the same `S.y` and therefore the same camera path.
57. There is no scroll-jacking: the page scrolls natively and `W.f` follows it, so a fast flick and a slow drag produce the same geometry.
58. Hover states do not apply. The canvas is `pointer-events-none`, so no cursor change occurs during the plunge.
59. Touch: on mobile the pass is shorter in pixels because `S.vh` is smaller; `actBlend()` uses `S.vh * 0.12` as the anchor offset so the arithmetic holds.
60. Feedback: the only feedback is the visual continuity itself.
61. Error states: if WebGL is unavailable, `GLBoundary` renders the static fallback and this scene becomes a plain hero-to-problem scroll with no camera movement.
62. Accessibility: the pass is decorative; `aria-hidden` on the canvas means screen readers jump straight from the hero heading to the problem heading.
63. Keyboard users who jump with `#problem` bypass the transition entirely and land on a legible section — verified by `qa:interactions`.
64. Reduced motion: the damping is removed but the pass still exists, because it is scroll-position-driven and not time-driven.

## F. Visual validation

65. At entry (`f = 0.98`) the A's crossbar must be fully below the viewport's top edge and the passage must read as a tunnel.
66. At midpoint (`f = 1.0`) the camera is inside the counter and the frame is dominated by the passage frames — this must not look like a grey wall.
67. At settled — there is no settled state; the scene is a pure transition and a visitor stopping mid-pass should see a coherent architectural frame.
68. At exit the problem scene's first frame must be visible with its headline legible.
69. Never overlap: no type may sit over the counter during the pass; the outgoing hero copy is already above the viewport.
70. Must remain readable: nothing is meant to be read during the pass except the hero copy scrolling away.
71. Evidence: `shots/qa-css/desktop-problem.png` is the frame immediately after the pass and shows the problem wall fully formed.
72. Evidence: `qa:compose` reports `ERRORS []` for act 1, meaning the composed frame at that act is within tolerance.
73. Regression to watch: any new geometry added to the hero changes the parallax of this pass; re-capture the mid frames after touching `MarkStage`.
74. The scene is done when a scroll from the top to section 2 never shows a white frame, a jump cut, or a pop of the A.
