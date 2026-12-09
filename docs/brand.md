# VBRAND — identity system

The mark is a letterform, not a logo drawing. Everything else follows from that.

## 1. The A

Built as a single closed outline: two legs converging at an apex, with a deep inner V that
opens to the baseline. Half-width 4.7 units, height 14 units, apex at the exact centre.
The legs taper from full width at the apex to 2.5 units at the baseline — that taper is what
makes the mark read at 16 px as well as at full bleed.

- **Extrusion depth** 1.0, **bevel** 0.06 (2 segments). The bevel is not decoration: it is
  the only thing that catches a highlight when the object is lit from one side.
- **The crossbar** sits at y = −2.8 where the counter is 1.96 units wide. It is recessed to
  0.86 of the frame depth so it reads as *inlaid* — lime set into dark metal, not drawn on top.
- **Edge drawing**: a lime `LineSegments` outline at 42% opacity holds the silhouette when
  the object is small, dim, or seen against a bright background.

| Lockup | Use |
|---|---|
| Mark alone (26 px) | navigation, favicon, social avatar |
| Mark + wordmark | header, footer |
| Wordmark with lime A | editorial use, large closing lockup |
| 3D object | hero, scene 2, scene 11, scene 12 |

The A is never rotated in the 2D lockups. In 3D it rotates only inside ±0.2 rad, so the
letterform is always recognisable as an A.

## 2. Colour

Five values, with one rule: **lime is an event, not a background.**

| Token | Hex | Role |
|---|---|---|
| Obsidian | `#101010` | the environment — every dark surface |
| Warm white | `#F5F3EF` | type, at 55–100% opacity for hierarchy |
| Electric lime | `#C6FF3D` | the crossbar, single accents, the progress bar, data emphasis |
| Graphite | `#292929` | raised surfaces, hover fills |
| Muted silver | `#A8A8A8` | the label default, secondary data |
| Paper | `#F5F3EF` | one full light section (selected work) — the page's only tonal inversion |

Measured accent density per viewport (from `scripts/audit.mjs`): hero peaks at ~4% because
the mark's inlay and edge are lime; most sections sit under 0.6%; the growth chart reaches
~1.6% because lime marks the last four data points. The digital scene was reduced from 2.0% to about 1.3% after it started reading as neon.

Tints come from opacity of these five, never from new hues. Project palettes are the one
exception — each portfolio piece carries its own three colours so the work has its own art
direction. None of them are lime.

## 3. Typography

Three families, no fourth.

| Role | Family | Rule |
|---|---|---|
| Display | Space Grotesk Variable | tracking −0.045em, line-height 0.86, `clamp()` scale up to 10.5rem |
| Body | Inter Variable | 0.94–1.05rem, line-height 1.5–1.6, max 46ch |
| Labels | IBM Plex Mono | 0.66rem, uppercase, tracking 0.18em |

- Headlines are set in sentence case on screen, never all-caps — size carries the emphasis.
- **One outlined line per page.** The hero's middle line is stroked instead of filled; it is
  the only place on the site where type is a texture rather than a voice.
- Type does not explain what the scene already shows. Every block is one claim plus evidence.

## 4. Motion rules

| Scene | Signature motion | Principle |
|---|---|---|
| 1 The A | slow orbit, 0.2 rad amplitude | the object is being examined, not shown off |
| 2 Enter | camera dives through the counter; the mark scales 1 → 2.25 → 1 | scale makes the letter an architecture |
| 3 Philosophy | masked line reveal, top-down | the sentence is read in the order it thinks |
| 4 Personal branding | panels drift ±0.2 units | human-scale, unsteady |
| 5 Strategy | node field rotates at 0.055 rad/s | slow enough to imply structure, not spinning |
| 6 Creative direction | plates drift ±0.05 in a mounted wall | the work is hung, not floating |
| 7 Production | screens drift in z, ±0.22 | depth as a timeline |
| 8 Digital | staggered `scale` reveals | things arriving, not sliding |
| 9 Growth | bars grow from the baseline, staggered 55 ms | measurement, one unit at a time |
| 10 Work | row hover inverts the whole row into the project's palette | the work changes the room |
| 11 Transformation | one native range input drives a clip-path split | the visitor holds the comparison |
| 12 Studio | rows highlight on hover | quiet, architectural |
| 13 Contact | masked closing statement; the mark returns behind a scrim | the page stops performing |

Banned throughout: continuous rotation of decorative objects, bounce, blur as a transition,
glassmorphism, particles without a spatial purpose, and any animation that runs without
scroll intent or pointer intent.

Reduced motion turns all of this into static composition — the camera still resolves to the
scroll position, it simply does not ease.
