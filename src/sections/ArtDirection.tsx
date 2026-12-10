import { ART_DIRECTION } from '../content/narrative'
import { Scene } from './Scene'

/** Four principles, each demonstrated by the photograph it names. */
const PLATES = [
  {
    src: '/img/film-set.webp',
    alt: 'A film set lit by a single large key light, crew in silhouette',
    k: 'Light',
    tall: true,
  },
  {
    src: '/img/magazine.webp',
    alt: 'An open magazine spread photographed from above',
    k: 'Framing',
  },
  {
    src: '/img/arch-concrete.webp',
    alt: 'A concrete architectural surface with a hard shadow line',
    k: 'Restraint',
  },
  {
    src: '/img/signage.webp',
    alt: 'Signage lettering applied to a textured wall',
    k: 'Surface',
    tall: true,
  },
]

export function ArtDirection() {
  return (
    <Scene
      act="art"
      id="art"
      size="tall"
      label={ART_DIRECTION.label}
      title={ART_DIRECTION.claim}
      intro={ART_DIRECTION.body}
    >
      <div className="grid grid-cols-12 gap-x-4 gap-y-4 md:gap-x-6">
        {PLATES.map((p, i) => (
          <figure
            key={p.k}
            className={`group relative overflow-hidden rounded-sm border border-paper/10 ${
              p.tall ? 'col-span-12 md:col-span-6' : 'col-span-6 md:col-span-3'
            } ${i === 0 ? 'md:row-span-2' : ''}`}
          >
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              decoding="async"
              className={`w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03] ${
                p.tall ? 'h-[240px] md:h-[420px]' : 'h-[180px] md:h-[200px]'
              }`}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(16,16,16,0) 40%, rgba(16,16,16,0.92) 100%)' }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-lime">{p.k}</p>
              <p className="mt-1.5 max-w-[34ch] text-[0.82rem] leading-snug text-paper/88 md:text-[0.88rem]">
                {ART_DIRECTION.rules.find((r) => r.k === p.k)?.v}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/55">
        Photography: Unsplash License · four plates, one direction
      </p>
    </Scene>
  )
}
