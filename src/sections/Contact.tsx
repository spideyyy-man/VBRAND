import { useEffect, useRef, useState } from 'react'
import { BUDGETS, CONTACT_EMAIL, PROJECT_GOALS, SERVICES } from '../content/site'
import { scrollToId } from '../lib/scroll'
import { onInquiry } from '../lib/inquiry'

type Fields = {
  name: string
  email: string
  brand: string
  service: string
  objectives: string
  budget: string
  message: string
  website: string // honeypot — must stay empty
}
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'error' | 'sent' | 'draft'

const EMPTY: Fields = {
  name: '',
  email: '',
  brand: '',
  service: '',
  objectives: '',
  budget: '',
  message: '',
  website: '',
}

/**
 * Submission target. When VITE_INQUIRY_ENDPOINT is set the form POSTs to the
 * server handler in server/inquiry.mjs (server-side validation, rate limiting,
 * forwarding). With no endpoint configured the form does NOT pretend to submit:
 * it composes a mail draft and says so.
 */
const ENDPOINT = import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined

export function Contact() {
  const [v, setV] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [copied, setCopied] = useState(false)
  const openedAt = useRef(Date.now())
  const formRef = useRef<HTMLFormElement>(null)

  /* A service card can pre-fill the interest field. */
  useEffect(
    () =>
      onInquiry((payload) => {
        if (!payload.service) return
        setV((prev) => ({ ...prev, service: payload.service ?? prev.service }))
        setStatus('idle')
      }),
    [],
  )

  const set =
    (k: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setV((prev) => ({ ...prev, [k]: e.target.value }))
      setErrors((prev) => ({ ...prev, [k]: undefined }))
    }

  const payload = () => ({
    name: v.name.trim(),
    email: v.email.trim(),
    brand: v.brand.trim(),
    service: v.service,
    objectives: v.objectives,
    budget: v.budget,
    message: v.message.trim(),
    website: v.website,
    elapsedMs: Date.now() - openedAt.current,
  })

  const composeMailto = () => {
    const subject = `Project enquiry — ${v.brand.trim() || v.name.trim()}`
    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Brand: ${v.brand || '—'}`,
      `Interested in: ${v.service || '—'}`,
      `Objective: ${v.objectives || '—'}`,
      `Budget: ${v.budget || '—'}`,
      '',
      v.message,
    ].join('\n')
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const validate = () => {
    const next: Errors = {}
    if (!v.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
      next.email = 'A working email address is required.'
    if (!v.service) next.service = 'Choose the service closest to what you need.'
    if (!v.objectives) next.objectives = 'Pick the outcome you are after.'
    if (v.message.trim().length < 12)
      next.message = 'A sentence or two is enough — twelve characters minimum.'
    if (v.message.length > 2000) next.message = 'Please keep this under 2000 characters.'
    setErrors(next)
    return next
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError('')
    const next = validate()
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }

    // Bots fill the hidden field or submit within two seconds of landing.
    if (v.website.trim() !== '' || Date.now() - openedAt.current < 2000) {
      setStatus('sent')
      return
    }

    if (!ENDPOINT) {
      window.location.href = composeMailto()
      setStatus('draft')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload()),
      })
      if (!res.ok) {
        const detail = await res.json().catch(() => ({}))
        throw new Error(
          (detail as { error?: string }).error ?? `The enquiry could not be sent (${res.status}).`,
        )
      }
      setStatus('sent')
      setV(EMPTY)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Network error — please try again.')
      setStatus('error')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const fieldCls =
    'w-full border-b border-paper/15 bg-transparent pb-3 pt-2 text-[0.98rem] text-paper outline-none transition-colors placeholder:text-paper/62 focus:border-lime'

  const sending = status === 'sending'

  return (
    <section
      id="contact"
      data-act="contact"
      className="relative z-10 border-t border-paper/10 pb-16 pt-[12vh]"
      aria-labelledby="contact-title"
    >
      {/* The closing frame of the film sits behind this section — a scrim keeps
          every field readable while letting the mark's lime edge show through. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(120% 82% at 50% 42%, rgba(16,16,16,0.52) 0%, rgba(16,16,16,0.9) 54%, #101010 100%)',
        }}
      />
      <div className="shell relative z-10">
        <div className="grid grid-cols-12 gap-x-8 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <p data-reveal className="label mb-6">
              Start something different
            </p>
            <h2 id="contact-title" className="display-closing">
              <span data-reveal="mask" className="block">
                You get{' '}
              </span>
              <span data-reveal="mask" className="block" style={{ ['--d' as string]: '90ms' }}>
                three seconds.{' '}
              </span>
              <span data-reveal="mask" className="block text-paper/82" style={{ ['--d' as string]: '180ms' }}>
                Make them count.
              </span>
            </h2>

            <p data-reveal className="lede mt-8">
              Tell us what the film is for, who has to watch it, and where it will play. We reply within
              two working days with a first idea — not a rate card.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button onClick={() => scrollToId('work', 60)} className="btn btn-ghost">
                Explore our work
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} className="link-sweep label inline-flex min-h-[44px] items-center py-2 text-paper/74">
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-paper/10 pt-6">
              <div>
                <p className="label mb-2 text-paper/68">Studio</p>
                <p className="text-[0.86rem] text-paper/74">Remote · working worldwide</p>
              </div>
              <div>
                <p className="label mb-2 text-paper/68">Response</p>
                <p className="text-[0.86rem] text-paper/74">Within 2 working days</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            {status === 'sent' ? (
              <div className="panel-in border border-lime/30 bg-lime/[0.04] p-6 sm:p-8" role="status">
                <p className="label mb-3 text-lime">Enquiry received</p>
                <p className="font-display text-[1.35rem] leading-snug tracking-editorial text-paper">
                  Thank you — this is with the studio.
                </p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-paper/68">
                  You will get a reply at the address you gave within two working days. If it is
                  urgent, write directly to{' '}
                  <span className="text-paper">{CONTACT_EMAIL}</span>.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button onClick={copy} className="btn btn-primary">
                    {copied ? 'Copied' : 'Copy studio address'}
                  </button>
                  <button
                    onClick={() => {
                      setStatus('idle')
                      openedAt.current = Date.now()
                    }}
                    className="btn btn-ghost"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : status === 'draft' ? (
              <div className="panel-in border border-paper/20 p-6 sm:p-8" role="status">
                <p className="label mb-3 text-paper/74">Draft prepared — not sent</p>
                <p className="font-display text-[1.3rem] leading-snug tracking-editorial text-paper">
                  Your email app should now hold this enquiry.
                </p>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-paper/68">
                  This deployment has no form endpoint configured, so nothing was submitted from this
                  page. Send the draft, or copy the address below and write from any client.
                </p>
                <dl className="mt-6 space-y-2 border-t border-paper/10 pt-4 text-[0.82rem]">
                  {[
                    ['Name', v.name],
                    ['Email', v.email],
                    ['Interest', v.service || '—'],
                    ['Objective', v.objectives || '—'],
                  ].map(([k, val]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="label text-paper/68">{k}</dt>
                      <dd className="text-right text-paper/85">{val}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={copy} className="btn btn-primary">
                    {copied ? 'Copied' : 'Copy email address'}
                  </button>
                  <a href={composeMailto()} className="btn btn-ghost">
                    Reopen draft
                  </a>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate className="space-y-7">
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="field-name" className="label mb-2 block text-paper/68">
                      Your name
                    </label>
                    <input
                      id="field-name"
                      className={fieldCls}
                      value={v.name}
                      onChange={set('name')}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      autoComplete="name"
                      disabled={sending}
                    />
                    {errors.name && (
                      <p id="err-name" role="alert" className="mt-2 text-[0.72rem] text-lime">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="field-email" className="label mb-2 block text-paper/68">
                      Email
                    </label>
                    <input
                      id="field-email"
                      type="email"
                      className={fieldCls}
                      value={v.email}
                      onChange={set('email')}
                      placeholder="you@brand.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      autoComplete="email"
                      disabled={sending}
                    />
                    {errors.email && (
                      <p id="err-email" role="alert" className="mt-2 text-[0.72rem] text-lime">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="field-brand" className="label mb-2 block text-paper/68">
                      Brand or company
                    </label>
                    <input
                      id="field-brand"
                      className={fieldCls}
                      value={v.brand}
                      onChange={set('brand')}
                      placeholder="Optional"
                      autoComplete="organization"
                      disabled={sending}
                    />
                  </div>

                  <div>
                    <label htmlFor="field-service" className="label mb-2 block text-paper/68">
                      Service interest
                    </label>
                    <select
                      id="field-service"
                      className={`${fieldCls} appearance-none`}
                      value={v.service}
                      onChange={set('service')}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'err-service' : undefined}
                      disabled={sending}
                    >
                      <option value="">Select a service</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name} className="bg-obsidian text-paper">
                          {s.name}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="err-service" role="alert" className="mt-2 text-[0.72rem] text-lime">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="field-objectives" className="label mb-2 block text-paper/68">
                      What do you need made?
                    </label>
                    <select
                      id="field-objectives"
                      className={`${fieldCls} appearance-none`}
                      value={v.objectives}
                      onChange={set('objectives')}
                      aria-invalid={Boolean(errors.objectives)}
                      aria-describedby={errors.objectives ? 'err-objectives' : undefined}
                      disabled={sending}
                    >
                      <option value="">Select an objective</option>
                      {PROJECT_GOALS.map((g) => (
                        <option key={g} value={g} className="bg-obsidian text-paper">
                          {g}
                        </option>
                      ))}
                    </select>
                    {errors.objectives && (
                      <p id="err-objectives" role="alert" className="mt-2 text-[0.72rem] text-lime">
                        {errors.objectives}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="field-budget" className="label mb-2 block text-paper/68">
                      Budget range
                    </label>
                    <select
                      id="field-budget"
                      className={`${fieldCls} appearance-none`}
                      value={v.budget}
                      onChange={set('budget')}
                      disabled={sending}
                    >
                      <option value="">Select a range</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b} className="bg-obsidian text-paper">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="field-message" className="label mb-2 block text-paper/68">
                    What are we looking at?
                  </label>
                  <textarea
                    id="field-message"
                    rows={4}
                    className={`${fieldCls} resize-none`}
                    value={v.message}
                    onChange={set('message')}
                    placeholder="The audience, the deadline, and any film you wish you had made."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : 'msg-help'}
                    maxLength={2000}
                    disabled={sending}
                  />
                  {errors.message ? (
                    <p id="err-message" role="alert" className="mt-2 text-[0.72rem] text-lime">
                      {errors.message}
                    </p>
                  ) : (
                    <p id="msg-help" className="mt-2 text-[0.70rem] text-paper/68">
                      {2000 - v.message.length} characters remaining
                    </p>
                  )}
                </div>

                {/* honeypot — hidden from people, ignored by screen readers */}
                <div className="absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
                  <label htmlFor="field-website">Website</label>
                  <input
                    id="field-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={v.website}
                    onChange={set('website')}
                  />
                </div>

                {status === 'error' && (
                  <div role="alert" className="border border-lime/40 bg-lime/[0.05] p-4">
                    <p className="text-[0.82rem] leading-relaxed text-paper/85">
                      {serverError || 'The enquiry could not be sent.'} Nothing was lost — you can{' '}
                      <a href={composeMailto()} className="underline underline-offset-4">
                        send it by email instead
                      </a>
                      .
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="btn btn-primary" disabled={sending}>
                    {sending ? (
                      <>
                        Sending
                        <span
                          className="inline-block h-3 w-3 rounded-full border border-obsidian/40 border-t-obsidian"
                          style={{ animation: 'pulseDot 0.9s linear infinite' }}
                          aria-hidden
                        />
                      </>
                    ) : (
                      <>
                        {ENDPOINT ? 'Send enquiry' : 'Compose email'}
                        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
                          <path
                            d="M1 7h11M7.5 2.5 12 7l-4.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="max-w-[30ch] text-[0.82rem] leading-relaxed text-paper/70">
                    {ENDPOINT
                      ? 'Sent over a validated endpoint. Nothing is stored in this browser.'
                      : 'Server submission is not configured on this deployment — this opens a draft in your email app.'}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
