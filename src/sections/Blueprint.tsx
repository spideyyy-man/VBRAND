import { BLUEPRINT } from '../content/narrative'
import { Scene } from './Scene'

const POS: Record<string, [number, number]> = {
  purpose: [50, 12],
  position: [50, 34],
  audience: [20, 58],
  personality: [80, 58],
  voice: [30, 82],
  visual: [70, 82],
}

/** Six decisions, six connections — a strategy diagram that maps to the site's actual work. */
export function Blueprint() {
  return (
    <Scene
      act="blueprint"
      id="blueprint"
      label={BLUEPRINT.label}
      title={BLUEPRINT.claim}
      intro={BLUEPRINT.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="relative rounded-sm border border-paper/12 p-4 md:p-6">
            <div className="relative aspect-square w-full">
              <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Brand blueprint: six connected decisions">
                {BLUEPRINT.links.map(([a, b]) => {
                  const A = POS[a]
                  const B = POS[b]
                  return <line key={a + b} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="rgba(198,255,61,0.28)" strokeWidth="0.35" />
                })}
                {BLUEPRINT.nodes.map((n) => {
                  const [x, y] = POS[n.id]
                  return (
                    <g key={n.id}>
                      <circle cx={x} cy={y} r="1.6" fill="#C6FF3D" />
                      <text x={x} y={y - 4.4} textAnchor="middle" fontSize="4.2" fill="#F5F3EF" fontFamily="Space Grotesk, sans-serif" letterSpacing="-0.2">
                        {n.name}
                      </text>
                      <text x={x} y={y + 7} textAnchor="middle" fontSize="2.4" fill="rgba(245,243,239,0.45)" fontFamily="IBM Plex Mono, monospace">
                        {String(BLUEPRINT.nodes.indexOf(n) + 1).padStart(2, '0')}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <ul className="border-t border-paper/12">
            {BLUEPRINT.nodes.map((n) => (
              <li key={n.id} className="flex items-baseline gap-4 border-b border-paper/12 py-4">
                <span className="label shrink-0 text-lime">{String(BLUEPRINT.nodes.indexOf(n) + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-display text-[1rem] tracking-editorial text-paper">{n.name}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-paper/68">{n.line}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-[0.84rem] leading-relaxed text-paper/60">
            When one node is missing, the others get re-decided every quarter. That is the real cost
            of not writing strategy down.
          </p>
        </div>
      </div>
    </Scene>
  )
}
