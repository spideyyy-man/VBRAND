type Props = {
  className?: string
  /** lime crossbar colour, defaults to the brand accent */
  accent?: string
  stroke?: string
  title?: string
}

/**
 * The signature mark: a geometric A whose crossbar is the single accent.
 * Used in the navigation, the intro and print/social lockups.
 */
export function SignatureMark({ className, accent = '#C6FF3D', stroke = '#F5F3EF', title }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <path
        d="M12 56 L32 8 L52 56"
        stroke={stroke}
        strokeWidth="5.4"
        strokeLinejoin="miter"
        strokeLinecap="butt"
      />
      <path d="M20.5 40 H43.5" stroke={accent} strokeWidth="5.4" strokeLinecap="butt" />
    </svg>
  )
}

/** Wordmark: V + BRAND with the signature A carrying the accent. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-medium tracking-editorial ${className}`}>
      VBR<span className="text-lime">A</span>ND
    </span>
  )
}
