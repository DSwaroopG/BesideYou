"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

// Homepage FAQ in tabs (round 2 fix 9): Price · Process · Fit. Tabs follow the ARIA tabs pattern
// (arrow keys, Home/End); answers are real buttons with aria-expanded, one open at a time, the
// first question of a tab open by default. Every panel is in the HTML (inactive ones hidden), and
// all questions are in the FAQPage structured data whatever tab is showing (components/structured-data).
type Item = { readonly question: string; readonly answer: string };
type Group = { readonly id: string; readonly label: string; readonly items: readonly Item[] };

export function FaqTabs({ groups, more }: { groups: readonly Group[]; more: { text: string; link: string } }) {
 const [tab, setTab] = useState(0);
 const [open, setOpen] = useState(0);
 const tabs = useRef<Array<HTMLButtonElement | null>>([]);

 const select = (k: number, focus = false) => {
  setTab(k); setOpen(0);
  if (focus) tabs.current[k]?.focus();
 };
 const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
  const last = groups.length - 1;
  const next = event.key === "ArrowRight" ? (tab === last ? 0 : tab + 1)
   : event.key === "ArrowLeft" ? (tab === 0 ? last : tab - 1)
   : event.key === "Home" ? 0 : event.key === "End" ? last : -1;
  if (next < 0) return;
  event.preventDefault();
  select(next, true);
 };

 return <div className="fq">
  <div className="fq-tabs" role="tablist" aria-label="Question topics">
   {groups.map((group, k) => <button type="button" role="tab" key={group.id} id={`fq-tab-${group.id}`} ref={el => { tabs.current[k] = el; }}
    aria-selected={k === tab} aria-controls={`fq-panel-${group.id}`} tabIndex={k === tab ? 0 : -1}
    onClick={() => select(k)} onKeyDown={onKey}>{group.label}</button>)}
  </div>
  {groups.map((group, k) => <div className="fq-panel" role="tabpanel" key={group.id} id={`fq-panel-${group.id}`} aria-labelledby={`fq-tab-${group.id}`} hidden={k !== tab}>
   {group.items.map((item, i) => {
    const isOpen = k === tab && open === i;
    const id = `fq-${group.id}-${i}`;
    return <div className="fq-item" data-open={isOpen} key={item.question}>
     <h3 className="fq-q"><button type="button" id={`${id}-q`} aria-expanded={isOpen} aria-controls={`${id}-a`} onClick={() => setOpen(isOpen ? -1 : i)}>
      <span>{item.question}</span><i className="fq-icon" aria-hidden="true" />
     </button></h3>
     <div className="fq-a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!isOpen}><div><p>{item.answer}</p></div></div>
    </div>;
   })}
  </div>)}
  <p className="fq-more">{more.text} <Link href="/contact" data-umami-event="cta_faq">{more.link}<span aria-hidden="true"> →</span></Link></p>
 </div>;
}
