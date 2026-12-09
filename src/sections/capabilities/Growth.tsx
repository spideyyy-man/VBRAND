import { SERVICES } from '../../content/site'
import { ServiceCta } from './ServiceCta'

const SERIES = [22, 27, 31, 29, 39, 46, 43, 55, 63, 70, 78, 91]
const H = 168
const W = 460
const BASE = 190

function Chart() {
  const step = W / SERIES.length
  const barW = step * 0.46

  return (
    <svg viewBox={`0 0 ${W} 230`} className="w-full" role="img" aria-label="Illustrative audience growth model">
      {/* grid */}
      {[0.25, 0.5, 0.75, 1].map((g) => (
        <line
          key={g}
          x1="0"
          x2={W}
          y1={BASE - H * g}
          y2={BASE - H * g}
          stroke="rgba(245,243,239,0.08)"
          strokeWidth="1"
        />
      ))}
      <line x1="0" x2={W} y1={BASE} y2={BASE} stroke="rgba(245,243,239,0.22)" strokeWidth="1" />

      {/* bars */}
      {SERIES.map((v, i) => {
        const h = (v / 100) * H
        return (
          <rect
            key={i}
            className="bar"
            x={i * step + (step - barW) / 2}
            y={BASE - h}
            width={barW}
            height={h}
            fill={i >= 8 ? 'rgba(198,255,61,0.85)' : 'rgba(245,243,239,0.22)'}
            style={{ ['--d' as string]: `${i * 55}ms` }}
          />
        )
      })}

      {/* trend */}
      <polyline
        points={SERIES.map((v, i) => `${i * step + step / 2},${BASE - (v / 100) * H - 8}`).join(' ')}
        fill="none"
        stroke="#C6FF3D"
        strokeWidth="1.25"
        strokeLinejoin="round"
        opacity="0.9"
      />

      {/* labels */}
      {['M1', 'M4', 'M8', 'M12'].map((l, i) => {
        const idx = [0, 3, 7, 11][i]
        return (
          <text
            key={l}
            x={idx * step + step / 2}
            y={BASE + 14}
            textAnchor="middle"
            fill="rgba(168,168,168,0.85)"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.2"
          >
            {l}
          </text>
        )
      })}
    </svg>
  )
}

export function GrowthInfluence() {
  const cap = SERVICES.find((s) => s.key === 'marketing-growth')!

  return (
    <section
      id="service-marketing-growth"
      data-act="growth"
      className="relative flex min-h-[100svh] items-center border-t border-paper/10 py-[12vh]"
      aria-labelledby="cap-growth"
    >
      <div className="shell w-full">
        <div className="grid grid-cols-12 items-center gap-x-8 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <p data-reveal className="label">
              {cap.label}
            </p>
            <h2 id="cap-growth" data-reveal className="display-md mt-6">
              Measured,
              <br />
              not assumed.
            </h2>
            <p data-reveal className="mt-7 max-w-[38ch] text-[0.95rem] leading-relaxed text-paper/68">
              {cap.line} Reach is a by-product of a position that is worth repeating — so we build the
              position first and instrument it second.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/10 pt-4">
              {cap.outputs.map((o) => (
                <span key={o} data-reveal className="label text-paper/55">
                  {o}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <ServiceCta service={cap.label} label={cap.cta} />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div data-reveal className="border border-paper/10 bg-[#131313]/70 p-5 sm:p-7">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="label text-paper/62">Audience model</p>
                  <p className="mt-1 font-display text-[0.95rem] tracking-editorial text-paper/88">
                    Compounding reach
                  </p>
                </div>
                <span className="label border border-lime/40 px-2 py-1 text-lime">Illustrative</span>
              </div>
              <Chart />
              <p className="mt-4 border-t border-paper/10 pt-3 text-[0.66rem] leading-relaxed text-paper/55">
                Illustrative model only. Not client performance data — no claim is made about results
                for any brand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
