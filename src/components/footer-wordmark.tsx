"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// The footer's large "BesideYou". As the page reaches its end, the letters rise one by one out of
// the gold strip (which draws across in step), tied to scroll so it plays forwards and backwards.
// On desktop the letters nearest the pointer lift a little and "You" deepens toward the brand
// purple. Decorative (aria-hidden). Without JavaScript, or with reduced motion, it shows finished
// (--p defaults to 1 in CSS).
const LETTERS = [..."Beside"].map(c => ({ c, you: false })).concat([..."You"].map(c => ({ c, you: true })));

export function FooterWordmark() {
 const root = useRef<HTMLParagraphElement>(null);

 useEffect(() => {
  const el = root.current;
  const foot = el?.closest<HTMLElement>(".by-foot");
  if (!el || !foot) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  const letters = Array.from(el.querySelectorAll<HTMLElement>(".fw-l"));
  let frame = 0, shown = 0, target = 0, near = false;

  // Progress: 0 when the wordmark's top reaches the bottom of the screen, 1 once it is fully in.
  const measure = () => {
   const r = el.getBoundingClientRect();
   target = Math.max(0, Math.min(1, (innerHeight - r.top) / Math.max(1, r.height)));
  };
  // Eased follow, so fast flicks of the wheel still look smooth.
  const tick = () => {
   shown += (target - shown) * .14;
   if (Math.abs(target - shown) < .001) shown = target;
   foot.style.setProperty("--p", shown.toFixed(4));
   frame = shown === target ? 0 : requestAnimationFrame(tick);
  };
  const onScroll = () => { if (!near) return; measure(); if (!frame) frame = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; onScroll(); }, { rootMargin: "0px 0px 200px 0px" });
  io.observe(el);
  foot.style.setProperty("--p", "0");
  measure(); shown = 0; frame = requestAnimationFrame(tick);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  // Pointer: each letter lifts by how close it is to the pointer.
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const onMove = (event: PointerEvent) => {
   letters.forEach(letter => {
    const r = letter.getBoundingClientRect();
    const d = Math.abs(event.clientX - (r.left + r.width / 2));
    letter.style.setProperty("--lift", Math.max(0, 1 - d / (r.width * 2.2)).toFixed(3));
   });
  };
  const onLeave = () => letters.forEach(letter => letter.style.setProperty("--lift", "0"));
  if (fine.matches) { el.addEventListener("pointermove", onMove); el.addEventListener("pointerleave", onLeave); }

  return () => {
   cancelAnimationFrame(frame); io.disconnect();
   removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll);
   el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave);
   foot.style.removeProperty("--p");
  };
 }, []);

 return <p ref={root} className="by-foot-giant" aria-hidden="true">
  {LETTERS.map((letter, i) => <span className={letter.you ? "fw-l fw-you" : "fw-l"} style={{ "--i": i } as CSSProperties} key={i}>{letter.c}</span>)}
 </p>;
}
