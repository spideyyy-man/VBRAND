import { requestInquiry } from '../../lib/inquiry'

/** Every service routes to the contact form with the interest pre-filled. */
export function ServiceCta({ service, label }: { service: string; label: string }) {
  return (
    <button
      onClick={() => requestInquiry({ service })}
      className="group inline-flex items-center gap-2.5 py-3 text-left font-mono text-[0.62rem] uppercase tracking-[0.16em] text-lime transition-opacity hover:opacity-75"
    >
      {label}
      <svg
        width="12"
        height="12"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </button>
  )
}
