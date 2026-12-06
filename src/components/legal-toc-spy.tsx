"use client";

import { useEffect } from "react";

// Keeps the "On this page" list on /privacy and /terms in step with the reader (team audit
// 2026-12-05): the section currently under the header is marked aria-current and highlighted, and
// a bar slides beside it. Renders nothing; without JavaScript the list is plain links.
export function LegalTocSpy() {
 useEffect(() => {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".lg-toc a[href^='#']"));
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter((el): el is HTMLElement => !!el);
  const list = document.querySelector<HTMLElement>(".lg-toc ol");
  if (!sections.length || !list) return;
  let frame = 0, current = -1;
  const update = () => {
   frame = 0;
   const line = Math.min(220, innerHeight * .3);
   let index = 0;
   sections.forEach((section, k) => { if (section.getBoundingClientRect().top <= line) index = k; });
   // At the very bottom the last sections may never reach the line: mark the last one.
   if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) index = sections.length - 1;
   if (index === current) return;
   current = index;
   links.forEach((link, k) => { if (k === index) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
   const active = links[index];
   list.style.setProperty("--spy-y", `${active.offsetTop}px`);
   list.style.setProperty("--spy-h", `${active.offsetHeight}px`);
   list.dataset.spy = "on";
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  update();
  addEventListener("scroll", schedule, { passive: true });
  const resize = () => { current = -1; schedule(); };
  addEventListener("resize", resize);
  return () => { cancelAnimationFrame(frame); removeEventListener("scroll", schedule); removeEventListener("resize", resize); };
 }, []);
 return null;
}
