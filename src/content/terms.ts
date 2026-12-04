// Terms of Service for /terms (draft, 2026-12-04). These are the website's terms of use. The service
// itself (fees, what counts as a qualified call, the term, what the client keeps) is governed by the
// agreement and buyer checklist each client signs, so this page points to them rather than restating
// them. Anything in [square brackets] is a fact we do not have yet; the page highlights it.
// Subham supplies or approves the final text (audit brief 1.4); a lawyer should review it before
// besideyou.io goes live. No em dashes, no prices, plain words.
import type { LegalSection } from "@/content/legal";

export const terms = {
 meta: {
  title: "Terms of Service | BesideYou",
  description: "The terms for using the BesideYou website and sending us a brief, and how they relate to the agreement our clients sign.",
 },
 title: "Terms of Service",
 updated: "4 December 2026",
 summary: [
  "These terms cover using this website and sending us a brief.",
  "Working with us is covered by a separate agreement that you sign. Nothing on this site is a binding offer on its own.",
  "Examples on the site are illustrations, not client results or promises.",
  "Use the site fairly: no scraping, no spam, no attempts to break it.",
  "Indian law applies. Questions go to hello@besideyou.io.",
 ],
 sections: [
  {
   id: "about",
   title: "About these terms",
   body: [
    "These terms apply when you use besideyou.io (“the site”) or send us a brief through it. By using the site you agree to them. If you do not agree, please do not use the site.",
    "The site is run by BesideYou ([legal entity name]), based in Bhubaneswar, Odisha, India ([registered address]). “We” and “us” mean BesideYou.",
   ],
  },
  {
   id: "our-service",
   title: "Working with us",
   body: [
    "The site describes our service, Pay Per Qualified Call. If you decide to work with us, you sign a written agreement and a buyer checklist. Those documents set out the fees, what counts as a qualified call, how long the work runs, how either side can end it, and what you keep at the end.",
    "If anything on this site differs from your signed agreement, the agreement wins. Nothing on the site is an offer we are bound by until that agreement is signed.",
    "We do not publish prices on the site. They depend on your deal size and market, and we share them on the first call, before you sign anything.",
   ],
  },
  {
   id: "examples",
   title: "Examples on the site",
   body: [
    "The emails, buyers, calls, companies and figures shown on the site (for example the hero card, the call quiz and the email preview) are illustrations of how the service works. They are not real clients, real people or results we promise.",
    "We do not promise a number of calls, meetings or sales. What you pay for is set by your signed agreement.",
   ],
  },
  {
   id: "briefs",
   title: "Sending us a brief",
   body: [
    "When you send a brief, please give accurate details and use your own work email. Sending a brief does not create an agreement between us, and we may decline to work with any business.",
    "We use what you send as our Privacy Policy describes: to reply to you and prepare for the call.",
   ],
  },
  {
   id: "using-the-site",
   title: "Using the site fairly",
   body: [
    "You may browse the site, share links to it and use it to learn about our service. You may not:",
    { list: [
     "copy, scrape or harvest the site or its content with automated tools;",
     "send spam, false briefs or anything harmful through the contact form;",
     "try to break, overload or get around the site’s security;",
     "use the site in a way that breaks the law or anyone else’s rights.",
    ] },
    "We may block access for anyone who does.",
   ],
  },
  {
   id: "ownership",
   title: "Who owns what",
   body: [
    "The site’s words, design, illustrations, 3D scenes, logo and name belong to BesideYou or are used with permission. You may not reuse them without our written permission, apart from quoting small parts with credit.",
    "What we build for a client (the buyer list, the email addresses and the emails) is covered by that client’s agreement. Under our standard terms the client keeps them when the work ends.",
   ],
  },
  {
   id: "links",
   title: "Links to other sites",
   body: [
    "The site links to other sites, such as our LinkedIn, X and Instagram pages. We are not responsible for their content or how they handle your data.",
   ],
  },
  {
   id: "availability",
   title: "The site as it is",
   body: [
    "We work to keep the site accurate and running, but we provide it “as is”. We may change, pause or remove any part of it without notice, and we do not promise it will always be available or free of errors.",
   ],
  },
  {
   id: "liability",
   title: "Limits on our responsibility",
   body: [
    "As far as the law allows, we are not liable for any indirect or consequential loss, or for lost profits, revenue or opportunities, arising from your use of the site. [Our total liability for anything arising from the site is limited to INR 10,000.]",
    "Nothing in these terms limits liability that cannot be limited by law. Our responsibility for the service itself is set by your signed agreement, not by these terms.",
   ],
  },
  {
   id: "law",
   title: "Which law applies",
   body: [
    "These terms are governed by the laws of India. Any dispute about them goes to the courts at [Bhubaneswar, Odisha], unless the law where you live gives you the right to bring it elsewhere.",
   ],
  },
  {
   id: "changes",
   title: "Changes to these terms",
   body: [
    "We may update these terms. When we do, we change the date at the top of this page. If you keep using the site after that, the new terms apply.",
   ],
  },
 ] satisfies readonly LegalSection[],
 contact: "Questions about these terms: hello@besideyou.io",
} as const;
