"use client";

import { useEffect } from "react";

// When a visitor switches to another tab, our tab title pleads a little (owner's idea, 2026-11-30),
// in our own terms: buyers waiting, a calendar that misses them. Coming back shows a short welcome,
// then the page's real title. Title only: nothing else on the page changes.
const AWAY = ["🥺 Don’t go, your buyers are waiting", "📅 Your calendar misses you"];
const BACK = "👋 Welcome back";
const SWAP = 2200;   // ms between the two away lines
const GREET = 1400;  // ms the welcome stays before the real title returns

export function TabAway() {
  useEffect(() => {
    let real = document.title, swap = 0, greet = 0, k = 0;
    const ours = (title: string) => AWAY.includes(title) || title === BACK;

    const onChange = () => {
      clearInterval(swap); clearTimeout(greet);
      if (document.visibilityState === "hidden") {
        if (!ours(document.title)) real = document.title;
        k = 0; document.title = AWAY[0];
        swap = window.setInterval(() => { k = (k + 1) % AWAY.length; document.title = AWAY[k]; }, SWAP);
      } else if (ours(document.title)) {
        document.title = BACK;
        greet = window.setTimeout(() => { if (document.title === BACK) document.title = real; }, GREET);
      }
    };

    document.addEventListener("visibilitychange", onChange);
    return () => {
      document.removeEventListener("visibilitychange", onChange);
      clearInterval(swap); clearTimeout(greet);
      if (ours(document.title)) document.title = real;
    };
  }, []);

  return null;
}
