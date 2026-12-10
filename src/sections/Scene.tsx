import type { ReactNode } from 'react'

type Props = {
  act: string
  id?: string
  label: string
  title?: ReactNode
  intro?: ReactNode
  children?: ReactNode
  tone?: 'dark' | 'light'
  size?: 'normal' | 'tall'
  aside?: ReactNode
  titleClass?: string
}

/**
 * The shell every narrative scene shares.
 *
 * The label is a section marker in the design language (like a running head in
 * a magazine), never a scene number — the brief forbids exposing chapter
 * counters to visitors.
 */
export function Scene({
  act,
  id,
  label,
  title,
  intro,
  children,
  tone = 'dark',
  size = 'normal',
  aside,
  titleClass = '',
}: Props) {
  const light = tone === 'light'
  return (
    <section
      data-act={act}
      id={id ?? act}
      aria-labelledby={`${act}-title`}
      className={`relative z-10 ${
        light
          ? 'bg-paper text-obsidian'
          : 'border-t border-paper/10'
      } ${size === 'tall' ? 'py-[18vh] md:py-[26vh]' : 'py-[13vh] md:py-[18vh]'}`}
    >
      <div className="shell">
        <header className="grid grid-cols-12 gap-x-6 gap-y-6">
          <div className={aside ? 'col-span-12 lg:col-span-7' : 'col-span-12'}>
            <p data-reveal className={`label mb-5 ${light ? 'text-ink/70' : ''}`}>
              {label}
            </p>
            {title && (
              <h2
                id={`${act}-title`}
                data-reveal="mask"
                className={`display-md max-w-[24ch] ${light ? 'text-obsidian' : ''} ${titleClass}`}
              >
                {title}
              </h2>
            )}
          </div>
          {(intro || aside) && (
            <div className={`col-span-12 self-end ${aside ? 'lg:col-span-4 lg:col-start-9' : 'lg:col-span-5 lg:col-start-8'}`}>
              {intro && (
                <p
                  data-reveal
                  className={`max-w-[44ch] text-[0.9rem] leading-relaxed ${light ? 'text-ink/65' : 'text-paper/62'}`}
                >
                  {intro}
                </p>
              )}
              {aside}
            </div>
          )}
        </header>

        {children && <div className="mt-12 md:mt-16">{children}</div>}
      </div>
    </section>
  )
}
