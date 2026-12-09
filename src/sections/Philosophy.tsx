export function Philosophy() {
  const statements = [
    ['Borrowed attention expires.', 'Reach without identity is rented. The moment the spend stops, so does the brand.'],
    ['Owned identity compounds.', 'A clear position gets easier to remember, easier to repeat, easier to choose.'],
    ['Position before decoration.', 'Design is the consequence of a decision, not a replacement for one.'],
  ]

  return (
    <section
      data-act="philosophy"
      className="relative border-t border-paper/10 py-[12vh] md:py-[16vh]"
      aria-labelledby="philosophy-title"
    >
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-8">
            <p data-reveal className="label mb-8">
              The philosophy
            </p>
            <h2 id="philosophy-title" className="display-md">
              <span data-reveal="mask" className="block">
                Attention is earned.
              </span>
              <span data-reveal="mask" className="block text-paper/58" style={{ ['--d' as string]: '120ms' }}>
                Identity is built.
              </span>
            </h2>

            <div className="mt-12 flex items-start gap-5">
              <span className="mt-2 block h-[54px] w-px shrink-0 bg-lime" aria-hidden />
              <p data-reveal className="max-w-[42ch] text-[0.98rem] leading-relaxed text-paper/74">
                Most brands are seen for a second and forgotten in the same second. The difference
                between the two is rarely budget — it is the clarity of the idea and the discipline of
                the execution.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:pl-6">
            <ul className="space-y-0">
              {statements.map(([head, body], i) => (
                <li
                  key={head}
                  data-reveal
                  className="border-t border-paper/10 py-6 first:border-t-0 first:pt-0"
                  style={{ ['--d' as string]: `${i * 90}ms` }}
                >
                  <p className="font-display text-[1.05rem] tracking-editorial text-paper">{head}</p>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-paper/58">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
