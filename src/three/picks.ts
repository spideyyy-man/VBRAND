/**
 * Discrete selection state shared from DOM controls into the 3D world.
 *
 * These are *selection* values, not per-frame motion, so writing them from a
 * click is safe: the world reads them inside useFrame and never re-renders the
 * React tree. Kept separate from `W` so scroll state stays purely continuous.
 */
export const PICKS = {
  /** index into SERVICES — drives the highlighted column in S09 */
  services: 0,
}
