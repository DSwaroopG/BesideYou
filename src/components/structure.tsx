import { CTA } from "@/content/cta";
import Link from "next/link";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { SiteNav } from "@/components/site-nav";
import { LocalTime } from "@/components/local-time";
import { FooterMotion } from "@/components/footer-motion";
import { FooterCta } from "@/components/footer-cta";
import { FooterWordmark } from "@/components/footer-wordmark";
import { HomeLink } from "@/components/home-link";
import { footer } from "@/content/footer";
// Footer v2 (round 2 fix 4): founding-clients line, this page's closing line and button, brand line,
// Pages, What we do, Contact, bottom bar, wordmark. Copy in content/footer.ts. The /outbound segment
// pages still carry pre-pivot copy and stay unlinked until the deferred SEO phase.
import { solutions } from "@/content/solutions";


// Pre-pivot CTA. Still used by segment-page until it is reworked for v3.0.
export function PilotLink() {
  return <Link className="by-action" href="/the-pilot">Start with a Pilot<span aria-hidden="true">↗</span></Link>;
}

// v3.0 visitor action: the brief form on /contact.
// event: the Umami click tag (lib/analytics.ts), so we can see which buttons get used.
export function BookCallLink({ label = CTA, event }: { label?: string; event?: string }) {
  return <Link className="by-action" href="/contact" data-umami-event={event}>{label}<span aria-hidden="true">↗</span></Link>;
}

export function SiteHeader() {
  return <header className="by-top" style={{ viewTransitionName: "site-header" }}><nav className="by-wrap by-navigation" aria-label="BesideYou"><HomeLink className="by-mark"><Image src="/by-logo.png" width={48} height={48} sizes="48px" loading="eager" alt="" /><span className="by-wordmark">Beside<span>You</span></span></HomeLink><SiteNav cta={<BookCallLink event="cta_header" />} menuCta={<BookCallLink event="cta_menu" />} /></nav></header>;
}

export function SiteFooter() {
  const founding = footer.founding;
  return <footer className="by-foot" id="site-footer"><FooterMotion /><div className="by-wrap">
   {/* Founding-clients line (fix 19): hidden in the HTML and shown by the inline script below only
       before the deadline, checked in the visitor's browser, so it disappears on 1 January without
       a redeploy and never flashes. */}
   <p className="by-foot-founding" id="by-founding" hidden suppressHydrationWarning><span className="by-foot-founding-label">{founding.label}</span><span>{founding.text} <strong>{founding.strong}</strong></span></p>
   <script dangerouslySetInnerHTML={{ __html: `if(Date.now()<Date.parse("${founding.until}")){var f=document.getElementById("by-founding");if(f)f.hidden=false}` }} />
   <FooterCta />
   <div className="by-foot-grid">
    <div className="by-foot-brand"><HomeLink className="by-foot-mark"><Image src="/by-logo.png" width={40} height={40} sizes="40px" alt=""/><span className="by-foot-wordmark">Beside<span>You</span></span></HomeLink><p>{footer.line}</p><p className="by-foot-muted">{footer.note}</p></div>
    <nav aria-label="Pages"><p className="by-foot-label">Pages</p><ul>{footer.pages.map(page => <li key={page.href}><Link href={page.href}>{page.label}</Link></li>)}</ul></nav>
    <nav aria-label="What we do"><p className="by-foot-label">What we do</p><ul>{solutions.items.map((item, k) => <li key={item.id}><Link href={`/solutions#${item.id}`}>{footer.whatWeDo[k] ?? item.name}</Link></li>)}</ul></nav>
    <div className="by-foot-contact"><p className="by-foot-label">Contact</p><ul>
     <li><a className="by-foot-mail" href={`mailto:${footer.email}`}>{footer.email}</a><span className="by-foot-note">{footer.replies}</span></li>
     <li className="by-foot-social">{footer.social.map(item => <a href={item.href} target="_blank" rel="noopener" key={item.href}>{item.label}<span aria-hidden="true"> ↗</span><span className="by-sr-only"> (opens in a new tab)</span></a>)}</li>
    </ul></div>
   </div>
   <div className="by-foot-bottom"><p>© {new Date().getFullYear()} BesideYou · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></p><p>{footer.place}<LocalTime /></p></div>
  </div><FooterWordmark /></footer>;
}

// Page intro: the title on the left and the lead beside it on wide screens (stacked on phones). The
// title's words rise in one after another (CSS only, see .by-intro in globals.css); the words stay
// plain text in the h1, so screen readers and the no-JS page read it normally.
// muted: an optional first sentence set in grey before the title (two-tone, like the homepage hero).
export function PageIntro({ title, lead, label, below, muted }: { title: string; lead?: string; label?: string; below?: boolean; muted?: string }) {
  const first = muted ? muted.split(" ") : [];
  const word = (text: string, i: number) => <span className="by-intro-word" style={{ "--i": i } as CSSProperties}><span>{text}</span></span>;
  return <div className="by-intro by-grid">{label && <p className="by-eyebrow by-span12 by-intro-label">{label}</p>}<h1 className="by-span8 by-intro-title">{first.length > 0 && <><span className="by-intro-muted">{first.map((text, i) => <Fragment key={`m${i}`}>{i > 0 && " "}{word(text, i)}</Fragment>)}</span>{" "}</>}{title.split(" ").map((text, i) => <Fragment key={i}>{i > 0 && " "}{word(text, i + first.length)}</Fragment>)}</h1>{lead && <p className={`by-lead by-intro-lead${below ? " by-intro-below" : ""}`}>{lead}</p>}</div>;
}
