import { EXECUTION } from '../content/narrative'
import { Scene } from './Scene'

export function Execution() {
  return (
    <Scene
      act="execution"
      id="execution"
      label={EXECUTION.label}
      title={EXECUTION.claim}
      intro={EXECUTION.body}
    >
      <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10 md:grid-cols-2 xl:grid-cols-4">
        {EXECUTION.channels.map((c, i) => (
          <div
            key={c.name}
            data-reveal
            className="group flex flex-col justify-between bg-obsidian p-6 transition-colors duration-500 hover:bg-[#151515] md:p-7"
            style={{ ['--d' as string]: `${i * 70}ms` }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="label text-lime">{String(i + 1).padStart(2, '0')}</span>
                <span aria-hidden className="h-px w-6 bg-paper/20 transition-all duration-500 group-hover:w-10 group-hover:bg-lime" />
              </div>
              <h3 className="mt-5 font-display text-[1.25rem] tracking-editorial text-paper">{c.name}</h3>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/62">
                {c.craft}
              </p>
            </div>

            <div className="mt-8 border-t border-paper/10 pt-4">
              <p className="label mb-2 text-paper/62">The test</p>
              <p className="text-[0.84rem] leading-relaxed text-paper/70">{c.test}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-[60ch] text-[0.86rem] leading-relaxed text-paper/55">
        The same argument, four different crafts. A studio that can only do one of them is not a
        brand studio — it is a supplier, and the brand will break at the boundary.
      </p>
    </Scene>
  )
}
