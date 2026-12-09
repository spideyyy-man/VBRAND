import { SERVICES } from '../../content/site'
import { ServiceCta } from './ServiceCta'

/**
 * Capability surface — editorial split. Huge statement on the left,
 * the deliverable list as a set of ruled rows on the right.
 */
export function PersonalBranding() {
  const cap = SERVICES.find((s) => s.key === 'personal-branding')!

  return (
    <section
      id="service-personal-branding"
      data-act="brand"
      className="relative flex min-h-[100svh] items-center py-[12vh]"
      aria-labelledby="cap-personal"
    >
      <div className="shell w-full">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-14">
          <div className="col-span-12 md:col-span-7">
            <div className="flex items-start gap-6">
              <span className="mt-1 hidden h-16 w-px shrink-0 bg-lime sm:block" aria-hidden />
              <div>
                <p data-reveal className="label">
                  {cap.label}
                </p>
                <h2 id="cap-personal" data-reveal className="display-md mt-6">
                  Become the
                  <br />
                  name in the room.
                </h2>
              </div>
            </div>
            <p data-reveal className="lede mt-9">
              A founder is the most efficient piece of marketing a company owns. We turn one person
              into a position, a voice and a recognisable surface — then keep it fed.
            </p>
            <div className="mt-7">
              <ServiceCta service={cap.label} label={cap.cta} />
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p data-reveal className="label mb-5">
              Delivered
            </p>
            <ul>
              {cap.outputs.map((o, i) => (
                <li
                  key={o}
                  data-reveal
                  className="group flex items-center justify-between gap-4 border-b border-paper/10 py-4"
                  style={{ ['--d' as string]: `${i * 70}ms` }}
                >
                  <span className="text-[0.95rem] text-paper/88 transition-colors group-hover:text-paper">
                    {o}
                  </span>
                  <span className="label text-paper/55 transition-colors group-hover:text-lime">—</span>
                </li>
              ))}
            </ul>
            <p data-reveal className="label mt-6 leading-relaxed text-paper/55">
              One person, one argument, repeated until it is expected.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
