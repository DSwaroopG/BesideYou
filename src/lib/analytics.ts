// Umami (cookieless analytics; Subham's go-live handover, issue 8). The script is added in
// app/layout.tsx only when NEXT_PUBLIC_UMAMI_WEBSITE_ID is set, and it counts only besideyou.io, so
// staging and local visits are never recorded. Buttons to /contact carry data-umami-event tags;
// the brief form calls track() for its funnel: brief_started, brief_step_2..4, brief_sent.
declare global {
 interface Window { umami?: { track: (event: string, data?: Record<string, string | number>) => void } }
}

const sent = new Set<string>();

// once: count it at most once per visit (a page load and its client-side navigations), so stepping
// back and forth through the brief doesn't inflate the funnel.
export function track(event: string, { once = false } = {}) {
 if (once) { if (sent.has(event)) return; sent.add(event); }
 try { window.umami?.track(event); } catch { /* analytics must never break the page */ }
}
