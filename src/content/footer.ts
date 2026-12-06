// Footer v2 (round 2 fix 4 and fix 19, Subham 2026-12-06). The closing call to action now lives in
// the footer's top row, one line and one gold button per page; the separate closing sections and
// the smiley were removed. Button labels are Subham's locked list (content/cta.ts).
import { CTA_TEXT, CTAS } from "@/content/cta";

export type FooterRow = { line: string; label: string; event: string };

export const footerRows: Record<string, FooterRow> = {
 "/": { line: "Your system. Beside you.", label: CTAS.homeClose, event: "cta_home_bottom" },
 "/solutions": { line: "Want to see what yours would look like?", label: CTAS.solutions, event: "cta_solutions" },
 "/how-it-works": { line: "Three weeks from now, your first emails could be out.", label: CTAS.how, event: "cta_howitworks" },
 "/who-we-help": { line: "Sounds like you? Let’s talk.", label: CTAS.who, event: "cta_whowehelp" },
 "/why-besideyou": { line: "Let’s plan your route.", label: CTAS.why, event: "cta_why" },
};
// Privacy, Terms, 404 and anything else. Contact shows no top row (the visitor is on the brief).
export const footerFallback: FooterRow = { line: "Your system. Beside you.", label: CTA_TEXT, event: "cta_footer" };

export const footer = {
 line: "Cold email that books qualified sales calls with your buyers.",
 note: "From month two: no qualified calls, no base fee.",
 pages: [
  { label: "What you get", href: "/solutions" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Who we help", href: "/who-we-help" },
  { label: "Why BesideYou", href: "/why-besideyou" },
 ],
 // Short labels for the six parts, in the same order as content/solutions.ts items (same anchors).
 whatWeDo: ["Finding buyers", "Checking fit", "Writing", "Following up", "Booking", "Reporting"],
 email: "hello@besideyou.io",
 replies: "Replies within one business day",
 // Which profiles have posts is Subham's call; all three show until he says otherwise.
 social: [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/wearebesideyou" },
  { label: "X", href: "https://x.com/besideyou_io" },
  { label: "Instagram", href: "https://www.instagram.com/wearebesideyou" },
 ],
 place: "Bhubaneswar, India",
 // Founding-clients line (fix 19): shown until 1 January 2027, 00:00 IST, checked in the visitor's
 // browser (the pages are pre-built). Remove this and its markup in the first January deploy.
 founding: {
  label: "Founding clients",
  text: "2 spots per market, price locked for 12 months in return for a case study.",
  strong: "Open until 31 December.",
  until: "2026-12-31T18:30:00Z",
 },
} as const;
