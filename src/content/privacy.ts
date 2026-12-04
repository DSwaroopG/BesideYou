// Privacy Policy for /privacy (draft, 2026-12-02). Written from what the site and the service actually
// do today: components/contact-*.tsx, app/api/book-session/route.ts, docs/besideyou-company-context.md.
// Anything in [square brackets] is a fact we do not have yet; the page highlights it so nobody
// mistakes it for final. Subham supplies or approves the final text (audit brief 1.4), and a lawyer
// should review it before besideyou.io goes live. No em dashes, plain words.
//
// If the site changes what it collects (for example the form changes in audit brief 2.8: website,
// team size, buyer location, a partial record after step 1), update section 3 in the same change.

import type { LegalSection } from "@/content/legal";

export const privacy = {
 meta: {
  title: "Privacy Policy | BesideYou",
  description: "What BesideYou collects, why, who we share it with, how long we keep it, and how to ask us to change or delete it.",
 },
 title: "Privacy Policy",
 updated: "4 December 2026",
 summary: [
  "This website sets no cookies and runs no ad trackers. We count visits with Umami, which works without cookies and does not identify you.",
  "If you send us a brief, we use it to reply to you and plan your call. Nothing else.",
  "If we emailed you for one of our clients, you can tell us to stop at any time and we will.",
  "We never sell personal data.",
  "Write to hello@besideyou.io to see, correct or delete what we hold about you.",
 ],
 sections: [
  {
   id: "who-we-are",
   title: "Who we are",
   body: [
    "BesideYou, a partnership firm based in Bhubaneswar, Odisha, India, runs this website and the service it describes.",
    "In this policy, “we” and “us” mean BesideYou. You can reach us about anything here at hello@besideyou.io.",
   ],
  },
  {
   id: "who-this-covers",
   title: "Who this policy covers",
   body: [
    "Four groups of people, because we handle each one’s information differently:",
    { list: [
     "People who visit this website.",
     "People who send us a brief through the contact form.",
     "People we email on behalf of our clients (we call them prospects).",
     "Our clients and the people we work with at their companies.",
    ] },
   ],
  },
  {
   id: "what-we-collect",
   title: "What we collect",
   body: [
    "**When you visit the website.** The site sets no cookies and runs no advertising or tracking tools. We use Umami, a privacy-friendly analytics tool, to count visits, the pages viewed, the site you came from and how far people get through the brief form. It does not use cookies and does not identify you. Fonts and images load from our own site, not from other companies. Our hosting provider keeps standard server logs (your IP address, browser type, the page you asked for and the time) to keep the site running and secure.",
    "**When you send us a brief.** We collect your name, company, role, work email, how you find clients today and what you want from the call. Your IP address is held in memory for up to 15 minutes to block repeated spam submissions, then dropped. It is not saved with your brief. A hidden field catches spam bots; anything typed into it is thrown away.",
    "**When we email you for a client.** We use business contact details: your name, job title, company, work email address and facts about your company, such as hiring news or recent announcements. These come from public sources (company websites, public profiles, news) and from business data providers such as Apollo. If you reply, we keep your reply.",
    "**When you are our client.** We keep your contact and billing details, the buyer checklist you sign, the emails you approve, and our messages with you.",
   ],
  },
  {
   id: "how-we-use-it",
   title: "How we use it",
   body: [
    { list: [
     "Briefs: to reply to you, set a time and prepare for the call. We do not add you to a mailing list.",
     "Prospects: to send a short series of emails about a client’s service that fits your role, to handle your reply, and to book a call if you ask for one.",
     "An AI tool helps us sort replies by type, for example interested, not now or unsubscribe. A person on our team handles every interested reply.",
     "Clients: to deliver the service, report on it and bill for it.",
     "Website logs: to keep the site working and protect it from abuse.",
    ] },
   ],
  },
  {
   id: "legal-basis",
   title: "Why we are allowed to use it",
   body: [
    "Where data protection laws such as India’s Digital Personal Data Protection Act, the EU and UK GDPR or US state laws apply, we rely on:",
    { list: [
     "your consent, when you send us a brief (you can withdraw it at any time);",
     "a contract, when you are our client;",
     "legitimate interests, for short, relevant business emails to people in their work role, and for keeping the site secure. You can object at any time and we will stop.",
    ] },
   ],
  },
  {
   id: "cold-email",
   title: "If we emailed you",
   body: [
    "We send emails for our clients from email addresses set up under each client’s brand. Each email says who it is from and how to stop hearing from us.",
    "To stop: reply “no thanks” or “unsubscribe”, or write to hello@besideyou.io. We stop emailing you for that client right away and add your email address to our do-not-email list, so no client we work for emails you again.",
    "To find out what we hold about you, or to have it deleted, write to hello@besideyou.io. We answer within 30 days.",
   ],
  },
  {
   id: "sharing",
   title: "Who we share it with",
   body: [
    "We never sell personal data or share it for advertising. We share it only with:",
    { list: [
     "the client we are emailing for, when you reply with interest or book a call with them;",
     "service providers who run parts of our work for us: website hosting (Vercel), website analytics (Umami), our workflow, email and team tools (n8n, Google Workspace, Slack), our email sending and checking tools (Smartlead, Reoon), our contact data provider (Apollo), our booking tool (cal.com), an AI tool that helps sort replies (Claude, by Anthropic) and messaging (WhatsApp, for call briefs sent to our clients). They may use the data only to provide their service to us;",
     "authorities, when the law requires it.",
    ] },
   ],
  },
  {
   id: "transfers",
   title: "Where your data goes",
   body: [
    "We are based in India and some of our service providers are in the United States and other countries. When your data moves between countries we use providers that protect it to the standard the law requires, including standard contractual clauses where the GDPR applies.",
   ],
  },
  {
   id: "retention",
   title: "How long we keep it",
   body: [
    { list: [
     "Briefs: 12 months after our last conversation, unless you become a client.",
     "Prospect details: for as long as the client’s campaign runs, then 6 months, unless you ask us to delete them sooner. If you asked us to stop, we keep only your email address, so we can make sure you are not contacted again.",
     "Client records: for the length of our work together and as long as tax and accounting laws require after it.",
     "Website logs: for the short period our hosting provider keeps them.",
    ] },
   ],
  },
  {
   id: "your-rights",
   title: "Your rights",
   body: [
    "Depending on where you live, you can ask us to:",
    { list: [
     "show you the personal data we hold about you;",
     "correct it;",
     "delete it;",
     "stop using it, or stop emailing you;",
     "send it to you in a format you can reuse.",
    ] },
    "Write to hello@besideyou.io and we will answer within 30 days. We may ask you to confirm who you are first. If you are unhappy with our answer, you can complain to your data protection authority: in India the Data Protection Board of India, in the UK the Information Commissioner’s Office, in the EU the authority in your country.",
   ],
  },
  {
   id: "grievance",
   title: "Grievance officer",
   body: [
    "For any complaint about how we handle personal data, contact our grievance officer, Subham Jena, at hello@besideyou.io. We resolve complaints within one month.",
   ],
  },
  {
   id: "security",
   title: "Keeping it safe",
   body: [
    "We limit access to the people who need it, use secure connections and keep the tools we use up to date. No system is perfectly safe, so if something goes wrong we will tell the people affected and the authorities as the law requires.",
   ],
  },
  {
   id: "children",
   title: "Children",
   body: [
    "BesideYou is a business service. It is not meant for anyone under 18, and we do not knowingly collect data about children.",
   ],
  },
  {
   id: "changes",
   title: "Changes to this policy",
   body: [
    "If we change this policy we will update the date at the top of this page. If a change matters, we will say so here before it takes effect.",
   ],
  },
 ] satisfies readonly LegalSection[],
 contact: "Questions about this policy: hello@besideyou.io",
} as const;
