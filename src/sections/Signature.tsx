import { SIGNATURE } from '../content/narrative'
import { SignatureMark } from '../brand/SignatureMark'
import { Scene } from './Scene'

/**
 * The recognition test: the same four surfaces, with the logo removed.
 * If the answer is still obvious, the signature is working.
 */
export function Signature() {
  return (
    <Scene
      act="signature"
      id="signature"
      label={SIGNATURE.label}
      title={SIGNATURE.claim}
      intro={SIGNATURE.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-2">
            {[
              { tag: 'Pack', big: 'NORTHBOUND', sub: 'Ethiopia · washed · 1,950m', bg: '#E8DCC8', fg: '#1F1B16', accent: '#B4552D' },
              { tag: 'Ad', big: 'Roasted weekly.', sub: 'Fourteen origins, one grid.', bg: '#1F1B16', fg: '#E8DCC8', accent: '#B4552D' },
              { tag: 'Social', big: 'Where it came from.', sub: 'Altitude. Process. Farm.', bg: '#E8DCC8', fg: '#1F1B16', accent: '#B4552D' },
              { tag: 'Site', big: 'Ask us anything.', sub: 'We publish the roast dates.', bg: '#1F1B16', fg: '#E8DCC8', accent: '#B4552D' },
            ].map((c) => (
              <div key={c.tag} className="relative aspect-[4/3] p-5" style={{ background: c.bg, color: c.fg }}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.70rem] uppercase tracking-[0.18em] opacity-60">{c.tag}</span>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent }} />
                </div>
                <p className="mt-6 font-display text-[clamp(1rem,2.1vw,1.5rem)] leading-none tracking-tightest">
                  {c.big}
                </p>
                <p className="mt-2 text-[0.72rem] leading-relaxed opacity-70">{c.sub}</p>
                <span className="absolute bottom-4 right-4 block h-6 w-px" style={{ background: c.accent }} aria-hidden />
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/58">
            Four surfaces, no logo. Demonstration composition.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="rounded-sm border border-paper/12 p-6">
            <SignatureMark className="h-8 w-8 text-lime" />
            <p className="mt-5 font-display text-[1.15rem] leading-snug tracking-editorial text-paper">
              {SIGNATURE.test}
            </p>
            <p className="mt-3 text-[0.85rem] leading-relaxed text-paper/60">
              If not, the brand is being carried by the logo rather than by the system — and the logo
              will not survive a crop.
            </p>
          </div>

          <ul className="mt-8 border-t border-paper/12">
            {SIGNATURE.elements.map((e) => (
              <li key={e.name} className="border-b border-paper/12 py-4">
                <p className="font-display text-[1rem] tracking-editorial text-paper">{e.name}</p>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-paper/68">{e.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Scene>
  )
}
