"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Tab title while the visitor is on another tab (Subham's go-live handover, issue 3): one calm line
// per page, shown only after 10 seconds away so quick switches don't flicker, and the real title
// comes back the moment they return. No faces, no fake alerts, nothing on Privacy, Terms or 404.
// On /contact a started brief (the form sets data-started) gets its own line.
const AWAY: Record<string, string> = {
 "/": "🟡 Referrals won’t call today",
 "/solutions": "🟡 Six things, all yours",
 "/how-it-works": "🟡 3 weeks to your first email",
 "/who-we-help": "🟡 Still closing every deal?",
 "/why-besideyou": "🟡 Still circling? Land a call",
 "/contact": "🟡 Plan your first calls",
};
const HALF_DONE = "🟡 Your brief is half done";
const DELAY = 10_000;

export function TabAway() {
 const path = usePathname();
 useEffect(() => {
  const message = AWAY[path];
  if (!message) return;
  let timer = 0, real = "";
  const restore = () => { clearTimeout(timer); if (real) { document.title = real; real = ""; } };
  const onChange = () => {
   if (document.visibilityState !== "hidden") { restore(); return; }
   clearTimeout(timer);
   timer = window.setTimeout(() => {
    real = document.title;
    document.title = path === "/contact" && document.querySelector("form[data-started]") ? HALF_DONE : message;
   }, DELAY);
  };
  document.addEventListener("visibilitychange", onChange);
  return () => { document.removeEventListener("visibilitychange", onChange); restore(); };
 }, [path]);
 return null;
}
