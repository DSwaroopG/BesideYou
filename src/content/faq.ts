// Homepage FAQ in three tabs (round 2 fix 9): Price, Process, Fit. Existing answers are the live
// text; new questions are Subham's exact answers (fix 14; fix 15 without UK wording until he sends
// it). Fix 16 ("Who handles my prospects' data?") stays out until Hemant approves the answer.
// Every question, in every tab, goes into the FAQPage structured data (items, below).
// No prices, no em dashes, never call BesideYou an agency, no promised call counts.

const groups = [
 { id: "price", label: "Price", items: [
   { question: "Do you guarantee qualified calls?", answer: "We don’t promise a number of calls. Instead, you pay a fee for each qualified call, and from month two, a month with none costs no base fee and you can leave that day. What counts is written into the buyer checklist you sign." },
   { question: "What if a call isn’t with the right buyer?", answer: "Then it doesn’t count, and you don’t pay for it. A call only counts if it happened, with a buyer from your checklist, in your market, who shows at least two of four signs: they need it, they’re ready soon, they can pay, or they agree to a next step. You confirm each call within 48 hours." },
   { question: "When do I see the price?", answer: "On the first call, before you sign anything. It’s set to fit your deal size and your market." },
 ] },
 { id: "process", label: "Process", items: [
   { question: "What exactly does BesideYou do?", answer: "We find the buyers you want and get them on a sales call with you, using cold email. We build the system on your side (the list, the email addresses, the emails), run it for you, and you take the calls." },
   { question: "How long until it starts?", answer: "About three weeks to the first email. Week one: we set up your email addresses and have a 30-minute call about your buyers. Week two: we build your list and you OK the emails. Week three: the first emails go out." },
   { question: "Which tools and platforms do you use?", answer: "Well-known tools for finding contacts, sending email and booking calls, joined into one setup. We’ll walk you through it on the call. Whatever we set up for you, from the list to the email addresses, stays yours." },
   { question: "What do you need from us to get started?", answer: "A 30-minute call about your buyers, your signature on the buyer checklist, and an OK on the emails before anything goes out. After that, you just take the calls." },
 ] },
 { id: "fit", label: "Fit", items: [
   { question: "Is cold email legal where I sell?", answer: "In the US, yes: every email carries an opt-out and sender details. In the UK, yes, with an opt-out. In much of the EU, including Germany, the rules ask for consent first, so we don’t send there." },
   { question: "Where do you send?", answer: "We reach buyers in India and the US today." },
   { question: "Is this an agency or an AI software platform?", answer: "Neither, really. We build a system that finds your buyers and run it for you, using AI and data, with people checking the work. The system stays yours. You pay a setup fee, a monthly base and a fee for each qualified call, and from month two, a month with no qualified calls costs no base fee." },
   { question: "Do we need an existing sales team?", answer: "No. It’s built for firms where the founder still sells. We do the hunting and you take the calls. If you already have a sales team doing outreach, we’re probably not the right fit." },
   { question: "Which industries do you serve?", answer: "Founder-led B2B firms where the founder still sells. We started with AI and data teams, software studios, managed IT providers and B2B service firms. We only reach businesses, never consumers." },
 ] },
] as const;

export const faq = {
 eyebrow: "Questions",
 title: "What founders ask before they book.",
 groups,
 items: groups.flatMap((group): ReadonlyArray<{ question: string; answer: string }> => group.items),
 more: { text: "Still unsure?", link: "Ask us in your brief" },
} as const;
