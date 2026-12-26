/**
 * Remembers how this visit started, so a quote request can say where the buyer
 * came from. Kept in sessionStorage: the first page load of a visit wins, and
 * it is forgotten when the tab closes. Only the referring host is kept, never
 * its full URL.
 */
const KEY = 'tcs-visit-source'

export interface VisitSource {
  /** e.g. "www.google.com", "utm_source=chatgpt.com", "Google Ads click", "direct or unknown" */
  source: string
  /** First page seen on this visit. */
  firstPage: string
}

function detect(): VisitSource {
  const params = new URLSearchParams(window.location.search)
  const utm = ['utm_source', 'utm_medium', 'utm_campaign']
    .filter((k) => params.get(k))
    .map((k) => `${k}=${params.get(k)!.slice(0, 80)}`)
  if (params.has('gclid')) utm.push('Google Ads click')

  let host = ''
  try {
    host = document.referrer ? new URL(document.referrer).hostname : ''
  } catch {
    // Malformed referrer: treat as unknown.
  }
  if (host === window.location.hostname) host = ''

  return {
    source: [host, ...utm].filter(Boolean).join(', ') || 'direct or unknown',
    firstPage: window.location.pathname,
  }
}

/** Returns the stored source for this visit, recording it on the first call. */
export function visitSource(): VisitSource {
  try {
    const saved = window.sessionStorage.getItem(KEY)
    if (saved) return JSON.parse(saved) as VisitSource
    const found = detect()
    window.sessionStorage.setItem(KEY, JSON.stringify(found))
    return found
  } catch {
    // Storage blocked: fall back to what this page knows.
    return detect()
  }
}
