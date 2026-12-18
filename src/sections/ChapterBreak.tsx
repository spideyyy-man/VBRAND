import { SignatureMark } from '../brand/SignatureMark'

/**
 * The deliberate dark → light transition before the portfolio.
 *
 * The old build jumped straight from black to cream, which read as a different
 * website. This band owns the change: the wordmark sits on the seam, so the
 * shift in mode is a designed moment rather than an accident.
 */
export function ChapterBreak() {
  return (
    <div aria-hidden className="relative z-10 h-[42vh] min-h-[260px] w-full overflow-hidden md:h-[52vh]">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #101010 0%, #101010 34%, #F5F3EF 100%)' }}
      />
      <div className="absolute inset-x-0 top-[46%] flex -translate-y-1/2 items-center justify-center gap-4">
        <SignatureMark className="h-9 w-9 text-paper mix-blend-difference md:h-12 md:w-12" />
        <span className="font-display text-[clamp(1.6rem,7vw,4.6rem)] leading-none tracking-[0.14em] text-paper mix-blend-difference">
          VBRAND
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <span className="font-mono text-[0.70rem] uppercase tracking-[0.22em] text-ink/50">
          Selected work
        </span>
      </div>
    </div>
  )
}
