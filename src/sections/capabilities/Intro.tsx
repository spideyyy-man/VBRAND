import { CAPABILITIES } from '../../content/site'

export function CapabilitiesIntro() {
  return (
    <div className="shell border-t border-paper/10 pb-4 pt-[10vh]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p data-reveal className="label mb-5">
            What we create
          </p>
          <h2 data-reveal className="display-sm max-w-[20ch]">
            Five capabilities, one system.
          </h2>
        </div>
        <p data-reveal className="label max-w-[26ch] text-right leading-relaxed lg:text-left">
          Engaged separately or as a single build.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-paper/10 pt-4">
        {CAPABILITIES.map((c) => (
          <span key={c.key} className="label text-paper/55">
            {c.label}
          </span>
        ))}
      </div>
    </div>
  )
}
