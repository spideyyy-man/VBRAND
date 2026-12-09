import { ART_DIRECTION } from '../content/narrative'
import { Scene } from './Scene'

const FRAMES = [
  { src: '/img/film-set.webp', alt: 'Film crew working under lighting rigs on a soundstage', caption: 'Set · one source, low and warm' },
  { src: '/img/magazine.webp', alt: 'An open magazine spread on a table', caption: 'Editorial · restraint over decoration' },
  { src: '/img/billboard.webp', alt: 'A passer-by beneath a large street poster', caption: 'Out-of-home · legible in one second' },
  { src: '/img/sketch.webp', alt: 'A pen resting on an open notebook', caption: 'Process · the direction written down' },
]

export function ArtDirection() {
  return (
    <Scene
      act="art-direction"
      id="art-direction"
      size="tall"
      label={ART_DIRECTION.label}
      title={ART_DIRECTION.claim}
      intro={ART_DIRECTION.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {FRAMES.map((f, i) => (
              <figure
                key={f.src}
                data-reveal
                className={`overflow-hidden rounded-sm border border-paper/10 ${i === 0 ? 'col-span-2' : ''}`}
                style={{ ['--d' as string]: `${i * 70}ms` }}
              >
                <img
                  src={f.src}
                  alt={f.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover ${i === 0 ? 'h-[240px] md:h-[330px]' : 'h-[150px] md:h-[210px]'}`}
                  style={{ filter: 'saturate(0.9) contrast(1.02)' }}
                />
                <figcaption className="flex items-center justify-between gap-3 border-t border-paper/10 px-3 py-2.5">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-paper/55">
                    {f.caption}
                  </span>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-paper/52">Unsplash</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <ul className="border-t border-paper/12">
            {ART_DIRECTION.rules.map((r) => (
              <li key={r.k} className="border-b border-paper/12 py-5">
                <p className="label mb-1.5 text-lime">{r.k}</p>
                <p className="text-[0.88rem] leading-relaxed text-paper/72">{r.v}</p>
              </li>
            ))}
          </ul>
          <p className="mt-7 border-l border-paper/20 pl-4 text-[0.82rem] leading-relaxed text-paper/64">
            Direction is only real when a second person can apply it without asking. Every rule above
            is written to be handed to a photographer.
          </p>
        </div>
      </div>
    </Scene>
  )
}
