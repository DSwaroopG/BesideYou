// Every button and link to /contact, in one place. Each place gets its own wording (owner's call,
// 2026-11-30: the header and the hero said the same thing side by side), all in the same voice.
// None promises a booking on the spot: the form sends a brief and we reply to set a time.
// Draft for Subham (audit brief 2.7).
export const CTA = "Plan Your First Calls";            // header button and phone menu, every page
export const CTA_TEXT = "Start a conversation";        // footer link (sits with plain text links)

export const CTAS = {
 hero: "Tell Us Who You Sell To",                       // home hero, beside the header button
 homeClose: "Find My Buyers",                           // home, under "Your system. Beside you."
 solutions: "Show Me Mine",                             // under "Want to see what yours would look like?"
 how: "Take the First Step",                            // How It Works closing
 who: "Check If We Fit",                                // under "Sounds like you? Let's talk."
 why: "Start My Route",                                 // under "Let's plan your route."
 lost: "Tell us about your buyers",                     // 404 page list
 form: "Send My Brief",                                 // the plain form's button (no JavaScript)
 page: "Plan your first calls",                         // /contact's name in search results' breadcrumb
} as const;
