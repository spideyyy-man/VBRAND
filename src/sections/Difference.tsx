import { DIFFERENCE } from '../content/narrative'
import { Scene } from './Scene'

/** A real positioning map: axes, plotted competitors, and the gap the argument occupies. */
export function Difference() {
  return (
    <Scene
      act="difference"
      id="difference"
      size="tall"
      label={DIFFERENCE.label}
      title={DIFFERENCE.claim}
      intro={DIFFERENCE.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <div className="relative rounded-sm border border-paper/12 p-4 md:p-6">
            <div className="relative aspect-[4/3] w-full">
              <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Positioning map plotting four positions and one gap">
                {/* grid */}
                {[25, 50, 75].map((v) => (
                  <g key={v}>
                    <line x1={v} y1="0" x2={v} y2="100" stroke="rgba(245,243,239,0.07)" strokeWidth="0.3" />
                    <line x1="0" y1={v} x2="100" y2={v} stroke="rgba(245,243,239,0.07)" strokeWidth="0.3" />
                  </g>
                ))}
                <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(245,243,239,0.14)" strokeWidth="0.4" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(245,243,239,0.14)" strokeWidth="0.4" />

                {DIFFERENCE.plotted.map((p) => (
                  <g key={p.name}>
                    <circle
                      cx={p.x}
                      cy={100 - p.y}
                      r={p.self ? 3.4 : 2.2}
                      fill={p.self ? '#C6FF3D' : 'rgba(245,243,239,0.38)'}
                    />
                    {p.self && <circle cx={p.x} cy={100 - p.y} r="7" fill="none" stroke="rgba(198,255,61,0.35)" strokeWidth="0.4" />}
                    <text
                      x={p.x + (p.x > 60 ? -4 : 4.5)}
                      y={100 - p.y + 1.4}
                      textAnchor={p.x > 60 ? 'end' : 'start'}
                      fontSize="2.6"
                      fill={p.self ? '#C6FF3D' : 'rgba(245,243,239,0.55)'}
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="0.4"
                    >
                      {p.name.toUpperCase()}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-3 flex justify-between border-t border-paper/10 pt-3">
              <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/62">
                {DIFFERENCE.axes.x}
              </span>
              <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/62">
                {DIFFERENCE.axes.y}
              </span>
            </div>
          </div>
          <p className="mt-3 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/58">
            Illustrative map. Competitors anonymised.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <ul className="border-t border-paper/12">
            {DIFFERENCE.inputs.map((i, n) => (
              <li
                key={i.k}
                data-reveal
                className="border-b border-paper/12 py-6"
                style={{ ['--d' as string]: `${n * 70}ms` }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="label shrink-0 text-lime">{String(n + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-[1.05rem] tracking-editorial text-paper">{i.k}</p>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-paper/60">{i.v}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 border-l border-lime pl-5 font-display text-[1rem] leading-snug tracking-editorial text-paper/85">
            If a position cannot be disagreed with, it is not a position. It is a description.
          </p>
        </div>
      </div>
    </Scene>
  )
}
