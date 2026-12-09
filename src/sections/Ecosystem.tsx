import { ECOSYSTEM } from '../content/narrative'
import { Scene } from './Scene'

const R = 34
const NODES = ECOSYSTEM.nodes.map((name, i) => {
  const a = (-Math.PI / 2) + (i / ECOSYSTEM.nodes.length) * Math.PI * 2
  return { name, x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R }
})

export function Ecosystem() {
  return (
    <Scene
      act="ecosystem"
      id="ecosystem"
      label={ECOSYSTEM.label}
      title={ECOSYSTEM.claim}
      intro={ECOSYSTEM.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-6">
          <div className="rounded-sm border border-paper/12 p-4 md:p-6">
            <div className="relative aspect-square w-full">
              <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Five connected parts of a brand system">
                {NODES.map((n, i) => {
                  const next = NODES[(i + 1) % NODES.length]
                  return (
                    <line
                      key={n.name + 'l'}
                      x1={n.x}
                      y1={n.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="rgba(198,255,61,0.22)"
                      strokeWidth="0.4"
                    />
                  )
                })}
                {NODES.map((n) => (
                  <g key={n.name}>
                    <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="rgba(245,243,239,0.10)" strokeWidth="0.3" strokeDasharray="1 1.6" />
                    <circle cx={n.x} cy={n.y} r="2.6" fill="#101010" stroke="#C6FF3D" strokeWidth="0.5" />
                    <text
                      x={n.x}
                      y={n.y + (n.y > 50 ? 7.4 : -4.6)}
                      textAnchor="middle"
                      fontSize="3.5"
                      fill="rgba(245,243,239,0.85)"
                      fontFamily="Space Grotesk, sans-serif"
                      letterSpacing="-0.1"
                    >
                      {n.name}
                    </text>
                  </g>
                ))}
                <circle cx="50" cy="50" r="3" fill="#C6FF3D" />
                <circle cx="50" cy="50" r="9" fill="none" stroke="rgba(198,255,61,0.25)" strokeWidth="0.4" />
              </svg>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <div className="space-y-6">
            {[
              {
                t: 'Identity without distribution',
                b: 'A beautiful secret. The work is right and nobody meets it.',
              },
              {
                t: 'Distribution without identity',
                b: 'Expensive noise. Every impression has to be bought again.',
              },
              {
                t: 'Content without measurement',
                b: 'A calendar that runs on taste, defended with anecdotes.',
              },
            ].map((x) => (
              <div key={x.t} className="border-l border-paper/20 pl-5">
                <p className="font-display text-[1rem] tracking-editorial text-paper">{x.t}</p>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-paper/58">{x.b}</p>
              </div>
            ))}

            <p className="border-t border-paper/12 pt-5 font-display text-[clamp(1.1rem,2vw,1.45rem)] leading-snug tracking-editorial text-paper/90">
              The system is the product. Everything else is a deliverable.
            </p>
          </div>
        </div>
      </div>
    </Scene>
  )
}
