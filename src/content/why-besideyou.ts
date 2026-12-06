// Copy for /why-besideyou (formerly the offer page; /the-pilot, /pilot and the old
// offer URL redirect here). Trust comes from the model, not proof: the brief rules out
// testimonials, team sections and made-up numbers. Lines marked LOCKED must not be reworded; all
// other lines are drafts pending owner review.
// Rules: no prices (the fee structure in words is fine: setup, monthly base, per call; Subham 2026-12-04), no em dashes, never call BesideYou an agency, no counters,
// no made-up numbers, no "Pilot", "Pipeline" or "qualified conversations".

export const meta = {
 title: "Why BesideYou: Pay Per Qualified Call, Keep the System",
 description: "Why founder-led B2B firms choose BesideYou: you keep the system, you decide which calls count, and from month two, no qualified calls means no base fee.",
} as const;

export const intro = {
 label: "Why BesideYou",
 title: "No calls, no base fee.",
 lead: "From your second month, a month with no qualified calls costs you no base fee, and you can leave that day.",
} as const;

// Four beats of the pinned flight scene. `at` is where each beat starts on the scroll track (0 to 1).
export const flight = {
 description: "A gray plane circles in a holding pattern above a runway while a white plane with a gold tail flies straight in and lands.",
 hint: "Scroll to fly",
 // 24.5 (option 1): visible label and two-tone heading above the scene.
 label: "Circling versus landing",
 muted: "Most firms bill the same every month.",
 title: "From month two, ours drops to zero in a month with no qualified calls.",
 beats: [
  { at: 0, title: "Most firms bill you monthly.", line: "Like a plane circling: the bill keeps running, calls or not." },
  { at: .22, title: "Pay Per Qualified Call.", line: "One straight route to a call on your calendar." }, // LOCKED offer name in the title.
  { at: .48, title: "When we don’t land, you don’t pay the base.", line: "Landing means a real call with the right buyer." },
 ],
} as const;

// The owner's pillars (2026-11-16): philosophy, approach, execution, accountability (vision removed in round 2).
// Titles stay close to Subham's wording; the supporting lines carry the facts from the company
// context (the old six reasons are folded in here). No guaranteed results, years of experience,
// client counts or testimonials.
export const pillars = {
 eyebrow: "What we believe",
 title: "Built to sit on your side of the desk.",
 items: [
  {
   label: "Our philosophy",
   title: "Software should do the hunting, so you can do the talking.",
   text: "Finding and chasing buyers eats the hours a founder should spend on calls, and on the work clients actually pay for. We hand that part to the system.",
  },
  {
   label: "Our approach",
   title: "One system that does the whole job.",
   text: "Finding buyers, writing to them, following up and booking the call all run together, so nothing falls between tools. And it’s yours: the list, the email addresses and the emails stay with you, during the work and after it.",
  },
  {
   label: "Our execution",
   title: "AI does the legwork, and people check it.",
   text: "Software and AI take care of the repetitive parts. People take care of the judgment: you approve every email before it goes out, and someone on our team answers every interested reply within one business day. It all goes out from separate email addresses under your brand’s name, never your main one.",
  },
  {
   label: "Our accountability",
   title: "We’re paid for results you can count.",
   text: "Every call we bill has to match the checklist you signed, and that checklist decides what counts, not us.",
   link: { label: "What counts as a qualified call", href: "/how-it-works#hw-qual-title" },
  },
 ],
} as const;
