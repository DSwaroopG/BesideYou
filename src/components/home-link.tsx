"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The logo, wherever it appears (header, phone menu, footer), always takes you home (round 2 fix
// 18). From another page it is a normal Link (prefetched). On the homepage a link to the same URL
// does nothing visible, so it scrolls to the top instead and closes the phone menu if it is open.
export function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
 const pathname = usePathname();
 return <Link className={className} href="/" aria-label="BesideYou home" onClick={event => {
  if (pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  const menu = document.getElementById("site-menu");
  if (menu?.matches(":popover-open")) menu.hidePopover();
  if (location.hash) history.replaceState(history.state, "", "/");
  scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
 }}>{children}</Link>;
}
