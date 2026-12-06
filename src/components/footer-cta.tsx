"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerFallback, footerRows } from "@/content/footer";

// The footer's top row: this page's closing line and its one gold button (round 2 fix 4).
// Hidden on /contact, where the visitor is already writing the brief.
export function FooterCta() {
 const pathname = usePathname();
 if (pathname.startsWith("/contact")) return null;
 const row = footerRows[pathname] ?? footerFallback;
 return <div className="by-foot-cta">
  <p className="by-foot-cta-line">{row.line}</p>
  <Link className="by-action" href="/contact" data-umami-event={row.event}>{row.label}<span aria-hidden="true">↗</span></Link>
 </div>;
}
