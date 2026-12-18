/**
 * Analytics event helper. Pushes to dataLayer only; never include
 * personal data. Events: generate_lead, click_to_call, click_whatsapp, view_case_study,
 * download_profile, form_error.
 */
type EventParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
  }
}

export function track(event: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return
  const safe = Object.fromEntries(
    Object.entries(params).filter(
      ([, v]) => v !== undefined && !(typeof v === 'string' && v.includes('@')),
    ),
  )
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event, ...safe })
}
