import { useState } from 'react'
import { BUDGETS, CONTACT_EMAIL } from '../content/site'
import { scrollToId } from '../lib/scroll'

type Fields = { name: string; email: string; brand: string; budget: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = { name: '', email: '', brand: '', budget: '', message: '' }

export function Contact() {
  const [v, setV] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((prev) => ({ ...prev, [k]: e.target.value }))
    setErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  const composeMailto = () => {
    const subject = `Project enquiry — ${v.brand.trim() || v.name.trim()}`
    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Brand: ${v.brand || '—'}`,
      `Budget: ${v.budget || '—'}`,
      '',
      v.message,
    ].join('\n')
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (!v.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
      next.email = 'A working email address is required.'
    if (v.message.trim().length < 12) next.message = 'A sentence or two is enough — twelve characters minimum.'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    window.location.href = composeMailto()
    setSent(true)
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
    'w-full border-b border-paper/15 bg-transparent pb-3 pt-2 text-[0.98rem] text-paper outline-none transition-colors placeholder:text-paper/55 focus:border-lime'

  return (
    <section
      id="contact"
      data-act="contact"
      className="relative z-10 border-t border-paper/10 bg-obsidian pb-16 pt-[12vh]"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-8 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <p data-reveal className="label mb-6">
              Start something different
            </p>
            <h2 id="contact-title" className="display">
              <span data-reveal="mask" className="block">
                Your brand
              </span>
              <span data-reveal="mask" className="block text-paper/55" style={{ ['--d' as string]: '120ms' }}>
                deserves more.
              </span>
            </h2>

            <p data-reveal className="lede mt-8">
              Tell us what exists, who it is for, and what is not working. We reply within two working
              days with a point of view — not a deck.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button onClick={() => scrollToId('work', 60)} className="btn btn-ghost">
                Explore our work
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} className="link-sweep label inline-block py-2 text-paper/74">
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-paper/10 pt-6">
              <div>
                <p className="label mb-2 text-paper/55">Studio</p>
                <p className="text-[0.86rem] text-paper/74">Remote · working worldwide</p>
              </div>
              <div>
                <p className="label mb-2 text-paper/55">Response</p>
                <p className="text-[0.86rem] text-paper/74">Within 2 working days</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            {sent ? (
              <div className="panel-in border border-lime/30 bg-lime/[0.04] p-6 sm:p-8">
                <p className="label mb-3 text-lime">Draft prepared</p>
                <p className="font-display text-[1.35rem] leading-snug tracking-editorial text-paper">
                  Your enquiry is ready to send.
                </p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-paper/68">
                  We opened a draft in your email app addressed to{' '}
                  <span className="text-paper">{CONTACT_EMAIL}</span>. If nothing opened, copy the
                  address below and send it from any client.
                </p>

                <dl className="mt-6 space-y-3 border-t border-paper/10 pt-5 text-[0.82rem]">
                  {[
                    ['Name', v.name],
                    ['Email', v.email],
                    ['Brand', v.brand || '—'],
                    ['Budget', v.budget || '—'],
                  ].map(([k, val]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="label text-paper/55">{k}</dt>
                      <dd className="text-right text-paper/82">{val}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button onClick={copy} className="btn btn-primary">
                    {copied ? 'Copied' : 'Copy email address'}
                  </button>
                  <button
                    onClick={() => {
                      setSent(false)
                      setV(EMPTY)
                    }}
                    className="btn btn-ghost"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-7">
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="field-name" className="label mb-2 block text-paper/55">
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
                    />
                    {errors.name && (
                      <p id="err-name" role="alert" className="mt-2 text-[0.72rem] text-lime">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="field-email" className="label mb-2 block text-paper/55">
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
                    />
                    {errors.email && (
                      <p id="err-email" role="alert" className="mt-2 text-[0.72rem] text-lime">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="field-brand" className="label mb-2 block text-paper/55">
                      Brand or company
                    </label>
                    <input
                      id="field-brand"
                      className={fieldCls}
                      value={v.brand}
                      onChange={set('brand')}
                      placeholder="Optional"
                      autoComplete="organization"
                    />
                  </div>

                  <div>
                    <label htmlFor="field-budget" className="label mb-2 block text-paper/55">
                      Budget
                    </label>
                    <select
                      id="field-budget"
                      className={`${fieldCls} appearance-none`}
                      value={v.budget}
                      onChange={set('budget')}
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
                  <label htmlFor="field-message" className="label mb-2 block text-paper/55">
                    What are we looking at?
                  </label>
                  <textarea
                    id="field-message"
                    rows={4}
                    className={`${fieldCls} resize-none`}
                    value={v.message}
                    onChange={set('message')}
                    placeholder="Where the brand is now, and where it should be."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                  />
                  {errors.message && (
                    <p id="err-message" role="alert" className="mt-2 text-[0.72rem] text-lime">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="btn btn-primary">
                    Start a project
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </button>
                  <p className="max-w-[24ch] text-[0.66rem] leading-relaxed text-paper/55">
                    Opens a draft in your email app. Nothing is stored on this site.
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
