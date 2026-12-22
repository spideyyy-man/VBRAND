import { Suspense } from 'react'
import { ClosingStage, LensCamera, MarkStage, StudioStage } from './stages/mark'
import { ProblemStage } from './stages/story'
import { Reel } from './stages/reel'

/**
 * The 10-scene environment set (the other stages are kept in their files but unmounted).
 *
 * Each scene owns a composition instead of sharing one generic field. Stages
 * are grouped by what they do — the argument (story), the position and craft
 * (editorial), production and reach (formats), and the two world-space stages
 * that open and close the journey (mark) — so a change to one part of the
 * journey never has to be made in a 1,200-line file.
 *
 * Every stage is anchored to its camera key by `Stage` and is only rendered
 * while its act is on screen, so the world stays meaningful at each scene
 * without paying for all 26 environments at once.
 */
/** Every environment, mounted once. `Stage` gates visibility per act. */
export function World() {
  return (
    <>
      <MarkStage />
      <Suspense fallback={null}>
        <LensCamera />
      </Suspense>
      <ProblemStage />
      {/* position reads on the lit floor alone; the pillars cut through its list */}
      {/* services carries its own photography; a 3D prop there only fought the copy */}
      {/* formats carries its own camera-to-posts film; the 3D eight-frame wall fought it */}
      {/* the travel between services, craft and formats runs past the work */}
      <Reel />
      <StudioStage />
      <ClosingStage />
    </>
  )
}
