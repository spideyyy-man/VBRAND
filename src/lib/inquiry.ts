import { scrollToId } from './scroll'

export type InquiryRequest = { service?: string; project?: string }

let latest: InquiryRequest | null = null
const listeners = new Set<(payload: InquiryRequest) => void>()

/**
 * A service or case study can hand context to the contact form so the visitor
 * never has to repeat what they just clicked. Scrolls only when asked.
 */
export function requestInquiry(payload: InquiryRequest, scroll = true) {
  latest = payload
  listeners.forEach((fn) => fn(payload))
  if (scroll) scrollToId('contact', 60)
}

export function onInquiry(fn: (payload: InquiryRequest) => void) {
  listeners.add(fn)
  if (latest) fn(latest)
  return () => {
    listeners.delete(fn)
  }
}

