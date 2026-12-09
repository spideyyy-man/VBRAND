import { SignatureMark } from '../brand/SignatureMark'
import { CONTACT_EMAIL } from '../content/site'
import { scrollToId } from '../lib/scroll'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-paper/10 bg-obsidian">
      <div className="shell pt-14">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3">
              <SignatureMark className="h-7 w-7" />
              <span className="font-display text-[0.95rem] tracking-[0.16em]">
                VBR<span className="text-lime">A</span>ND
              </span>
            </div>
            <p className="mt-5 max-w-[26ch] font-display text-[1.1rem] leading-snug tracking-editorial text-paper/80">
              Be the brand people choose.
            </p>
          </div>

          <div className="col-span-6 md:col-span-3 md:col-start-7">
            <p className="label mb-4 text-paper/55">Navigate</p>
            <ul className="space-y-2">
              {[
                ['Services', 'services'],
                ['Method', 'method'],
                ['Work', 'work'],
                ['Measurement', 'measurement'],
                ['Studio', 'studio'],
                ['Contact', 'contact'],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToId(id, 60)}
                    className="link-sweep flex min-h-[40px] py-2.5 text-[0.86rem] text-paper/68 transition-colors hover:text-paper"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="label mb-4 text-paper/55">Direct</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="link-sweep block py-1.5 text-[0.86rem] text-paper/68 transition-colors hover:text-paper"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-2 text-[0.86rem] text-paper/55">Remote · worldwide</p>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-paper/55">
              Selective intake — we take on work where the positioning can actually change something.
            </p>
          </div>
        </div>

        <div className="mt-16 select-none overflow-hidden border-t border-paper/10 pt-8">
          <p
            className="font-display leading-[0.78] tracking-tightest text-paper/[0.92]"
            style={{ fontSize: 'clamp(2.4rem, 13vw, 11rem)' }}
            aria-hidden
          >
            VBR<span className="text-lime">A</span>ND
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 py-6">
          <p className="label text-paper/55">© {new Date().getFullYear()} VBRAND. All rights reserved.</p>
          <p className="label max-w-[52ch] text-paper/55">
            Concept portfolio — demonstration projects and illustrative data. No client results claimed.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="label flex items-center gap-2 py-2.5 text-paper/55 transition-colors hover:text-paper"
          >
            Back to top
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden>
              <path d="M5 11V1M1 4.5 5 .5l4 4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
